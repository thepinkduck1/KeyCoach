import { describe, expect, it } from "vitest";
import {
  COURSE_LESSONS,
  COURSE_SECTIONS,
  COURSES,
  generateLessonText,
  getCourseById,
  getLessonById,
  getLessonKeyboardFeatures,
  getNextLesson,
} from "../curriculum";
import {
  ALL_LETTERS,
  calculateAccuracy,
  calculateWpm,
  evaluateKeystroke,
  getCharKeyInfo,
} from "../typing-engine";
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
  it("starts with F & J and covers all 26 letters across Home, Top, and Bottom rows in Course 1", () => {
    const fundamentals = getCourseById("touch-typing-fundamentals")!;
    const fundamentalsLessons = fundamentals.sections.flatMap((s) => s.lessons);

    expect(fundamentalsLessons[0].id).toBe("home-fj");
    expect(fundamentalsLessons[0].focusKeys).toEqual(["f", "j"]);

    expect(COURSE_SECTIONS.map((s) => s.id)).toEqual(["home", "top", "bottom"]);

    const covered = new Set<string>();
    for (const lesson of fundamentalsLessons) {
      if (!lesson.isRowReview) {
        lesson.focusKeys.forEach((k) => covered.add(k));
      }
    }
    expect(Array.from(covered).sort()).toEqual(ALL_LETTERS);
  });

  it("includes a full-row review at the end of each Course 1 row section", () => {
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

  it("generates Course 1 drills containing only expected lesson keys and spaces", () => {
    const fundamentalsLessons = COURSE_SECTIONS.flatMap((s) => s.lessons);
    for (const lesson of fundamentalsLessons) {
      const text = generateLessonText(lesson, 0);
      expect(text.length).toBeGreaterThan(40);
      const allowed = new Set([...lesson.practiceKeys, " "]);
      for (const ch of text) {
        expect(allowed.has(ch)).toBe(true);
      }
    }
  });

  it("defines 4 distinct courses with unique lesson IDs and per-course 1..N numbering", () => {
    expect(COURSES.map((c) => c.id)).toEqual([
      "touch-typing-fundamentals",
      "word-fluency",
      "capitals-punctuation",
      "numbers-symbols",
    ]);

    const seenIds = new Set<string>();
    for (const course of COURSES) {
      const lessons = course.sections.flatMap((s) => s.lessons);
      expect(lessons.length).toBeGreaterThan(0);
      lessons.forEach((lesson, idx) => {
        expect(seenIds.has(lesson.id)).toBe(false);
        seenIds.add(lesson.id);
        expect(lesson.courseId).toBe(course.id);
        expect(lesson.order).toBe(idx + 1);
      });
    }
  });

  it("generates strictly lowercase word-only progression in Course 2 (Word Fluency) with increasing word length", () => {
    const wordCourse = getCourseById("word-fluency")!;
    expect(wordCourse.sections.length).toBe(4);

    const avgLengthsByUnit: number[] = [];

    for (const section of wordCourse.sections) {
      let totalLen = 0;
      let totalWords = 0;

      for (const lesson of section.lessons) {
        for (let variation = 0; variation < 3; variation++) {
          const text = generateLessonText(lesson, variation);
          expect(text).toMatch(/^[a-z]+( [a-z]+)+$/);
          const words = text.split(" ");
          expect(words.length).toBeGreaterThanOrEqual(18);
          for (const w of words) {
            totalLen += w.length;
            totalWords += 1;
          }
        }
      }
      avgLengthsByUnit.push(totalLen / totalWords);
    }

    // Average word length progresses monotonically across the 4 units
    expect(avgLengthsByUnit[0]).toBeLessThan(avgLengthsByUnit[1]);
    expect(avgLengthsByUnit[1]).toBeLessThan(avgLengthsByUnit[2]);
    expect(avgLengthsByUnit[2]).toBeLessThan(avgLengthsByUnit[3]);
  });

  it("drills opposite-hand capitals and all 6 simple punctuation marks in Course 3", () => {
    const leftCapLesson = getLessonById("cap-left-hand")!;
    const leftCapText = generateLessonText(leftCapLesson, 0);
    const leftCaps = leftCapText.match(/[A-Z]/g) ?? [];
    expect(leftCaps.length).toBeGreaterThan(15);
    for (const ch of leftCaps) {
      expect(getCharKeyInfo(ch)?.requiredShift).toBe("ShiftRight");
    }

    const rightCapLesson = getLessonById("cap-right-hand")!;
    const rightCapText = generateLessonText(rightCapLesson, 0);
    const rightCaps = rightCapText.match(/[A-Z]/g) ?? [];
    expect(rightCaps.length).toBeGreaterThan(15);
    for (const ch of rightCaps) {
      expect(getCharKeyInfo(ch)?.requiredShift).toBe("ShiftLeft");
    }

    // Punctuation review must include all 6 marks: : , . ? " '
    const punctReview = getLessonById("punct-review")!;
    for (let variation = 0; variation < 3; variation++) {
      const text = generateLessonText(punctReview, variation);
      for (const mark of [":", ",", ".", "?", '"', "'"]) {
        expect(text).toContain(mark);
      }
    }
  });

  it("drills all 10 digits and bridges into all 10 number-row symbols in Course 4", () => {
    const num47 = getLessonById("num-47")!;
    const num47Text = generateLessonText(num47, 0);
    expect(num47Text).toMatch(/^[47 ]+$/);

    const numReview = getLessonById("num-review")!;
    const numReviewText = generateLessonText(numReview, 0);
    for (const d of "0123456789") {
      expect(numReviewText).toContain(d);
    }
    // Unshifted numbers unit does not require Shift
    expect(getLessonKeyboardFeatures(numReview, numReviewText).showShiftKeys).toBe(
      false
    );
    expect(getLessonKeyboardFeatures(numReview, numReviewText).showNumberRow).toBe(
      true
    );

    const symReview = getLessonById("sym-review")!;
    for (let variation = 0; variation < 2; variation++) {
      const text = generateLessonText(symReview, variation);
      for (const d of "0123456789") {
        expect(text).toContain(d);
      }
      for (const sym of "!@#$%^&*()") {
        expect(text).toContain(sym);
      }
    }
  });

  it("ensures every character generated across all lessons and variations is mapped and typeable", () => {
    for (const lesson of COURSE_LESSONS) {
      for (let variation = 0; variation < 3; variation++) {
        const text = generateLessonText(lesson, variation);
        expect(text.length).toBeGreaterThan(30);
        for (const ch of text) {
          expect(
            getCharKeyInfo(ch),
            `Unmapped char "${ch}" in lesson ${lesson.id} variation ${variation}`
          ).toBeDefined();
        }
      }
    }
  });

  it("navigates seamlessly across all 4 courses via getNextLesson", () => {
    expect(getLessonById("home-fj")).toBeDefined();
    expect(getNextLesson("home-fj")?.id).toBe("home-dk");
    expect(getNextLesson("bottom-review")?.id).toBe("words-short-home");
    expect(getNextLesson("words-tricky-review")?.id).toBe("cap-left-hand");
    expect(getNextLesson("punct-review")?.id).toBe("num-47");
    expect(getNextLesson("sym-review")).toBeUndefined();
  });

  it("adapts keyboard feature visibility by lesson content", () => {
    const homeFj = getLessonById("home-fj")!;
    expect(getLessonKeyboardFeatures(homeFj, generateLessonText(homeFj, 0))).toEqual({
      showNumberRow: false,
      showShiftKeys: false,
      showPunctuationKeys: false,
      showQuoteKey: false,
    });

    const wordsShort = getLessonById("words-short-home")!;
    expect(
      getLessonKeyboardFeatures(wordsShort, generateLessonText(wordsShort, 0))
    ).toEqual({
      showNumberRow: false,
      showShiftKeys: false,
      showPunctuationKeys: false,
      showQuoteKey: false,
    });

    const capLeft = getLessonById("cap-left-hand")!;
    expect(getLessonKeyboardFeatures(capLeft, generateLessonText(capLeft, 0))).toEqual({
      showNumberRow: false,
      showShiftKeys: true,
      showPunctuationKeys: false,
      showQuoteKey: false,
    });

    const punctQuotes = getLessonById("punct-quotes")!;
    expect(
      getLessonKeyboardFeatures(punctQuotes, generateLessonText(punctQuotes, 0))
    ).toEqual({
      showNumberRow: false,
      showShiftKeys: true,
      showPunctuationKeys: true,
      showQuoteKey: true,
    });

    const sym45 = getLessonById("sym-45")!;
    expect(getLessonKeyboardFeatures(sym45, generateLessonText(sym45, 0))).toEqual({
      showNumberRow: true,
      showShiftKeys: true,
      showPunctuationKeys: false,
      showQuoteKey: false,
    });
  });
});

describe("opposite-shift enforcement & keystroke evaluation", () => {
  it("maps shifted characters to their opposite-hand Shift key", () => {
    // Left-hand keys require Right Shift
    for (const ch of ["A", "F", "T", "Z", "!", "@", "#", "$", "%"]) {
      const info = getCharKeyInfo(ch);
      expect(info?.requiresShift).toBe(true);
      expect(info?.requiredShift).toBe("ShiftRight");
    }

    // Right-hand keys require Left Shift
    for (const ch of ["J", "P", "M", "Y", ":", "?", '"', "^", "&", "*", "(", ")"]) {
      const info = getCharKeyInfo(ch);
      expect(info?.requiresShift).toBe(true);
      expect(info?.requiredShift).toBe("ShiftLeft");
    }

    // Unshifted keys do not require Shift
    for (const ch of ["a", "j", " ", ",", ".", "'", "0", "5"]) {
      const info = getCharKeyInfo(ch);
      expect(info?.requiresShift).toBe(false);
      expect(info?.requiredShift).toBeNull();
    }
  });

  it("enforces opposite Shift strictly when enabled and allows either Shift when disabled", () => {
    // Left-hand 'A' with Right Shift -> correct
    expect(
      evaluateKeystroke({
        expected: "A",
        pressedKey: "A",
        shiftLeftHeld: false,
        shiftRightHeld: true,
        capsLockOn: false,
        enforceOppositeShift: true,
      }).status
    ).toBe("correct");

    // Left-hand 'A' with Left Shift -> wrong_shift
    const wrongShift = evaluateKeystroke({
      expected: "A",
      pressedKey: "A",
      shiftLeftHeld: true,
      shiftRightHeld: false,
      capsLockOn: false,
      enforceOppositeShift: true,
    });
    expect(wrongShift.status).toBe("wrong_shift");
    if (wrongShift.status === "wrong_shift") {
      expect(wrongShift.requiredShift).toBe("ShiftRight");
      expect(wrongShift.wrongShiftUsed).toBe("ShiftLeft");
    }

    // Same-hand Shift allowed when enforceOppositeShift is turned off
    expect(
      evaluateKeystroke({
        expected: "A",
        pressedKey: "A",
        shiftLeftHeld: true,
        shiftRightHeld: false,
        capsLockOn: false,
        enforceOppositeShift: false,
      }).status
    ).toBe("correct");

    // Right-hand '?' with Right Shift -> wrong_shift requiring Left Shift
    const wrongPunctShift = evaluateKeystroke({
      expected: "?",
      pressedKey: "?",
      shiftLeftHeld: false,
      shiftRightHeld: true,
      capsLockOn: false,
      enforceOppositeShift: true,
    });
    expect(wrongPunctShift.status).toBe("wrong_shift");

    // Left-hand '$' with Left Shift -> wrong_shift requiring Right Shift
    const wrongSymbolShift = evaluateKeystroke({
      expected: "$",
      pressedKey: "$",
      shiftLeftHeld: true,
      shiftRightHeld: false,
      capsLockOn: false,
      enforceOppositeShift: true,
    });
    expect(wrongSymbolShift.status).toBe("wrong_shift");
  });

  it("rejects Caps Lock when expecting capitals or lowercase letters", () => {
    expect(
      evaluateKeystroke({
        expected: "A",
        pressedKey: "A",
        shiftLeftHeld: false,
        shiftRightHeld: false,
        capsLockOn: true,
        enforceOppositeShift: true,
      }).status
    ).toBe("caps_lock");

    expect(
      evaluateKeystroke({
        expected: "a",
        pressedKey: "A",
        shiftLeftHeld: false,
        shiftRightHeld: false,
        capsLockOn: true,
        enforceOppositeShift: true,
      }).status
    ).toBe("caps_lock");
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
