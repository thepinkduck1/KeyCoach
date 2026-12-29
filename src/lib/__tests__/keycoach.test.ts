import { describe, expect, it } from "vitest";
import {
  COURSE_LESSONS,
  COURSE_SECTIONS,
  generateLessonText,
  getLessonById,
  getNextLesson,
} from "../curriculum";
import { ALL_LETTERS, calculateAccuracy, calculateWpm } from "../typing-engine";
import {
  computeKeyWeakness,
  generateDynamicExercise,
  getRankedWeakBigrams,
  getRankedWeakKeys,
  type BigramStat,
  type KeyStat,
} from "../weakness";
import { applySessionToProgress, createInitialProgress } from "../storage";
import { findWordsWithBigram, WORD_BANK } from "../word-bank";

describe("curriculum", () => {
  it("starts with F & J and covers all 26 letters across Home, Top, and Bottom rows", () => {
    expect(COURSE_LESSONS[0].id).toBe("home-fj");
    expect(COURSE_LESSONS[0].focusKeys).toEqual(["f", "j"]);

    expect(COURSE_SECTIONS.map((s) => s.id)).toEqual(["home", "top", "bottom"]);

    const covered = new Set<string>();
    for (const lesson of COURSE_LESSONS) {
      if (!lesson.isRowReview) {
        lesson.focusKeys.forEach((k) => covered.add(k));
      }
    }
    expect(Array.from(covered).sort()).toEqual(ALL_LETTERS);
  });

  it("includes a full-row review at the end of each row section", () => {
    for (const section of COURSE_SECTIONS) {
      const last = section.lessons[section.lessons.length - 1];
      expect(last.isRowReview).toBe(true);
      expect(last.practiceKeys).toEqual(section.rowKeys);

      const text = generateLessonText(last, 0);
      for (const key of section.rowKeys) {
        expect(text).toContain(key);
      }
    }
  });

  it("generates drills containing only expected lesson keys and spaces", () => {
    for (const lesson of COURSE_LESSONS) {
      const text = generateLessonText(lesson, 0);
      expect(text.length).toBeGreaterThan(40);
      const allowed = new Set([...lesson.practiceKeys, " "]);
      for (const ch of text) {
        expect(allowed.has(ch)).toBe(true);
      }
    }
  });

  it("navigates sequentially via getNextLesson", () => {
    const first = getLessonById("home-fj");
    expect(first).toBeDefined();
    expect(getNextLesson("home-fj")?.id).toBe("home-dk");
    expect(getNextLesson("bottom-review")).toBeUndefined();
  });
});

describe("typing metrics", () => {
  it("computes WPM and accuracy accurately", () => {
    expect(calculateWpm(50, 12000)).toBe(50);
    expect(calculateWpm(0, 5000)).toBe(0);
    expect(calculateAccuracy(90, 10)).toBe(90);
    expect(calculateAccuracy(0, 0)).toBe(100);
  });
});

describe("single-key weakness engine & storage", () => {
  it("ranks error-prone and slow keys higher than clean fast keys", () => {
    const stats: Record<string, KeyStat> = {
      f: {
        key: "f",
        attempts: 20,
        errors: 0,
        totalLatencyMs: 3600,
        latencySamples: 20,
        recentOutcomes: Array(20).fill(true),
        lastPracticedAt: 1000,
      },
      q: {
        key: "q",
        attempts: 12,
        errors: 6,
        totalLatencyMs: 7200,
        latencySamples: 12,
        recentOutcomes: [
          false,
          false,
          true,
          false,
          true,
          false,
          false,
          true,
          false,
          false,
          true,
          false,
        ],
        lastPracticedAt: 1000,
      },
      p: {
        key: "p",
        attempts: 10,
        errors: 2,
        totalLatencyMs: 4200,
        latencySamples: 10,
        recentOutcomes: [true, true, false, true, true, true, false, true, true, true],
        lastPracticedAt: 1000,
      },
    };

    const ranked = getRankedWeakKeys(stats);
    expect(ranked[0].key).toBe("q");
    expect(ranked[0].status).toBe("weak");
    expect(ranked[ranked.length - 1].key).toBe("f");
    expect(ranked[ranked.length - 1].status).toBe("strong");

    const exercise = generateDynamicExercise(stats, {
      mode: "keys",
      focusCount: 2,
      length: "short",
      seed: 42,
    });
    expect(exercise.mode).toBe("keys");
    expect(exercise.isBaseline).toBe(false);
    expect(exercise.targetKeys).toEqual(["q", "p"]);
    expect(exercise.text).toContain("q");
    expect(exercise.text).toContain("p");
  });

  it("falls back to a baseline diagnostic drill when fewer than 2 keys are assessed", () => {
    const exercise = generateDynamicExercise(
      {},
      { mode: "keys", focusCount: 4, length: "short", seed: 7 }
    );
    expect(exercise.isBaseline).toBe(true);
    expect(exercise.text.length).toBeGreaterThan(50);
  });

  it("records session telemetry into both per-key and 2-key bigram stats", () => {
    const initial = createInitialProgress();
    const updated = applySessionToProgress(initial, {
      mode: "dynamic",
      dynamicMode: "bigrams",
      label: "Word Drill",
      wpm: 48,
      accuracy: 92,
      charsTyped: 12,
      errors: 1,
      durationMs: 3000,
      samples: [
        // Word "center" with 1 error on 'e' after 'c'
        { expectedKey: "c", previousKey: null, mistakesOnChar: 0, latencyMs: null },
        { expectedKey: "e", previousKey: "c", mistakesOnChar: 1, latencyMs: 420 },
        { expectedKey: "n", previousKey: "e", mistakesOnChar: 0, latencyMs: 180 },
        { expectedKey: "t", previousKey: "n", mistakesOnChar: 0, latencyMs: 170 },
        { expectedKey: "e", previousKey: "t", mistakesOnChar: 0, latencyMs: 160 },
        { expectedKey: "r", previousKey: "e", mistakesOnChar: 0, latencyMs: 170 },
        { expectedKey: " ", previousKey: "r", mistakesOnChar: 0, latencyMs: 150 },
        // Word "pace" with 1 error on 'e' after 'c'
        { expectedKey: "p", previousKey: " ", mistakesOnChar: 0, latencyMs: 190 },
        { expectedKey: "a", previousKey: "p", mistakesOnChar: 0, latencyMs: 180 },
        { expectedKey: "c", previousKey: "a", mistakesOnChar: 0, latencyMs: 170 },
        { expectedKey: "e", previousKey: "c", mistakesOnChar: 1, latencyMs: 460 },
      ],
      now: 123456,
    });

    // Spaces must not create bigrams
    expect(updated.bigramStats["r "]).toBeUndefined();
    expect(updated.bigramStats[" p"]).toBeUndefined();

    // "ce" recorded 2 attempts with 2 mistakes when typing 'e' after 'c'
    expect(updated.bigramStats["ce"].attempts).toBe(2);
    expect(updated.bigramStats["ce"].errors).toBe(2);

    // Single-key stats also updated
    expect(updated.keyStats["e"].attempts).toBe(3);
    expect(updated.keyStats["e"].errors).toBe(2);
    const eReport = computeKeyWeakness(updated.keyStats["e"], 180, "e");
    expect(eReport.weaknessScore).toBeGreaterThan(50);
  });
});

describe("key combinations (bigram) mode & word drills", () => {
  it("contains rich lowercase English word coverage for common bigrams like 'ce'", () => {
    expect(WORD_BANK.length).toBeGreaterThan(1500);
    const ceWords = findWordsWithBigram("ce");
    expect(ceWords.length).toBeGreaterThan(40);
    expect(ceWords).toContain("center");
    expect(ceWords).toContain("practice");
  });

  it("ranks weak 2-key combinations and generates real English word drills prioritizing them", () => {
    const bigramStats: Record<string, BigramStat> = {
      ce: {
        bigram: "ce",
        attempts: 8,
        errors: 5,
        totalLatencyMs: 4400,
        latencySamples: 8,
        recentOutcomes: [false, false, true, false, false, true, false, true],
        lastPracticedAt: 2000,
      },
      th: {
        bigram: "th",
        attempts: 12,
        errors: 0,
        totalLatencyMs: 2100,
        latencySamples: 12,
        recentOutcomes: Array(12).fill(true),
        lastPracticedAt: 2000,
      },
      qu: {
        bigram: "qu",
        attempts: 6,
        errors: 2,
        totalLatencyMs: 2700,
        latencySamples: 6,
        recentOutcomes: [true, false, true, true, false, true],
        lastPracticedAt: 2000,
      },
      // Non-word bigram from a course drill should be filtered out of word-ready auto-curation
      jj: {
        bigram: "jj",
        attempts: 10,
        errors: 4,
        totalLatencyMs: 4000,
        latencySamples: 10,
        recentOutcomes: Array(10).fill(false),
        lastPracticedAt: 2000,
      },
    };

    const wordReady = getRankedWeakBigrams(bigramStats, { requireWordMatches: true });
    expect(wordReady.map((r) => r.bigram)).toEqual(["ce", "qu", "th"]);
    expect(wordReady[0].status).toBe("weak");

    const exercise = generateDynamicExercise(
      {},
      { mode: "bigrams", focusCount: 2, length: "short", seed: 101 },
      bigramStats
    );

    expect(exercise.mode).toBe("bigrams");
    expect(exercise.isBaseline).toBe(false);
    expect(exercise.targetBigrams).toEqual(["ce", "qu"]);

    const words = exercise.text.split(" ");
    expect(words.length).toBe(12);
    // Every word must come from the real English word bank and contain at least one targeted bigram
    const bankSet = new Set(WORD_BANK);
    for (const word of words) {
      expect(bankSet.has(word)).toBe(true);
      expect(word.includes("ce") || word.includes("qu")).toBe(true);
    }
    // Both target bigrams must appear in the drill
    expect(words.some((w) => w.includes("ce"))).toBe(true);
    expect(words.some((w) => w.includes("qu"))).toBe(true);
  });

  it("supports custom pinned 2-key combinations (including direct 'ce' practice) and baseline fallback", () => {
    const baseline = generateDynamicExercise(
      {},
      { mode: "bigrams", focusCount: 4, length: "short", seed: 5 },
      {}
    );
    expect(baseline.isBaseline).toBe(true);
    expect(baseline.text.split(" ").length).toBe(12);

    const custom = generateDynamicExercise(
      {},
      { mode: "bigrams", focusCount: 4, length: "short", customBigrams: ["ce"], seed: 9 },
      {}
    );
    expect(custom.isBaseline).toBe(false);
    expect(custom.targetBigrams).toEqual(["ce"]);
    for (const word of custom.text.split(" ")) {
      expect(word).toContain("ce");
    }
  });
});
