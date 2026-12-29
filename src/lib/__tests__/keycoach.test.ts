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
  getRankedWeakKeys,
  type KeyStat,
} from "../weakness";
import { applySessionToProgress, createInitialProgress } from "../storage";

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
    expect(calculateWpm(50, 12000)).toBe(50); // 10 words in 0.2 min = 50 WPM
    expect(calculateWpm(0, 5000)).toBe(0);
    expect(calculateAccuracy(90, 10)).toBe(90);
    expect(calculateAccuracy(0, 0)).toBe(100);
  });
});

describe("weakness engine & storage", () => {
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
        recentOutcomes: [false, false, true, false, true, false, false, true, false, false, true, false],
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
      focusCount: 2,
      length: "short",
      seed: 42,
    });
    expect(exercise.isBaseline).toBe(false);
    expect(exercise.targetKeys).toEqual(["q", "p"]);
    expect(exercise.text).toContain("q");
    expect(exercise.text).toContain("p");
  });

  it("falls back to a baseline diagnostic drill when fewer than 2 keys are assessed", () => {
    const exercise = generateDynamicExercise({}, { focusCount: 4, length: "short", seed: 7 });
    expect(exercise.isBaseline).toBe(true);
    expect(exercise.text.length).toBeGreaterThan(50);
  });

  it("records session telemetry into per-key stats and lesson progress", () => {
    const initial = createInitialProgress();
    const updated = applySessionToProgress(initial, {
      mode: "course",
      label: "F & J",
      lessonId: "home-fj",
      wpm: 42,
      accuracy: 92,
      charsTyped: 10,
      errors: 1,
      durationMs: 3000,
      samples: [
        { expectedKey: "f", mistakesOnChar: 0, latencyMs: null },
        { expectedKey: "f", mistakesOnChar: 0, latencyMs: 180 },
        { expectedKey: "f", mistakesOnChar: 0, latencyMs: 170 },
        { expectedKey: " ", mistakesOnChar: 0, latencyMs: 150 },
        { expectedKey: "j", mistakesOnChar: 1, latencyMs: 450 },
        { expectedKey: "j", mistakesOnChar: 0, latencyMs: 220 },
        { expectedKey: "j", mistakesOnChar: 0, latencyMs: 210 },
      ],
      now: 123456,
    });

    expect(updated.lessons["home-fj"].completions).toBe(1);
    expect(updated.lessons["home-fj"].bestWpm).toBe(42);
    expect(updated.keyStats["f"].attempts).toBe(3);
    expect(updated.keyStats["f"].errors).toBe(0);
    expect(updated.keyStats["j"].attempts).toBe(3);
    expect(updated.keyStats["j"].errors).toBe(1);
    expect(updated.keyStats[" "]).toBeUndefined();

    const jReport = computeKeyWeakness(updated.keyStats["j"], 200, "j");
    const fReport = computeKeyWeakness(updated.keyStats["f"], 200, "f");
    expect(jReport.weaknessScore).toBeGreaterThan(fReport.weaknessScore);
  });
});
