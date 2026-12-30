import {
  createEmptyBigramStat,
  createEmptyKeyStat,
  createEmptyWordStat,
  RECENT_WINDOW_SIZE,
  RECENT_WORD_WINDOW_SIZE,
  type BigramStat,
  type DynamicPracticeMode,
  type KeyStat,
  type WordStat,
} from "./weakness";
import { clampLatencyMs } from "./typing-engine";
import { isKnownWord } from "./word-bank";

const STORAGE_KEY = "keycoach_progress_v1";

export interface LessonProgress {
  lessonId: string;
  completions: number;
  bestWpm: number;
  bestAccuracy: number;
  lastWpm: number;
  lastAccuracy: number;
  lastCompletedAt: number;
}

export interface SessionRecord {
  id: string;
  mode: "course" | "dynamic";
  dynamicMode?: DynamicPracticeMode;
  label: string;
  lessonId?: string;
  wpm: number;
  accuracy: number;
  charsTyped: number;
  errors: number;
  durationMs: number;
  completedAt: number;
}

export interface KeystrokeSample {
  /** Expected character (lowercase a-z or space) */
  expectedKey: string;
  /** Preceding character in the prompt (null at index 0) */
  previousKey?: string | null;
  /** Number of wrong keystrokes made before hitting expectedKey */
  mistakesOnChar: number;
  /** Reaction time since previous character (null for first char) */
  latencyMs: number | null;
}

export interface PersistedProgress {
  version: 1;
  lessons: Record<string, LessonProgress>;
  keyStats: Record<string, KeyStat>;
  bigramStats: Record<string, BigramStat>;
  wordStats: Record<string, WordStat>;
  recentSessions: SessionRecord[];
  dynamicSessionsCompleted: number;
}

export function createInitialProgress(): PersistedProgress {
  return {
    version: 1,
    lessons: {},
    keyStats: {},
    bigramStats: {},
    wordStats: {},
    recentSessions: [],
    dynamicSessionsCompleted: 0,
  };
}

export function loadProgress(): PersistedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (parsed.version !== 1) return createInitialProgress();
    return {
      version: 1,
      lessons: parsed.lessons ?? {},
      keyStats: parsed.keyStats ?? {},
      bigramStats: parsed.bigramStats ?? {},
      wordStats: parsed.wordStats ?? {},
      recentSessions: Array.isArray(parsed.recentSessions)
        ? parsed.recentSessions.slice(0, 30)
        : [],
      dynamicSessionsCompleted: parsed.dynamicSessionsCompleted ?? 0,
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: PersistedProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function clearProgress(): PersistedProgress {
  const empty = createInitialProgress();
  saveProgress(empty);
  return empty;
}

export interface RecordSessionInput {
  mode: "course" | "dynamic";
  dynamicMode?: DynamicPracticeMode;
  label: string;
  lessonId?: string;
  wpm: number;
  accuracy: number;
  charsTyped: number;
  errors: number;
  durationMs: number;
  samples: KeystrokeSample[];
  now?: number;
}

function isLowerLetter(ch: string | null | undefined): ch is string {
  return typeof ch === "string" && ch.length === 1 && ch >= "a" && ch <= "z";
}

export function applySessionToProgress(
  prev: PersistedProgress,
  input: RecordSessionInput
): PersistedProgress {
  const now = input.now ?? Date.now();
  const nextKeyStats: Record<string, KeyStat> = { ...prev.keyStats };
  const nextBigramStats: Record<string, BigramStat> = { ...prev.bigramStats };
  const nextWordStats: Record<string, WordStat> = { ...(prev.wordStats ?? {}) };

  const shouldTrackWords =
    input.mode === "dynamic" &&
    (input.dynamicMode === "words" || input.dynamicMode === "bigrams");
  const requireKnownDictionaryWord = input.dynamicMode === "bigrams";

  let priorExpected: string | null = null;

  // Word-level accumulation across space-delimited tokens
  let currentWordChars = "";
  let currentWordValid = true;
  let currentWordErrors = 0;
  let currentWordLatencyMs = 0;
  let currentWordLatencySamples = 0;

  const flushCurrentWord = () => {
    if (
      shouldTrackWords &&
      currentWordValid &&
      currentWordChars.length >= 2 &&
      (!requireKnownDictionaryWord || isKnownWord(currentWordChars))
    ) {
      const word = currentWordChars;
      const existingWord = nextWordStats[word]
        ? {
            ...nextWordStats[word],
            recentAttempts: [...nextWordStats[word].recentAttempts],
          }
        : createEmptyWordStat(word);

      const attemptAvgLatencyMs =
        currentWordLatencySamples > 0
          ? Math.round(currentWordLatencyMs / currentWordLatencySamples)
          : null;

      existingWord.attempts += 1;
      existingWord.totalChars += word.length;
      existingWord.errors += currentWordErrors;
      existingWord.totalLatencyMs += currentWordLatencyMs;
      existingWord.latencySamples += currentWordLatencySamples;
      existingWord.recentAttempts.push({
        chars: word.length,
        errors: currentWordErrors,
        avgLatencyMs: attemptAvgLatencyMs,
      });
      if (existingWord.recentAttempts.length > RECENT_WORD_WINDOW_SIZE) {
        existingWord.recentAttempts = existingWord.recentAttempts.slice(
          -RECENT_WORD_WINDOW_SIZE
        );
      }
      existingWord.lastPracticedAt = now;
      nextWordStats[word] = existingWord;
    }

    currentWordChars = "";
    currentWordValid = true;
    currentWordErrors = 0;
    currentWordLatencyMs = 0;
    currentWordLatencySamples = 0;
  };

  for (const sample of input.samples) {
    const key = sample.expectedKey.toLowerCase();
    const prevKey =
      sample.previousKey !== undefined
        ? sample.previousKey?.toLowerCase() ?? null
        : priorExpected;
    priorExpected = key;

    if (shouldTrackWords) {
      if (key === " ") {
        flushCurrentWord();
      } else if (isLowerLetter(key)) {
        currentWordChars += key;
        currentWordErrors += sample.mistakesOnChar;
        if (sample.latencyMs !== null && sample.latencyMs > 0) {
          currentWordLatencyMs += clampLatencyMs(sample.latencyMs);
          currentWordLatencySamples += 1;
        }
      } else {
        currentWordValid = false;
      }
    }

    // Track single-key stats for letters a-z
    if (isLowerLetter(key)) {
      const existing = nextKeyStats[key]
        ? {
            ...nextKeyStats[key],
            recentOutcomes: [...nextKeyStats[key].recentOutcomes],
          }
        : createEmptyKeyStat(key);

      existing.attempts += 1;
      existing.errors += sample.mistakesOnChar;
      if (sample.latencyMs !== null && sample.latencyMs > 0) {
        existing.totalLatencyMs += clampLatencyMs(sample.latencyMs);
        existing.latencySamples += 1;
      }
      existing.recentOutcomes.push(sample.mistakesOnChar === 0);
      if (existing.recentOutcomes.length > RECENT_WINDOW_SIZE) {
        existing.recentOutcomes = existing.recentOutcomes.slice(-RECENT_WINDOW_SIZE);
      }
      existing.lastPracticedAt = now;
      nextKeyStats[key] = existing;

      // Track 2-key combination (bigram) stats whenever two consecutive letters appear
      if (isLowerLetter(prevKey)) {
        const bigram = `${prevKey}${key}`;
        const existingBg = nextBigramStats[bigram]
          ? {
              ...nextBigramStats[bigram],
              recentOutcomes: [...nextBigramStats[bigram].recentOutcomes],
            }
          : createEmptyBigramStat(bigram);

        existingBg.attempts += 1;
        existingBg.errors += sample.mistakesOnChar;
        if (sample.latencyMs !== null && sample.latencyMs > 0) {
          existingBg.totalLatencyMs += clampLatencyMs(sample.latencyMs);
          existingBg.latencySamples += 1;
        }
        existingBg.recentOutcomes.push(sample.mistakesOnChar === 0);
        if (existingBg.recentOutcomes.length > RECENT_WINDOW_SIZE) {
          existingBg.recentOutcomes = existingBg.recentOutcomes.slice(
            -RECENT_WINDOW_SIZE
          );
        }
        existingBg.lastPracticedAt = now;
        nextBigramStats[bigram] = existingBg;
      }
    }
  }

  flushCurrentWord();

  const nextLessons = { ...prev.lessons };
  if (input.mode === "course" && input.lessonId) {
    const existingLesson = nextLessons[input.lessonId];
    nextLessons[input.lessonId] = {
      lessonId: input.lessonId,
      completions: (existingLesson?.completions ?? 0) + 1,
      bestWpm: Math.max(existingLesson?.bestWpm ?? 0, input.wpm),
      bestAccuracy: Math.max(existingLesson?.bestAccuracy ?? 0, input.accuracy),
      lastWpm: input.wpm,
      lastAccuracy: input.accuracy,
      lastCompletedAt: now,
    };
  }

  const sessionRecord: SessionRecord = {
    id: `${input.mode}-${now}`,
    mode: input.mode,
    dynamicMode: input.dynamicMode,
    label: input.label,
    lessonId: input.lessonId,
    wpm: input.wpm,
    accuracy: input.accuracy,
    charsTyped: input.charsTyped,
    errors: input.errors,
    durationMs: input.durationMs,
    completedAt: now,
  };

  return {
    version: 1,
    lessons: nextLessons,
    keyStats: nextKeyStats,
    bigramStats: nextBigramStats,
    wordStats: nextWordStats,
    recentSessions: [sessionRecord, ...prev.recentSessions].slice(0, 30),
    dynamicSessionsCompleted:
      prev.dynamicSessionsCompleted + (input.mode === "dynamic" ? 1 : 0),
  };
}
