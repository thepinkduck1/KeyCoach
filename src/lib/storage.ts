import { createEmptyKeyStat, RECENT_WINDOW_SIZE, type KeyStat } from "./weakness";
import { clampLatencyMs } from "./typing-engine";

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
  /** Number of wrong keystrokes made before hitting expectedKey */
  mistakesOnChar: number;
  /** Reaction time since previous character (null for first char) */
  latencyMs: number | null;
}

export interface PersistedProgress {
  version: 1;
  lessons: Record<string, LessonProgress>;
  keyStats: Record<string, KeyStat>;
  recentSessions: SessionRecord[];
  dynamicSessionsCompleted: number;
}

export function createInitialProgress(): PersistedProgress {
  return {
    version: 1,
    lessons: {},
    keyStats: {},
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

export function applySessionToProgress(
  prev: PersistedProgress,
  input: RecordSessionInput
): PersistedProgress {
  const now = input.now ?? Date.now();
  const nextKeyStats: Record<string, KeyStat> = { ...prev.keyStats };

  for (const sample of input.samples) {
    const key = sample.expectedKey.toLowerCase();
    // Track weakness stats for letters a-z
    if (key < "a" || key > "z" || key.length !== 1) continue;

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
  }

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
    recentSessions: [sessionRecord, ...prev.recentSessions].slice(0, 30),
    dynamicSessionsCompleted:
      prev.dynamicSessionsCompleted + (input.mode === "dynamic" ? 1 : 0),
  };
}
