import { ALL_LETTERS, isLeftHandKey } from "./typing-engine";

export interface KeyStat {
  key: string;
  attempts: number;
  errors: number;
  totalLatencyMs: number;
  latencySamples: number;
  /** Rolling window (max 25): true = first-try hit, false = had at least 1 miss */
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

export interface DynamicExerciseConfig {
  /** Number of weakest keys to target (ignored if customKeys provided) */
  focusCount: number;
  /** Target character count: short (65), medium (105), long (150) */
  length: "short" | "medium" | "long";
  /** Optional explicit key selection overriding automatic weakest selection */
  customKeys?: string[];
  /** Seed/nonce for generating fresh variations */
  seed?: number;
}

export interface DynamicExercise {
  id: string;
  title: string;
  subtitle: string;
  targetKeys: string[];
  text: string;
  isBaseline: boolean;
}

export const MIN_ATTEMPTS_FOR_ASSESSMENT = 3;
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

export function getMedianLatency(stats: Record<string, KeyStat>): number {
  const avgs: number[] = [];
  for (const stat of Object.values(stats)) {
    if (stat.latencySamples >= 2) {
      avgs.push(stat.totalLatencyMs / stat.latencySamples);
    }
  }
  if (avgs.length === 0) return 360;
  avgs.sort((a, b) => a - b);
  const mid = Math.floor(avgs.length / 2);
  return avgs.length % 2 === 0 ? (avgs[mid - 1] + avgs[mid]) / 2 : avgs[mid];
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

  // Slowness ratio relative to user's own median speed (0 = at or faster than median, 1 = >=2x median)
  const slownessComponent =
    avgLatencyMs !== null
      ? Math.max(0, Math.min(1, (avgLatencyMs - medianLatencyMs * 0.95) / Math.max(220, medianLatencyMs)))
      : 0;

  // Error rates saturate meaningfully around 35% miss rate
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

  let reason = "Accurate & steady";
  if (recentErrorRate >= 0.14 && slownessComponent >= 0.4) {
    reason = "High errors & slow";
  } else if (recentErrorRate >= 0.12 || overallErrorRate >= 0.12) {
    reason = "Frequent misses";
  } else if (slownessComponent >= 0.35) {
    reason = "Slow response";
  } else if (weaknessScore >= 18) {
    reason = "Room to tighten";
  }

  return {
    key,
    attempts: stat.attempts,
    errors: stat.errors,
    accuracy: overallAccuracy,
    recentAccuracy,
    avgLatencyMs,
    weaknessScore,
    status,
    reason,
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

/**
 * Generates a curated drill targeting the user's weakest keys (or a baseline assessment
 * drill if they haven't practiced at least 2 keys yet).
 */
export function generateDynamicExercise(
  stats: Record<string, KeyStat>,
  config: DynamicExerciseConfig
): DynamicExercise {
  const seed = config.seed ?? Date.now();
  const rand = mulberry32(seed);
  const targetChars = LENGTH_TARGETS[config.length];

  const ranked = getRankedWeakKeys(stats);
  const hasExplicit = config.customKeys && config.customKeys.length > 0;

  // Baseline diagnostic drill when user has very little recorded data
  if (!hasExplicit && ranked.length < 2) {
    const baselineKeys = ["a", "s", "d", "f", "g", "h", "j", "k", "l", "e", "r", "i", "o", "t", "n"];
    const text = buildWeightedDrill(
      baselineKeys.map((k) => ({ key: k, weight: 1 })),
      targetChars,
      rand
    );
    return {
      id: `dynamic-baseline-${seed}`,
      title: "Baseline Diagnostic Drill",
      subtitle: "Builds your initial key accuracy & speed profile across core keys",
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

  // If every target key is on the same hand (e.g., only left-hand keys), add a light opposite-hand anchor (15% weight)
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
    id: `dynamic-curated-${seed}`,
    title: hasExplicit
      ? `Custom Drill: ${targetKeys.map((k) => k.toUpperCase()).join(", ")}`
      : `Weakness Drill: ${targetKeys.map((k) => k.toUpperCase()).join(", ")}`,
    subtitle: hasExplicit
      ? "Targeted practice on your manually selected keys"
      : `Curated from your top ${targetKeys.length} weakest keys by accuracy & speed`,
    targetKeys,
    text,
    isBaseline: false,
  };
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
      // Prevent >2 identical consecutive letters when multiple keys exist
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
