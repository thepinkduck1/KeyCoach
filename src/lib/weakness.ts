import { ALL_LETTERS, isLeftHandKey } from "./typing-engine";
import {
  BASELINE_WORD_POOL,
  countBigramWords,
  findWordsWithBigram,
} from "./word-bank";

export type DynamicPracticeMode = "keys" | "bigrams";

export interface KeyStat {
  key: string;
  attempts: number;
  errors: number;
  totalLatencyMs: number;
  latencySamples: number;
  /** Rolling window (max 50): true = first-try hit, false = had at least 1 miss */
  recentOutcomes: boolean[];
  lastPracticedAt: number;
}

export interface BigramStat {
  /** Two lowercase letters, e.g. "ce" (pressing 'e' after 'c') */
  bigram: string;
  attempts: number;
  errors: number;
  totalLatencyMs: number;
  latencySamples: number;
  /** Rolling window (max 50): true = second key hit cleanly after first key */
  recentOutcomes: boolean[];
  lastPracticedAt: number;
}

export type WeaknessStatus = "weak" | "developing" | "strong" | "unassessed";

export interface KeyWeaknessReport {
  key: string;
  attempts: number;
  errors: number;
  accuracy: number;
  recentAccuracy: number;
  avgLatencyMs: number | null;
  /** 0 = strongest, 100 = weakest */
  weaknessScore: number;
  status: WeaknessStatus;
  reason: string;
}

export interface BigramWeaknessReport {
  bigram: string;
  firstKey: string;
  secondKey: string;
  attempts: number;
  errors: number;
  accuracy: number;
  recentAccuracy: number;
  avgLatencyMs: number | null;
  /** 0 = strongest, 100 = weakest */
  weaknessScore: number;
  status: WeaknessStatus;
  reason: string;
  /** Number of real English words containing this 2-key combination */
  matchingWordCount: number;
}

export interface DynamicExerciseConfig {
  mode: DynamicPracticeMode;
  /** Number of weakest keys or combinations to target (ignored if custom selection provided) */
  focusCount: number;
  /** Target length preset */
  length: "short" | "medium" | "long";
  /** Optional explicit single-key selection (for mode === "keys") */
  customKeys?: string[];
  /** Optional explicit 2-key combination selection (for mode === "bigrams") */
  customBigrams?: string[];
  /** Seed/nonce for generating fresh variations */
  seed?: number;
}

export interface DynamicExercise {
  id: string;
  mode: DynamicPracticeMode;
  title: string;
  subtitle: string;
  targetKeys: string[];
  targetBigrams?: string[];
  text: string;
  isBaseline: boolean;
}

export const MIN_ATTEMPTS_FOR_ASSESSMENT = 3;
export const MIN_BIGRAM_ATTEMPTS_FOR_ASSESSMENT = 2;
export const RECENT_WINDOW_SIZE = 50;

export function createEmptyKeyStat(key: string): KeyStat {
  return {
    key,
    attempts: 0,
    errors: 0,
    totalLatencyMs: 0,
    latencySamples: 0,
    recentOutcomes: [],
    lastPracticedAt: 0,
  };
}

export function createEmptyBigramStat(bigram: string): BigramStat {
  return {
    bigram,
    attempts: 0,
    errors: 0,
    totalLatencyMs: 0,
    latencySamples: 0,
    recentOutcomes: [],
    lastPracticedAt: 0,
  };
}

function getMedianFromLatencyStats(
  stats: Record<string, { totalLatencyMs: number; latencySamples: number }>,
  fallbackMs: number
): number {
  const avgs: number[] = [];
  for (const stat of Object.values(stats)) {
    if (stat.latencySamples >= 2) {
      avgs.push(stat.totalLatencyMs / stat.latencySamples);
    }
  }
  if (avgs.length === 0) return fallbackMs;
  avgs.sort((a, b) => a - b);
  const mid = Math.floor(avgs.length / 2);
  return avgs.length % 2 === 0 ? (avgs[mid - 1] + avgs[mid]) / 2 : avgs[mid];
}

export function getMedianLatency(stats: Record<string, KeyStat>): number {
  return getMedianFromLatencyStats(stats, 360);
}

export function getMedianBigramLatency(stats: Record<string, BigramStat>): number {
  return getMedianFromLatencyStats(stats, 340);
}

function scoreTelemetry(
  stat: {
    attempts: number;
    errors: number;
    totalLatencyMs: number;
    latencySamples: number;
    recentOutcomes: boolean[];
  },
  medianLatencyMs: number,
  slowLabel: string,
  strongLabel: string
): {
  accuracy: number;
  recentAccuracy: number;
  avgLatencyMs: number | null;
  weaknessScore: number;
  status: WeaknessStatus;
  reason: string;
} {
  const totalPresses = stat.attempts + stat.errors;
  const overallErrorRate = totalPresses > 0 ? stat.errors / totalPresses : 0;
  const overallAccuracy = Math.round((1 - overallErrorRate) * 100);

  const recentHits = stat.recentOutcomes.filter(Boolean).length;
  const recentErrorRate =
    stat.recentOutcomes.length > 0
      ? 1 - recentHits / stat.recentOutcomes.length
      : overallErrorRate;
  const recentAccuracy = Math.round((1 - recentErrorRate) * 100);

  const avgLatencyMs =
    stat.latencySamples > 0
      ? Math.round(stat.totalLatencyMs / stat.latencySamples)
      : null;

  const slownessComponent =
    avgLatencyMs !== null
      ? Math.max(
          0,
          Math.min(
            1,
            (avgLatencyMs - medianLatencyMs * 0.95) / Math.max(220, medianLatencyMs)
          )
        )
      : 0;

  const recentErrorComponent = Math.min(1, recentErrorRate / 0.35);
  const overallErrorComponent = Math.min(1, overallErrorRate / 0.35);

  const rawScore =
    recentErrorComponent * 48 +
    overallErrorComponent * 22 +
    slownessComponent * 30;
  const weaknessScore = Math.round(Math.max(0, Math.min(100, rawScore)));

  let status: WeaknessStatus = "strong";
  if (weaknessScore >= 38) {
    status = "weak";
  } else if (weaknessScore >= 18) {
    status = "developing";
  }

  let reason = strongLabel;
  if (recentErrorRate >= 0.14 && slownessComponent >= 0.4) {
    reason = "High errors & slow";
  } else if (recentErrorRate >= 0.12 || overallErrorRate >= 0.12) {
    reason = "Frequent misses";
  } else if (slownessComponent >= 0.35) {
    reason = slowLabel;
  } else if (weaknessScore >= 18) {
    reason = "Room to tighten";
  }

  return {
    accuracy: overallAccuracy,
    recentAccuracy,
    avgLatencyMs,
    weaknessScore,
    status,
    reason,
  };
}

export function computeKeyWeakness(
  stat: KeyStat | undefined,
  medianLatencyMs: number,
  key: string
): KeyWeaknessReport {
  if (!stat || stat.attempts < MIN_ATTEMPTS_FOR_ASSESSMENT) {
    return {
      key,
      attempts: stat?.attempts ?? 0,
      errors: stat?.errors ?? 0,
      accuracy:
        stat && stat.attempts + stat.errors > 0
          ? Math.round((stat.attempts / (stat.attempts + stat.errors)) * 100)
          : 100,
      recentAccuracy: 100,
      avgLatencyMs:
        stat && stat.latencySamples > 0
          ? Math.round(stat.totalLatencyMs / stat.latencySamples)
          : null,
      weaknessScore: 0,
      status: "unassessed",
      reason: "Not enough data",
    };
  }

  const scored = scoreTelemetry(
    stat,
    medianLatencyMs,
    "Slow response",
    "Accurate & steady"
  );

  return {
    key,
    attempts: stat.attempts,
    errors: stat.errors,
    ...scored,
  };
}

export function computeBigramWeakness(
  stat: BigramStat | undefined,
  medianBigramLatencyMs: number,
  bigram: string
): BigramWeaknessReport {
  const normalized = bigram.toLowerCase();
  const firstKey = normalized[0] ?? "";
  const secondKey = normalized[1] ?? "";
  const matchingWordCount = countBigramWords(normalized);

  if (!stat || stat.attempts < MIN_BIGRAM_ATTEMPTS_FOR_ASSESSMENT) {
    return {
      bigram: normalized,
      firstKey,
      secondKey,
      attempts: stat?.attempts ?? 0,
      errors: stat?.errors ?? 0,
      accuracy:
        stat && stat.attempts + stat.errors > 0
          ? Math.round((stat.attempts / (stat.attempts + stat.errors)) * 100)
          : 100,
      recentAccuracy: 100,
      avgLatencyMs:
        stat && stat.latencySamples > 0
          ? Math.round(stat.totalLatencyMs / stat.latencySamples)
          : null,
      weaknessScore: 0,
      status: "unassessed",
      reason: "Not enough data",
      matchingWordCount,
    };
  }

  const scored = scoreTelemetry(
    stat,
    medianBigramLatencyMs,
    "Slow transition",
    "Smooth & accurate"
  );

  return {
    bigram: normalized,
    firstKey,
    secondKey,
    attempts: stat.attempts,
    errors: stat.errors,
    matchingWordCount,
    ...scored,
  };
}

export function getAllKeyReports(stats: Record<string, KeyStat>): KeyWeaknessReport[] {
  const medianLatency = getMedianLatency(stats);
  return ALL_LETTERS.map((key) => computeKeyWeakness(stats[key], medianLatency, key));
}

export function getRankedWeakKeys(stats: Record<string, KeyStat>): KeyWeaknessReport[] {
  return getAllKeyReports(stats)
    .filter((r) => r.status !== "unassessed")
    .sort((a, b) => {
      if (b.weaknessScore !== a.weaknessScore) {
        return b.weaknessScore - a.weaknessScore;
      }
      return a.accuracy - b.accuracy;
    });
}

export function getRankedWeakBigrams(
  stats: Record<string, BigramStat>,
  options?: { requireWordMatches?: boolean }
): BigramWeaknessReport[] {
  const medianLatency = getMedianBigramLatency(stats);
  const reports: BigramWeaknessReport[] = [];

  for (const [bigram, stat] of Object.entries(stats)) {
    if (!/^[a-z]{2}$/.test(bigram)) continue;
    const report = computeBigramWeakness(stat, medianLatency, bigram);
    if (report.status === "unassessed") continue;
    if (options?.requireWordMatches && report.matchingWordCount === 0) continue;
    reports.push(report);
  }

  return reports.sort((a, b) => {
    if (b.weaknessScore !== a.weaknessScore) {
      return b.weaknessScore - a.weaknessScore;
    }
    if (a.recentAccuracy !== b.recentAccuracy) {
      return a.recentAccuracy - b.recentAccuracy;
    }
    return b.errors - a.errors;
  });
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LENGTH_TARGETS: Record<DynamicExerciseConfig["length"], number> = {
  short: 64,
  medium: 104,
  long: 148,
};

const WORD_COUNT_TARGETS: Record<DynamicExerciseConfig["length"], number> = {
  short: 12,
  medium: 20,
  long: 30,
};

/**
 * Generates a curated single-key drill (character groups) OR a curated 2-key combination
 * word drill depending on `config.mode`.
 */
export function generateDynamicExercise(
  stats: Record<string, KeyStat>,
  config: DynamicExerciseConfig,
  bigramStats: Record<string, BigramStat> = {}
): DynamicExercise {
  if (config.mode === "bigrams") {
    return generateBigramWordExercise(bigramStats, config);
  }
  return generateSingleKeyExercise(stats, config);
}

function generateSingleKeyExercise(
  stats: Record<string, KeyStat>,
  config: DynamicExerciseConfig
): DynamicExercise {
  const seed = config.seed ?? Date.now();
  const rand = mulberry32(seed);
  const targetChars = LENGTH_TARGETS[config.length];

  const ranked = getRankedWeakKeys(stats);
  const hasExplicit = config.customKeys && config.customKeys.length > 0;

  if (!hasExplicit && ranked.length < 2) {
    const baselineKeys = [
      "a",
      "s",
      "d",
      "f",
      "g",
      "h",
      "j",
      "k",
      "l",
      "e",
      "r",
      "i",
      "o",
      "t",
      "n",
    ];
    const text = buildWeightedDrill(
      baselineKeys.map((k) => ({ key: k, weight: 1 })),
      targetChars,
      rand
    );
    return {
      id: `dynamic-keys-baseline-${seed}`,
      mode: "keys",
      title: "Baseline Diagnostic Drill",
      subtitle: "Builds your initial single-key accuracy & speed profile across core keys",
      targetKeys: baselineKeys,
      text,
      isBaseline: true,
    };
  }

  let selectedReports: KeyWeaknessReport[];
  if (hasExplicit) {
    const all = getAllKeyReports(stats);
    const byKey = new Map(all.map((r) => [r.key, r]));
    selectedReports = config.customKeys!
      .map((k) => byKey.get(k))
      .filter((r): r is KeyWeaknessReport => Boolean(r));
  } else {
    const count = Math.max(2, Math.min(config.focusCount, ranked.length));
    selectedReports = ranked.slice(0, count);
  }

  const targetKeys = selectedReports.map((r) => r.key);
  const weightedPool = selectedReports.map((r) => ({
    key: r.key,
    weight: Math.max(15, r.weaknessScore + 20),
  }));

  const allLeft = targetKeys.every((k) => isLeftHandKey(k));
  const allRight = targetKeys.every((k) => !isLeftHandKey(k));
  if (targetKeys.length >= 1 && (allLeft || allRight)) {
    const anchor = allLeft ? "j" : "f";
    if (!targetKeys.includes(anchor)) {
      const totalWeight = weightedPool.reduce((sum, item) => sum + item.weight, 0);
      weightedPool.push({ key: anchor, weight: Math.max(10, totalWeight * 0.16) });
    }
  }

  const text = buildWeightedDrill(weightedPool, targetChars, rand);

  return {
    id: `dynamic-keys-${seed}`,
    mode: "keys",
    title: hasExplicit
      ? `Custom Key Drill: ${targetKeys.map((k) => k.toUpperCase()).join(", ")}`
      : `Weak Keys Drill: ${targetKeys.map((k) => k.toUpperCase()).join(", ")}`,
    subtitle: hasExplicit
      ? "Targeted practice on your manually selected keys"
      : `Curated from your top ${targetKeys.length} weakest keys by accuracy & speed`,
    targetKeys,
    text,
    isBaseline: false,
  };
}

function generateBigramWordExercise(
  bigramStats: Record<string, BigramStat>,
  config: DynamicExerciseConfig
): DynamicExercise {
  const seed = config.seed ?? Date.now();
  const rand = mulberry32(seed);
  const targetWordCount = WORD_COUNT_TARGETS[config.length];

  const customBigrams = (config.customBigrams ?? [])
    .map((b) => b.trim().toLowerCase())
    .filter((b) => /^[a-z]{2}$/.test(b));
  const uniqueCustom = Array.from(new Set(customBigrams));
  const hasExplicit = uniqueCustom.length > 0;

  // Prefer combinations that have real English words when auto-curating
  const wordReadyRanked = getRankedWeakBigrams(bigramStats, {
    requireWordMatches: true,
  });

  if (!hasExplicit && wordReadyRanked.length < 1) {
    const words = sampleDistinct(BASELINE_WORD_POOL, targetWordCount, rand);
    return {
      id: `dynamic-bigrams-baseline-${seed}`,
      mode: "bigrams",
      title: "Baseline Word Drill",
      subtitle:
        "Real English words spanning common 2-key combinations to build your transition profile",
      targetKeys: [],
      targetBigrams: [],
      text: words.join(" "),
      isBaseline: true,
    };
  }

  const medianLatency = getMedianBigramLatency(bigramStats);
  let selectedReports: BigramWeaknessReport[];

  if (hasExplicit) {
    selectedReports = uniqueCustom.map((bg) =>
      computeBigramWeakness(bigramStats[bg], medianLatency, bg)
    );
  } else {
    const count = Math.max(1, Math.min(config.focusCount, wordReadyRanked.length));
    selectedReports = wordReadyRanked.slice(0, count);
  }

  const targetBigrams = selectedReports.map((r) => r.bigram);
  const targetKeys = Array.from(
    new Set(targetBigrams.flatMap((bg) => [bg[0], bg[1]]))
  );

  const weights = new Map<string, number>();
  for (const report of selectedReports) {
    weights.set(report.bigram, Math.max(20, report.weaknessScore + 25));
  }

  const words = buildBigramPrioritizedWordList(
    targetBigrams,
    weights,
    targetWordCount,
    rand
  );

  const formattedLabel = targetBigrams
    .map((bg) => bg.toUpperCase())
    .join(", ");

  return {
    id: `dynamic-bigrams-${seed}`,
    mode: "bigrams",
    title: hasExplicit
      ? `Custom Combo Drill: ${formattedLabel}`
      : `Combo Drill: ${formattedLabel}`,
    subtitle: hasExplicit
      ? "Real words prioritizing your selected 2-key combinations"
      : `Real words prioritizing your top ${targetBigrams.length} weakest 2-key combination${targetBigrams.length === 1 ? "" : "s"}`,
    targetKeys,
    targetBigrams,
    text: words.join(" "),
    isBaseline: false,
  };
}

function countOccurrences(word: string, bigram: string): number {
  let count = 0;
  for (let i = 0; i < word.length - 1; i++) {
    if (word[i] === bigram[0] && word[i + 1] === bigram[1]) {
      count += 1;
    }
  }
  return count;
}

/**
 * Builds a sequence of English words prioritizing the target 2-key combinations
 * weighted by weakness score, preferring words that hit multiple weak bigrams
 * and ensuring every target bigram receives strong representation.
 */
function buildBigramPrioritizedWordList(
  targetBigrams: string[],
  weights: Map<string, number>,
  targetWordCount: number,
  rand: () => number
): string[] {
  // Pre-score matching words for each target bigram
  const candidatesByBigram = new Map<
    string,
    Array<{ word: string; score: number }>
  >();

  for (const bg of targetBigrams) {
    const rawWords = findWordsWithBigram(bg);
    const scored = rawWords.map((word) => {
      let score = 0;
      let distinctHits = 0;
      for (const t of targetBigrams) {
        const occ = countOccurrences(word, t);
        if (occ > 0) {
          distinctHits += 1;
          score += occ * (weights.get(t) ?? 25);
        }
      }
      // Bonus for words that drill multiple target weak bigrams at once
      if (distinctHits > 1) {
        score *= 1 + 0.35 * (distinctHits - 1);
      }
      // Mild preference for punchy, natural 4–8 letter words
      if (word.length >= 4 && word.length <= 8) {
        score *= 1.15;
      }
      return { word, score };
    });

    scored.sort((a, b) => b.score - a.score);
    candidatesByBigram.set(bg, scored);
  }

  const weightedBigramPool = targetBigrams.map((bg) => ({
    key: bg,
    weight: weights.get(bg) ?? 25,
  }));

  const usedCounts = new Map<string, number>();
  const result: string[] = [];

  // First pass: guarantee at least one word per target bigram (weakest first)
  const queue = [...targetBigrams];

  while (result.length < targetWordCount) {
    const chosenBigram =
      queue.length > 0 ? queue.shift()! : pickWeighted(weightedBigramPool, rand);
    const candidates = candidatesByBigram.get(chosenBigram) ?? [];
    const lastWord = result[result.length - 1];

    if (candidates.length === 0) {
      // Synthetic fallback only if a custom bigram has 0 dictionary matches (e.g. "qz")
      const fallback = buildSyntheticBigramToken(chosenBigram, rand);
      result.push(fallback);
      continue;
    }

    // Prefer unused words first, then lightly used words, never repeating the immediately previous word
    const unused = candidates.filter(
      (c) => (usedCounts.get(c.word) ?? 0) === 0 && c.word !== lastWord
    );
    const pool =
      unused.length > 0
        ? unused.slice(0, Math.min(28, unused.length))
        : candidates.filter((c) => c.word !== lastWord).slice(0, Math.min(20, candidates.length));

    const effectivePool = pool.length > 0 ? pool : candidates;
    const picked = pickWeightedWord(effectivePool, rand);
    result.push(picked);
    usedCounts.set(picked, (usedCounts.get(picked) ?? 0) + 1);
  }

  return result;
}

function buildSyntheticBigramToken(bigram: string, rand: () => number): string {
  const vowels = ["a", "e", "i", "o"];
  const v = vowels[Math.floor(rand() * vowels.length)];
  const templates = [`${bigram}${v}${bigram}`, `${v}${bigram}${v}`, `${bigram}${bigram}`];
  return templates[Math.floor(rand() * templates.length)];
}

function pickWeightedWord(
  pool: Array<{ word: string; score: number }>,
  rand: () => number
): string {
  const total = pool.reduce((sum, item) => sum + item.score, 0);
  let threshold = rand() * total;
  for (const item of pool) {
    threshold -= item.score;
    if (threshold <= 0) return item.word;
  }
  return pool[pool.length - 1].word;
}

function sampleDistinct(
  items: readonly string[],
  count: number,
  rand: () => number
): string[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const result: string[] = [];
  while (result.length < count) {
    result.push(copy[result.length % copy.length]);
  }
  return result;
}

function pickWeighted(
  pool: Array<{ key: string; weight: number }>,
  rand: () => number
): string {
  const total = pool.reduce((sum, item) => sum + item.weight, 0);
  let threshold = rand() * total;
  for (const item of pool) {
    threshold -= item.weight;
    if (threshold <= 0) return item.key;
  }
  return pool[pool.length - 1].key;
}

function buildWeightedDrill(
  pool: Array<{ key: string; weight: number }>,
  targetChars: number,
  rand: () => number
): string {
  const groups: string[] = [];
  let charCount = 0;

  while (charCount < targetChars) {
    const groupLen = 3 + Math.floor(rand() * 3); // 3 to 5 chars
    let group = "";
    for (let i = 0; i < groupLen; i++) {
      let chosen = pickWeighted(pool, rand);
      if (
        pool.length > 1 &&
        group.length >= 2 &&
        group[group.length - 1] === chosen &&
        group[group.length - 2] === chosen
      ) {
        const filtered = pool.filter((item) => item.key !== chosen);
        chosen = pickWeighted(filtered, rand);
      }
      group += chosen;
    }
    groups.push(group);
    charCount += group.length + 1;
  }

  return groups.join(" ");
}
