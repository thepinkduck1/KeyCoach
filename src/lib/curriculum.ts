import {
  COLON_QUESTION_SENTENCES,
  COMMA_PERIOD_SENTENCES,
  DIALOGUE_PUNCTUATION_SENTENCES,
  FULL_NUMBERS_SYMBOLS_SENTENCES,
  FULL_PUNCTUATION_REVIEW_SENTENCES,
  LEFT_CAP_WORDS,
  LONG_6_7_WORDS,
  LONG_7_9_WORDS,
  MEDIUM_BALANCED_WORDS,
  MEDIUM_ENDING_WORDS,
  MIXED_CASE_PHRASES,
  QUOTE_APOSTROPHE_SENTENCES,
  REAL_WORLD_NUMBER_ITEMS,
  REAL_WORLD_SYMBOL_EXPRESSIONS,
  RIGHT_CAP_WORDS,
  SHORT_COMMON_2_3_WORDS,
  SHORT_COMMON_4_WORDS,
  SHORT_HOME_WORDS,
  TRICKY_LONG_VOCAB_WORDS,
  TRICKY_ONE_HAND_WORDS,
  TRICKY_SAME_FINGER_WORDS,
} from "./word-tiers";

export type CourseId =
  | "touch-typing-fundamentals"
  | "word-fluency"
  | "capitals-punctuation"
  | "numbers-symbols";

export type CourseRowId = "home" | "top" | "bottom";

export type LessonKind =
  | "key-drill"
  | "word-progression"
  | "shift-drill"
  | "punctuation-drill"
  | "number-drill"
  | "symbol-drill";

export interface KeyboardFeatures {
  showNumberRow?: boolean;
  showShiftKeys?: boolean;
  showPunctuationKeys?: boolean;
  showQuoteKey?: boolean;
}

export interface CourseLesson {
  id: string;
  courseId: CourseId;
  sectionId: string;
  /** Section/row identifier (kept for compatibility with Course 1) */
  row: string;
  /** Per-course 1-based lesson number */
  order: number;
  title: string;
  subtitle: string;
  kind: LessonKind;
  /** New / primary keys taught in this lesson (shown as keycap pills) */
  focusKeys: string[];
  /** Optional descriptive pill tags for word/sentence lessons instead of individual keycaps */
  displayTags?: string[];
  /** Optional opposite-hand anchor key used for single-letter pinky drills */
  anchorKey?: string;
  /** Full set of keys used in structured key drills */
  practiceKeys: string[];
  isRowReview: boolean;
  /** Optional review badge label override (e.g. "Unit Review") */
  reviewLabel?: string;
  /** Adaptive keyboard controls for this lesson */
  keyboardFeatures?: KeyboardFeatures;
  /** Finger coaching tip shown before starting */
  tip: string;
}

export interface CourseSection {
  id: string;
  title: string;
  description: string;
  rowKeys: string[];
  headerBadges?: string[];
  lessons: CourseLesson[];
}

export interface CourseDefinition {
  id: CourseId;
  title: string;
  description: string;
  sections: CourseSection[];
}

// ============================================================================
// COURSE 1: TOUCH-TYPING FUNDAMENTALS (Existing IDs & order preserved)
// ============================================================================

const FUNDAMENTALS_LESSONS: CourseLesson[] = [
  // --- HOME ROW ---
  {
    id: "home-fj",
    courseId: "touch-typing-fundamentals",
    sectionId: "home",
    row: "home",
    order: 1,
    title: "F & J",
    subtitle: "Home row anchors",
    kind: "key-drill",
    focusKeys: ["f", "j"],
    practiceKeys: ["f", "j"],
    isRowReview: false,
    tip: "Rest your index fingers on the tactile bumps on F and J, and press Space with either thumb.",
  },
  {
    id: "home-dk",
    courseId: "touch-typing-fundamentals",
    sectionId: "home",
    row: "home",
    order: 2,
    title: "D & K",
    subtitle: "Middle fingers",
    kind: "key-drill",
    focusKeys: ["d", "k"],
    practiceKeys: ["d", "k"],
    isRowReview: false,
    tip: "Keep your index fingers lightly anchored on F and J while striking D and K with your middle fingers.",
  },
  {
    id: "home-sl",
    courseId: "touch-typing-fundamentals",
    sectionId: "home",
    row: "home",
    order: 3,
    title: "S & L",
    subtitle: "Ring fingers",
    kind: "key-drill",
    focusKeys: ["s", "l"],
    practiceKeys: ["s", "l"],
    isRowReview: false,
    tip: "Use your ring fingers for S and L without lifting your wrists off their relaxed hover position.",
  },
  {
    id: "home-gh",
    courseId: "touch-typing-fundamentals",
    sectionId: "home",
    row: "home",
    order: 4,
    title: "G & H",
    subtitle: "Index inner reach",
    kind: "key-drill",
    focusKeys: ["g", "h"],
    practiceKeys: ["g", "h"],
    isRowReview: false,
    tip: "Reach inward with your left index for G and right index for H, then return immediately to F and J.",
  },
  {
    id: "home-a",
    courseId: "touch-typing-fundamentals",
    sectionId: "home",
    row: "home",
    order: 5,
    title: "A",
    subtitle: "Left pinky (with J rhythm anchor)",
    kind: "key-drill",
    focusKeys: ["a"],
    anchorKey: "j",
    practiceKeys: ["a", "j"],
    isRowReview: false,
    tip: "Tap A cleanly with your left pinky, alternating with J on your right index to maintain hand balance.",
  },
  {
    id: "home-review",
    courseId: "touch-typing-fundamentals",
    sectionId: "home",
    row: "home",
    order: 6,
    title: "Home Row Review",
    subtitle: "All 9 home row letters",
    kind: "key-drill",
    focusKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    practiceKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    isRowReview: true,
    reviewLabel: "Row Review",
    tip: "Combine every home row letter in steady rhythm. Prioritize smooth accuracy over raw speed.",
  },

  // --- TOP ROW ---
  {
    id: "top-ru",
    courseId: "touch-typing-fundamentals",
    sectionId: "top",
    row: "top",
    order: 7,
    title: "R & U",
    subtitle: "Index reach up",
    kind: "key-drill",
    focusKeys: ["r", "u"],
    practiceKeys: ["r", "u"],
    isRowReview: false,
    tip: "Reach up from F to R with your left index and from J to U with your right index.",
  },
  {
    id: "top-ei",
    courseId: "touch-typing-fundamentals",
    sectionId: "top",
    row: "top",
    order: 8,
    title: "E & I",
    subtitle: "Middle reach up",
    kind: "key-drill",
    focusKeys: ["e", "i"],
    practiceKeys: ["e", "i"],
    isRowReview: false,
    tip: "Extend your middle fingers up from D to E and from K to I, keeping your other fingers relaxed.",
  },
  {
    id: "top-wo",
    courseId: "touch-typing-fundamentals",
    sectionId: "top",
    row: "top",
    order: 9,
    title: "W & O",
    subtitle: "Ring reach up",
    kind: "key-drill",
    focusKeys: ["w", "o"],
    practiceKeys: ["w", "o"],
    isRowReview: false,
    tip: "Reach up from S to W and from L to O with your ring fingers.",
  },
  {
    id: "top-qp",
    courseId: "touch-typing-fundamentals",
    sectionId: "top",
    row: "top",
    order: 10,
    title: "Q & P",
    subtitle: "Pinky reach up",
    kind: "key-drill",
    focusKeys: ["q", "p"],
    practiceKeys: ["q", "p"],
    isRowReview: false,
    tip: "Use your left pinky for Q and right pinky for P — small, controlled reaches without twisting your hands.",
  },
  {
    id: "top-ty",
    courseId: "touch-typing-fundamentals",
    sectionId: "top",
    row: "top",
    order: 11,
    title: "T & Y",
    subtitle: "Index diagonal reach",
    kind: "key-drill",
    focusKeys: ["t", "y"],
    practiceKeys: ["t", "y"],
    isRowReview: false,
    tip: "Reach up and inward with your left index for T and right index for Y, snapping back to F and J.",
  },
  {
    id: "top-review",
    courseId: "touch-typing-fundamentals",
    sectionId: "top",
    row: "top",
    order: 12,
    title: "Top Row Review",
    subtitle: "All 10 top row letters",
    kind: "key-drill",
    focusKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    practiceKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    isRowReview: true,
    reviewLabel: "Row Review",
    tip: "Bring all ten top row letters together while returning fingers toward the home row between strokes.",
  },

  // --- BOTTOM ROW ---
  {
    id: "bottom-vm",
    courseId: "touch-typing-fundamentals",
    sectionId: "bottom",
    row: "bottom",
    order: 13,
    title: "V & M",
    subtitle: "Index reach down",
    kind: "key-drill",
    focusKeys: ["v", "m"],
    practiceKeys: ["v", "m"],
    isRowReview: false,
    tip: "Curl your left index down from F to V and right index down from J to M.",
  },
  {
    id: "bottom-bn",
    courseId: "touch-typing-fundamentals",
    sectionId: "bottom",
    row: "bottom",
    order: 14,
    title: "B & N",
    subtitle: "Index inner reach down",
    kind: "key-drill",
    focusKeys: ["b", "n"],
    practiceKeys: ["b", "n"],
    isRowReview: false,
    tip: "Reach down and inward with your left index for B and right index for N.",
  },
  {
    id: "bottom-cx",
    courseId: "touch-typing-fundamentals",
    sectionId: "bottom",
    row: "bottom",
    order: 15,
    title: "C & X",
    subtitle: "Left middle & ring down",
    kind: "key-drill",
    focusKeys: ["c", "x"],
    practiceKeys: ["c", "x"],
    isRowReview: false,
    tip: "Use your left middle finger for C and left ring finger for X, keeping your index finger anchored near F.",
  },
  {
    id: "bottom-z",
    courseId: "touch-typing-fundamentals",
    sectionId: "bottom",
    row: "bottom",
    order: 16,
    title: "Z",
    subtitle: "Left pinky down (with M rhythm anchor)",
    kind: "key-drill",
    focusKeys: ["z"],
    anchorKey: "m",
    practiceKeys: ["z", "m"],
    isRowReview: false,
    tip: "Reach down to Z with your left pinky, alternating with M on your right index for steady pacing.",
  },
  {
    id: "bottom-review",
    courseId: "touch-typing-fundamentals",
    sectionId: "bottom",
    row: "bottom",
    order: 17,
    title: "Bottom Row Review",
    subtitle: "All 7 bottom row letters",
    kind: "key-drill",
    focusKeys: ["z", "x", "c", "v", "b", "n", "m"],
    practiceKeys: ["z", "x", "c", "v", "b", "n", "m"],
    isRowReview: true,
    reviewLabel: "Row Review",
    tip: "Practice all seven bottom row letters together. Watch your accuracy on the left-hand reaches Z, X, and C.",
  },
];

// ============================================================================
// COURSE 2: WORD FLUENCY (Lowercase only, no punctuation)
// ============================================================================

const WORD_FLUENCY_LESSONS: CourseLesson[] = [
  // Unit 1: Short & Easy Words (2-4 letters)
  {
    id: "words-short-home",
    courseId: "word-fluency",
    sectionId: "words-short",
    row: "words-short",
    order: 1,
    title: "Home & Core Short Words",
    subtitle: "Comfortable 2–4 letter words near home row",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["2–4 letters", "Home-heavy", "22 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Read each whole word ahead of your fingers and keep a steady, unhurried cadence.",
  },
  {
    id: "words-short-common",
    courseId: "word-fluency",
    sectionId: "words-short",
    row: "words-short",
    order: 2,
    title: "Everyday 2–3 Letter Words",
    subtitle: "Ultra-common short glue words",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["2–3 letters", "High frequency", "24 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "These short words make up a huge share of English text — aim for effortless, automatic bursts.",
  },
  {
    id: "words-short-four",
    courseId: "word-fluency",
    sectionId: "words-short",
    row: "words-short",
    order: 3,
    title: "Common 4-Letter Words",
    subtitle: "Frequent 4-letter words across all rows",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["4 letters", "All rows", "22 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Return lightly toward F and J after top- and bottom-row reaches to keep your accuracy high.",
  },
  {
    id: "words-short-review",
    courseId: "word-fluency",
    sectionId: "words-short",
    row: "words-short",
    order: 4,
    title: "Short Words Flow",
    subtitle: "Mixed 2–4 letter common vocabulary",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["2–4 letters", "25 words"],
    practiceKeys: [],
    isRowReview: true,
    reviewLabel: "Unit Review",
    tip: "Blend short 2-, 3-, and 4-letter words smoothly without pausing between spaces.",
  },

  // Unit 2: Everyday Medium Words (4-6 letters)
  {
    id: "words-med-balanced",
    courseId: "word-fluency",
    sectionId: "words-medium",
    row: "words-medium",
    order: 5,
    title: "Balanced Hand Words",
    subtitle: "Smooth 5-letter everyday words",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["5 letters", "Hand balance", "22 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Notice how alternating between left and right hands creates a natural, rolling rhythm.",
  },
  {
    id: "words-med-endings",
    courseId: "word-fluency",
    sectionId: "words-medium",
    row: "words-medium",
    order: 6,
    title: "Common Endings & Patterns",
    subtitle: "Words ending in -ing, -er, -ed, -ly, -al",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["5–6 letters", "Suffixes", "22 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Train common endings like -ing, -er, and -ed as single fluid motions rather than separate letters.",
  },
  {
    id: "words-med-review",
    courseId: "word-fluency",
    sectionId: "words-medium",
    row: "words-medium",
    order: 7,
    title: "Everyday Medium Review",
    subtitle: "Varied 4–6 letter common words",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["4–6 letters", "24 words"],
    practiceKeys: [],
    isRowReview: true,
    reviewLabel: "Unit Review",
    tip: "Stay consistent on every transition — speed grows fastest when you avoid backtracking mistakes.",
  },

  // Unit 3: Longer Common Words (6-9 letters)
  {
    id: "words-long-everyday",
    courseId: "word-fluency",
    sectionId: "words-long",
    row: "words-long",
    order: 8,
    title: "Common 6–7 Letter Words",
    subtitle: "Multi-syllable everyday vocabulary",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["6–7 letters", "Everyday", "20 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Keep your eyes slightly ahead of the active character so longer words stay smooth from start to finish.",
  },
  {
    id: "words-long-sustained",
    courseId: "word-fluency",
    sectionId: "words-long",
    row: "words-long",
    order: 9,
    title: "Sustained 7–9 Letter Words",
    subtitle: "Longer common words across all rows",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["7–9 letters", "Multi-row", "20 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Break longer words mentally into syllables rather than rushing the middle letters.",
  },
  {
    id: "words-long-review",
    courseId: "word-fluency",
    sectionId: "words-long",
    row: "words-long",
    order: 10,
    title: "Longer Words Flow",
    subtitle: "Mixed 6–9 letter everyday vocabulary",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["6–9 letters", "22 words"],
    practiceKeys: [],
    isRowReview: true,
    reviewLabel: "Unit Review",
    tip: "Maintain even tempo through long multi-row words without tensing your wrists.",
  },

  // Unit 4: Tricky & Complex Words (7-12 letters & awkward fingerings)
  {
    id: "words-tricky-samefinger",
    courseId: "word-fluency",
    sectionId: "words-tricky",
    row: "words-tricky",
    order: 11,
    title: "Same-Finger & Double Letters",
    subtitle: "Common words with awkward same-finger jumps",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["Same-finger", "Doubles", "20 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Give double letters and same-finger sequences (like ec, ce, de, un) a tiny deliberate pause for clean hits.",
  },
  {
    id: "words-tricky-onehand",
    courseId: "word-fluency",
    sectionId: "words-tricky",
    row: "words-tricky",
    order: 12,
    title: "One-Hand & Outer-Finger Words",
    subtitle: "Left/right hand streaks & pinky/ring stretches",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["One-hand", "Q/Z/X/P", "20 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Keep your wrist centered when one hand types several letters in a row, and reach lightly with your pinkies.",
  },
  {
    id: "words-tricky-long",
    courseId: "word-fluency",
    sectionId: "words-tricky",
    row: "words-tricky",
    order: 13,
    title: "Long Everyday Vocabulary",
    subtitle: "Common 9–12 letter words",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["9–12 letters", "Endurance", "18 words"],
    practiceKeys: [],
    isRowReview: false,
    tip: "Stay relaxed through long words — steady rhythm beats bursts of speed followed by stumbles.",
  },
  {
    id: "words-tricky-review",
    courseId: "word-fluency",
    sectionId: "words-tricky",
    row: "words-tricky",
    order: 14,
    title: "Word Fluency Mastery",
    subtitle: "Challenging mix of long and tricky words",
    kind: "word-progression",
    focusKeys: [],
    displayTags: ["All tiers", "Lowercase", "20 words"],
    practiceKeys: [],
    isRowReview: true,
    reviewLabel: "Unit Review",
    tip: "Bring together everything from short anchors to complex multi-row words with calm accuracy.",
  },
];

// ============================================================================
// COURSE 3: CAPITALS & PUNCTUATION
// ============================================================================

const CAPITALS_PUNCTUATION_LESSONS: CourseLesson[] = [
  // Unit 1: Capital Letters (Opposite Shift)
  {
    id: "cap-left-hand",
    courseId: "capitals-punctuation",
    sectionId: "capitals",
    row: "capitals",
    order: 1,
    title: "Left-Hand Capitals",
    subtitle: "Hold Right Shift with right pinky",
    kind: "shift-drill",
    focusKeys: ["F", "D", "S", "A", "E", "R", "T", "C"],
    displayTags: ["Right Shift"],
    practiceKeys: [],
    isRowReview: false,
    keyboardFeatures: { showShiftKeys: true },
    tip: "Always hold Right Shift with your right pinky when capitalizing any left-hand letter, then release cleanly.",
  },
  {
    id: "cap-right-hand",
    courseId: "capitals-punctuation",
    sectionId: "capitals",
    row: "capitals",
    order: 2,
    title: "Right-Hand Capitals",
    subtitle: "Hold Left Shift with left pinky",
    kind: "shift-drill",
    focusKeys: ["J", "K", "L", "H", "U", "I", "O", "P", "N", "M"],
    displayTags: ["Left Shift"],
    practiceKeys: [],
    isRowReview: false,
    keyboardFeatures: { showShiftKeys: true },
    tip: "Hold Left Shift with your left pinky for every right-hand capital letter — keep your right hand free to strike.",
  },
  {
    id: "cap-alternating",
    courseId: "capitals-punctuation",
    sectionId: "capitals",
    row: "capitals",
    order: 3,
    title: "Alternating Shift Hands",
    subtitle: "Switch smoothly between Right & Left Shift",
    kind: "shift-drill",
    focusKeys: [],
    displayTags: ["Right Shift ↔ Left Shift", "Alternating"],
    practiceKeys: [],
    isRowReview: false,
    keyboardFeatures: { showShiftKeys: true },
    tip: "Anticipate which hand owns the next capital letter and prepare the opposite pinky on Shift.",
  },
  {
    id: "cap-words",
    courseId: "capitals-punctuation",
    sectionId: "capitals",
    row: "capitals",
    order: 4,
    title: "Capitalized Common Words",
    subtitle: "Names, places, days & Title Case words",
    kind: "shift-drill",
    focusKeys: [],
    displayTags: ["Opposite Shift", "20 words"],
    practiceKeys: [],
    isRowReview: false,
    keyboardFeatures: { showShiftKeys: true },
    tip: "Release Shift immediately after the first letter so the second letter lands cleanly in lowercase.",
  },
  {
    id: "cap-review",
    courseId: "capitals-punctuation",
    sectionId: "capitals",
    row: "capitals",
    order: 5,
    title: "Capital Letters Review",
    subtitle: "Natural mixed-case phrases",
    kind: "shift-drill",
    focusKeys: [],
    displayTags: ["Mixed case", "Opposite Shift"],
    practiceKeys: [],
    isRowReview: true,
    reviewLabel: "Unit Review",
    keyboardFeatures: { showShiftKeys: true },
    tip: "Flow smoothly between lowercase words and opposite-shift capitals in realistic phrases.",
  },

  // Unit 2: Simple Punctuation (: , . ? " ')
  {
    id: "punct-comma-period",
    courseId: "capitals-punctuation",
    sectionId: "punctuation",
    row: "punctuation",
    order: 6,
    title: "Comma & Period",
    subtitle: "Right middle (,) & right ring (.)",
    kind: "punctuation-drill",
    focusKeys: [",", "."],
    practiceKeys: [",", "."],
    isRowReview: false,
    keyboardFeatures: { showShiftKeys: true, showPunctuationKeys: true },
    tip: "Curl your right middle finger down from K to comma (,) and right ring finger down from L to period (.).",
  },
  {
    id: "punct-quotes",
    courseId: "capitals-punctuation",
    sectionId: "punctuation",
    row: "punctuation",
    order: 7,
    title: "Apostrophe & Quotes",
    subtitle: "Right pinky (') & Left Shift + pinky (\")",
    kind: "punctuation-drill",
    focusKeys: ["'", '"'],
    practiceKeys: ["'", '"'],
    isRowReview: false,
    keyboardFeatures: {
      showShiftKeys: true,
      showPunctuationKeys: true,
      showQuoteKey: true,
    },
    tip: "Reach right with your right pinky for apostrophe ('), and add Left Shift for double quotes (\").",
  },
  {
    id: "punct-colon-question",
    courseId: "capitals-punctuation",
    sectionId: "punctuation",
    row: "punctuation",
    order: 8,
    title: "Colon & Question Mark",
    subtitle: "Left Shift + right pinky (: and ?)",
    kind: "punctuation-drill",
    focusKeys: [":", "?"],
    practiceKeys: [":", "?"],
    isRowReview: false,
    keyboardFeatures: { showShiftKeys: true, showPunctuationKeys: true },
    tip: "Both colon (:) and question mark (?) live on the right pinky — hold Left Shift for both.",
  },
  {
    id: "punct-dialogue",
    courseId: "capitals-punctuation",
    sectionId: "punctuation",
    row: "punctuation",
    order: 9,
    title: "Questions, Quotes & Lists",
    subtitle: "Combining punctuation in natural sentences",
    kind: "punctuation-drill",
    focusKeys: [":", ",", ".", "?", '"', "'"],
    practiceKeys: [":", ",", ".", "?", '"', "'"],
    isRowReview: false,
    keyboardFeatures: {
      showShiftKeys: true,
      showPunctuationKeys: true,
      showQuoteKey: true,
    },
    tip: "Keep your left pinky ready for Left Shift on quotes, colons, and question marks without losing home anchors.",
  },
  {
    id: "punct-review",
    courseId: "capitals-punctuation",
    sectionId: "punctuation",
    row: "punctuation",
    order: 10,
    title: "Punctuation Mastery",
    subtitle: "All six marks with capitals & sentences",
    kind: "punctuation-drill",
    focusKeys: [":", ",", ".", "?", '"', "'"],
    practiceKeys: [":", ",", ".", "?", '"', "'"],
    isRowReview: true,
    reviewLabel: "Unit Review",
    keyboardFeatures: {
      showShiftKeys: true,
      showPunctuationKeys: true,
      showQuoteKey: true,
    },
    tip: "Combine lowercase words, opposite-shift capitals, and all six punctuation marks smoothly.",
  },
];

// ============================================================================
// COURSE 4: NUMBERS & SYMBOLS (US ANSI QWERTY)
// ============================================================================

const NUMBERS_SYMBOLS_LESSONS: CourseLesson[] = [
  // Unit 1: Number Row (0-9)
  {
    id: "num-47",
    courseId: "numbers-symbols",
    sectionId: "numbers",
    row: "numbers",
    order: 1,
    title: "4 & 7",
    subtitle: "Index fingers reach to number row",
    kind: "number-drill",
    focusKeys: ["4", "7"],
    practiceKeys: ["4", "7"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true },
    tip: "Reach up two rows with your left index from F to 4 and right index from J to 7, then return home.",
  },
  {
    id: "num-56",
    courseId: "numbers-symbols",
    sectionId: "numbers",
    row: "numbers",
    order: 2,
    title: "5 & 6",
    subtitle: "Index inner reaches to number row",
    kind: "number-drill",
    focusKeys: ["5", "6"],
    practiceKeys: ["5", "6"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true },
    tip: "Use your left index for 5 and right index for 6 — keep your other fingers lightly hovering near home row.",
  },
  {
    id: "num-38",
    courseId: "numbers-symbols",
    sectionId: "numbers",
    row: "numbers",
    order: 3,
    title: "3 & 8",
    subtitle: "Middle fingers reach up",
    kind: "number-drill",
    focusKeys: ["3", "8"],
    practiceKeys: ["3", "8"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true },
    tip: "Reach straight up from D to 3 with your left middle finger and from K to 8 with your right middle finger.",
  },
  {
    id: "num-29",
    courseId: "numbers-symbols",
    sectionId: "numbers",
    row: "numbers",
    order: 4,
    title: "2 & 9",
    subtitle: "Ring fingers reach up",
    kind: "number-drill",
    focusKeys: ["2", "9"],
    practiceKeys: ["2", "9"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true },
    tip: "Extend your left ring finger from S to 2 and right ring finger from L to 9 without twisting your wrists.",
  },
  {
    id: "num-10",
    courseId: "numbers-symbols",
    sectionId: "numbers",
    row: "numbers",
    order: 5,
    title: "1 & 0",
    subtitle: "Pinky reaches to outer number keys",
    kind: "number-drill",
    focusKeys: ["1", "0"],
    practiceKeys: ["1", "0"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true },
    tip: "Reach up with your left pinky to 1 and right pinky to 0 — controlled reaches keep your hands aligned.",
  },
  {
    id: "num-review",
    courseId: "numbers-symbols",
    sectionId: "numbers",
    row: "numbers",
    order: 6,
    title: "Number Row & Real Numbers",
    subtitle: "All 10 digits plus everyday numbers",
    kind: "number-drill",
    focusKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    practiceKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    isRowReview: true,
    reviewLabel: "Unit Review",
    keyboardFeatures: { showNumberRow: true },
    tip: "Combine all ten digits in steady groups and realistic everyday numbers like years, rooms, and pages.",
  },

  // Unit 2: Number-Row Symbols (! @ # $ % ^ & * ( ))
  {
    id: "sym-45",
    courseId: "numbers-symbols",
    sectionId: "symbols",
    row: "symbols",
    order: 7,
    title: "4/$ & 5/%",
    subtitle: "Left index digits to symbols (Right Shift)",
    kind: "symbol-drill",
    focusKeys: ["$", "%"],
    displayTags: ["4→$", "5→%", "Right Shift"],
    practiceKeys: ["4", "5", "$", "%"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true, showShiftKeys: true },
    tip: "Hold Right Shift with your right pinky while your left index reaches to 4 for $ and 5 for %.",
  },
  {
    id: "sym-123",
    courseId: "numbers-symbols",
    sectionId: "symbols",
    row: "symbols",
    order: 8,
    title: "1/! 2/@ 3/#",
    subtitle: "Left outer digits to symbols (Right Shift)",
    kind: "symbol-drill",
    focusKeys: ["!", "@", "#"],
    displayTags: ["1→!", "2→@", "3→#", "Right Shift"],
    practiceKeys: ["1", "2", "3", "!", "@", "#"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true, showShiftKeys: true },
    tip: "Anchor Right Shift with your right pinky so your left pinky (1/!), ring (2/@), and middle (3/#) reach cleanly.",
  },
  {
    id: "sym-90",
    courseId: "numbers-symbols",
    sectionId: "symbols",
    row: "symbols",
    order: 9,
    title: "9/( & 0/)",
    subtitle: "Parentheses on 9 and 0 (Left Shift)",
    kind: "symbol-drill",
    focusKeys: ["(", ")"],
    displayTags: ["9→(", "0→)", "Left Shift"],
    practiceKeys: ["9", "0", "(", ")"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true, showShiftKeys: true },
    tip: "Hold Left Shift while your right ring finger taps 9 for ( and right pinky taps 0 for ).",
  },
  {
    id: "sym-678",
    courseId: "numbers-symbols",
    sectionId: "symbols",
    row: "symbols",
    order: 10,
    title: "6/^ 7/& 8/*",
    subtitle: "Right index & middle symbols (Left Shift)",
    kind: "symbol-drill",
    focusKeys: ["^", "&", "*"],
    displayTags: ["6→^", "7→&", "8→*", "Left Shift"],
    practiceKeys: ["6", "7", "8", "^", "&", "*"],
    isRowReview: false,
    keyboardFeatures: { showNumberRow: true, showShiftKeys: true },
    tip: "Hold Left Shift while your right index hits 6 (^) and 7 (&), and your right middle finger hits 8 (*).",
  },
  {
    id: "sym-mixed",
    courseId: "numbers-symbols",
    sectionId: "symbols",
    row: "symbols",
    order: 11,
    title: "Real-World Expressions",
    subtitle: "Prices, percentages, tags, emails & math",
    kind: "symbol-drill",
    focusKeys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    practiceKeys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    isRowReview: false,
    keyboardFeatures: {
      showNumberRow: true,
      showShiftKeys: true,
      showPunctuationKeys: true,
    },
    tip: "Switch smoothly between Right Shift (! @ # $ %) and Left Shift (^ & * ( )) in realistic expressions.",
  },
  {
    id: "sym-review",
    courseId: "numbers-symbols",
    sectionId: "symbols",
    row: "symbols",
    order: 12,
    title: "Numbers & Symbols Mastery",
    subtitle: "Full sentences with digits, symbols & punctuation",
    kind: "symbol-drill",
    focusKeys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    practiceKeys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    isRowReview: true,
    reviewLabel: "Unit Review",
    keyboardFeatures: {
      showNumberRow: true,
      showShiftKeys: true,
      showPunctuationKeys: true,
      showQuoteKey: true,
    },
    tip: "Put every skill together: lowercase flow, opposite-shift capitals, punctuation, digits, and number-row symbols.",
  },
];

// ============================================================================
// SECTIONS & COURSES
// ============================================================================

export const COURSE_SECTIONS: CourseSection[] = [
  {
    id: "home",
    title: "Home Row",
    description: "Build your foundation on the resting row, starting with F & J.",
    rowKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    lessons: FUNDAMENTALS_LESSONS.filter((l) => l.sectionId === "home"),
  },
  {
    id: "top",
    title: "Top Row",
    description: "Extend upward from your home anchors across all ten top-row letters.",
    rowKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    lessons: FUNDAMENTALS_LESSONS.filter((l) => l.sectionId === "top"),
  },
  {
    id: "bottom",
    title: "Bottom Row",
    description: "Master downward reaches across all seven bottom-row letters.",
    rowKeys: ["z", "x", "c", "v", "b", "n", "m"],
    lessons: FUNDAMENTALS_LESSONS.filter((l) => l.sectionId === "bottom"),
  },
];

const WORD_FLUENCY_SECTIONS: CourseSection[] = [
  {
    id: "words-short",
    title: "Short & Easy Words",
    description: "Build effortless word rhythm with common 2–4 letter lowercase words.",
    rowKeys: [],
    headerBadges: ["2–4 letters", "Lowercase"],
    lessons: WORD_FLUENCY_LESSONS.filter((l) => l.sectionId === "words-short"),
  },
  {
    id: "words-medium",
    title: "Everyday Medium Words",
    description: "Transition to smooth 4–6 letter vocabulary and common English endings.",
    rowKeys: [],
    headerBadges: ["4–6 letters", "Lowercase"],
    lessons: WORD_FLUENCY_LESSONS.filter((l) => l.sectionId === "words-medium"),
  },
  {
    id: "words-long",
    title: "Longer Common Words",
    description: "Sustain rhythm across multi-row 6–9 letter everyday words.",
    rowKeys: [],
    headerBadges: ["6–9 letters", "Lowercase"],
    lessons: WORD_FLUENCY_LESSONS.filter((l) => l.sectionId === "words-long"),
  },
  {
    id: "words-tricky",
    title: "Tricky & Complex Words",
    description: "Conquer same-finger jumps, double letters, one-hand streaks, and 9–12 letter words.",
    rowKeys: [],
    headerBadges: ["7–12 letters", "Harder patterns"],
    lessons: WORD_FLUENCY_LESSONS.filter((l) => l.sectionId === "words-tricky"),
  },
];

const CAPITALS_PUNCTUATION_SECTIONS: CourseSection[] = [
  {
    id: "capitals",
    title: "Capital Letters (Opposite Shift)",
    description: "Drill holding Right Shift for left-hand capitals and Left Shift for right-hand capitals.",
    rowKeys: [],
    headerBadges: ["A–Z", "Opposite Shift"],
    lessons: CAPITALS_PUNCTUATION_LESSONS.filter((l) => l.sectionId === "capitals"),
  },
  {
    id: "punctuation",
    title: "Simple Punctuation",
    description: "Add commas, periods, apostrophes, quotes, colons, and question marks to natural sentences.",
    rowKeys: [":", ",", ".", "?", '"', "'"],
    lessons: CAPITALS_PUNCTUATION_LESSONS.filter((l) => l.sectionId === "punctuation"),
  },
];

const NUMBERS_SYMBOLS_SECTIONS: CourseSection[] = [
  {
    id: "numbers",
    title: "Number Row",
    description: "Learn every digit from 0 to 9 by finger pair, finishing with realistic everyday numbers.",
    rowKeys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    lessons: NUMBERS_SYMBOLS_LESSONS.filter((l) => l.sectionId === "numbers"),
  },
  {
    id: "symbols",
    title: "Number-Row Symbols",
    description: "Bridge each number key to its shifted symbol using opposite-hand Shift.",
    rowKeys: ["!", "@", "#", "$", "%", "^", "&", "*", "(", ")"],
    lessons: NUMBERS_SYMBOLS_LESSONS.filter((l) => l.sectionId === "symbols"),
  },
];

export const COURSES: CourseDefinition[] = [
  {
    id: "touch-typing-fundamentals",
    title: "Touch-Typing Fundamentals",
    description: "Master finger placement across all 26 letters on the home, top, and bottom rows.",
    sections: COURSE_SECTIONS,
  },
  {
    id: "word-fluency",
    title: "Word Fluency",
    description: "Progress from short, easy lowercase words to longer, trickier everyday vocabulary with no punctuation.",
    sections: WORD_FLUENCY_SECTIONS,
  },
  {
    id: "capitals-punctuation",
    title: "Capitals & Punctuation",
    description: "Build opposite-hand Shift habits for capital letters, then introduce everyday punctuation marks.",
    sections: CAPITALS_PUNCTUATION_SECTIONS,
  },
  {
    id: "numbers-symbols",
    title: "Numbers & Symbols",
    description: "Reach cleanly to the number row for digits 0–9, then bridge directly into shifted number-row symbols.",
    sections: NUMBERS_SYMBOLS_SECTIONS,
  },
];

export const COURSE_LESSONS: CourseLesson[] = COURSES.flatMap((course) =>
  course.sections.flatMap((section) => section.lessons)
);

export function getCourseById(id: CourseId): CourseDefinition | undefined {
  return COURSES.find((course) => course.id === id);
}

export function getLessonById(id: string): CourseLesson | undefined {
  return COURSE_LESSONS.find((lesson) => lesson.id === id);
}

export function getNextLesson(currentId: string): CourseLesson | undefined {
  const idx = COURSE_LESSONS.findIndex((lesson) => lesson.id === currentId);
  if (idx === -1 || idx + 1 >= COURSE_LESSONS.length) return undefined;
  return COURSE_LESSONS[idx + 1];
}

export function getLessonKeyboardFeatures(
  lesson: CourseLesson,
  text?: string
): Required<KeyboardFeatures> {
  const explicit = lesson.keyboardFeatures ?? {};
  const sample = text ?? "";
  const hasDigitOrNumSymbol = /[0-9!@#$%^&*()]/.test(sample);
  const hasShiftChar = /[A-Z:"?!@#$%^&*()]/.test(sample);
  const hasQuote = /['"]/.test(sample);
  const hasPunct = /[,.;:'"?/]/.test(sample);

  return {
    showNumberRow: Boolean(explicit.showNumberRow || hasDigitOrNumSymbol),
    showShiftKeys: Boolean(explicit.showShiftKeys || hasShiftChar),
    showPunctuationKeys: Boolean(explicit.showPunctuationKeys || hasPunct),
    showQuoteKey: Boolean(explicit.showQuoteKey || hasQuote),
  };
}

// ============================================================================
// DETERMINISTIC PRNG & DRILL GENERATORS
// ============================================================================

/** Deterministic PRNG (Mulberry32) so lessons start predictable and vary cleanly per seed */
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

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function sampleWithoutImmediateRepeat(
  pool: readonly string[],
  count: number,
  rand: () => number
): string[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const result: string[] = [];
  let cursor = 0;
  while (result.length < count) {
    const candidate = copy[cursor % copy.length];
    cursor += 1;
    if (result[result.length - 1] !== candidate || copy.length === 1) {
      result.push(candidate);
    }
  }
  return result;
}

function generatePairDrill(
  a: string,
  b: string,
  variation: number,
  rand: () => number,
  targetGroups = 16
): string {
  const baseGroups = [
    `${a}${a}${a}`,
    `${b}${b}${b}`,
    `${a}${b}${a}`,
    `${b}${a}${b}`,
    `${a}${a}${b}${b}`,
    `${b}${b}${a}${a}`,
    `${a}${b}${b}${a}`,
    `${b}${a}${a}${b}`,
  ];

  const patternPool = [
    `${a}${b}${a}${b}`,
    `${b}${a}${b}${a}`,
    `${a}${a}${b}${a}`,
    `${b}${b}${a}${b}`,
    `${a}${b}${b}${b}`,
    `${b}${a}${a}${a}`,
    `${a}${b}${a}${a}`,
    `${b}${a}${b}${b}`,
    `${a}${a}${b}${b}`,
    `${b}${b}${a}${a}`,
    `${a}${b}${b}${a}`,
    `${b}${a}${a}${b}`,
  ];

  const groups = variation === 0 ? [...baseGroups] : [];
  while (groups.length < targetGroups) {
    const candidate = patternPool[Math.floor(rand() * patternPool.length)];
    if (groups[groups.length - 1] !== candidate) {
      groups.push(candidate);
    }
  }
  return groups.join(" ");
}

function generateWordProgressionText(
  lesson: CourseLesson,
  rand: () => number
): string {
  switch (lesson.id) {
    case "words-short-home":
      return sampleWithoutImmediateRepeat(SHORT_HOME_WORDS, 22, rand).join(" ");
    case "words-short-common":
      return sampleWithoutImmediateRepeat(SHORT_COMMON_2_3_WORDS, 24, rand).join(" ");
    case "words-short-four":
      return sampleWithoutImmediateRepeat(SHORT_COMMON_4_WORDS, 22, rand).join(" ");
    case "words-short-review": {
      const combined = [
        ...SHORT_HOME_WORDS,
        ...SHORT_COMMON_2_3_WORDS,
        ...SHORT_COMMON_4_WORDS,
      ];
      return sampleWithoutImmediateRepeat(combined, 25, rand).join(" ");
    }
    case "words-med-balanced":
      return sampleWithoutImmediateRepeat(MEDIUM_BALANCED_WORDS, 22, rand).join(" ");
    case "words-med-endings":
      return sampleWithoutImmediateRepeat(MEDIUM_ENDING_WORDS, 22, rand).join(" ");
    case "words-med-review": {
      const combined = [...MEDIUM_BALANCED_WORDS, ...MEDIUM_ENDING_WORDS];
      return sampleWithoutImmediateRepeat(combined, 24, rand).join(" ");
    }
    case "words-long-everyday":
      return sampleWithoutImmediateRepeat(LONG_6_7_WORDS, 20, rand).join(" ");
    case "words-long-sustained":
      return sampleWithoutImmediateRepeat(LONG_7_9_WORDS, 20, rand).join(" ");
    case "words-long-review": {
      const combined = [...LONG_6_7_WORDS, ...LONG_7_9_WORDS];
      return sampleWithoutImmediateRepeat(combined, 22, rand).join(" ");
    }
    case "words-tricky-samefinger":
      return sampleWithoutImmediateRepeat(TRICKY_SAME_FINGER_WORDS, 20, rand).join(" ");
    case "words-tricky-onehand":
      return sampleWithoutImmediateRepeat(TRICKY_ONE_HAND_WORDS, 20, rand).join(" ");
    case "words-tricky-long":
      return sampleWithoutImmediateRepeat(TRICKY_LONG_VOCAB_WORDS, 18, rand).join(" ");
    case "words-tricky-review":
    default: {
      const combined = [
        ...TRICKY_SAME_FINGER_WORDS,
        ...TRICKY_ONE_HAND_WORDS,
        ...TRICKY_LONG_VOCAB_WORDS,
      ];
      return sampleWithoutImmediateRepeat(combined, 20, rand).join(" ");
    }
  }
}

function generateShiftDrillText(
  lesson: CourseLesson,
  variation: number,
  rand: () => number
): string {
  switch (lesson.id) {
    case "cap-left-hand": {
      const warmups =
        variation === 0
          ? ["Fa", "Da", "Sa", "Aa", "Ga", "Ra", "Ea", "Ta", "Ca", "Ba"]
          : sampleWithoutImmediateRepeat(
              ["Fa", "Da", "Sa", "Aa", "Ga", "Ra", "Ea", "Wa", "Qa", "Ta", "Va", "Ca", "Xa", "Za", "Ba"],
              8,
              rand
            );
      const words = sampleWithoutImmediateRepeat(LEFT_CAP_WORDS, 14, rand);
      return [...warmups, ...words].join(" ");
    }
    case "cap-right-hand": {
      const warmups =
        variation === 0
          ? ["Ja", "Ka", "La", "Ha", "Ua", "Ia", "Oa", "Pa", "Na", "Ma"]
          : sampleWithoutImmediateRepeat(
              ["Ja", "Ka", "La", "Ha", "Ya", "Ua", "Ia", "Oa", "Pa", "Na", "Ma"],
              8,
              rand
            );
      const words = sampleWithoutImmediateRepeat(RIGHT_CAP_WORDS, 14, rand);
      return [...warmups, ...words].join(" ");
    }
    case "cap-alternating": {
      const warmups =
        variation === 0
          ? ["Fa", "Ja", "Da", "Ka", "Sa", "La", "Ra", "Ua"]
          : ["Ea", "Ia", "Wa", "Oa", "Ta", "Ya", "Ca", "Na"];
      const leftWords = sampleWithoutImmediateRepeat(LEFT_CAP_WORDS, 8, rand);
      const rightWords = sampleWithoutImmediateRepeat(RIGHT_CAP_WORDS, 8, rand);
      const interleaved: string[] = [];
      for (let i = 0; i < 8; i++) {
        interleaved.push(leftWords[i], rightWords[i]);
      }
      return [...warmups, ...interleaved].join(" ");
    }
    case "cap-words": {
      const leftWords = sampleWithoutImmediateRepeat(LEFT_CAP_WORDS, 10, rand);
      const rightWords = sampleWithoutImmediateRepeat(RIGHT_CAP_WORDS, 10, rand);
      const combined = sampleWithoutImmediateRepeat(
        [...leftWords, ...rightWords],
        20,
        rand
      );
      return combined.join(" ");
    }
    case "cap-review":
    default: {
      const phrases = sampleWithoutImmediateRepeat(MIXED_CASE_PHRASES, 3, rand);
      return phrases.join(" ");
    }
  }
}

function generatePunctuationDrillText(
  lesson: CourseLesson,
  variation: number,
  rand: () => number
): string {
  switch (lesson.id) {
    case "punct-comma-period": {
      const intro =
        variation === 0
          ? ["red, blue, green.", "fast, calm, steady."]
          : [];
      const rest = sampleWithoutImmediateRepeat(
        COMMA_PERIOD_SENTENCES.slice(2),
        variation === 0 ? 2 : 3,
        rand
      );
      return [...intro, ...rest].join(" ");
    }
    case "punct-quotes": {
      const intro =
        variation === 0
          ? ["it's don't we're you'll", "\"keep going\" \"stay calm\""]
          : [];
      const rest = sampleWithoutImmediateRepeat(
        QUOTE_APOSTROPHE_SENTENCES.slice(2),
        variation === 0 ? 2 : 3,
        rand
      );
      return [...intro, ...rest].join(" ");
    }
    case "punct-colon-question": {
      const intro =
        variation === 0 ? ["Note: ready? Goal: accuracy? Plan: start now."] : [];
      const rest = sampleWithoutImmediateRepeat(
        COLON_QUESTION_SENTENCES.slice(1),
        variation === 0 ? 2 : 3,
        rand
      );
      return [...intro, ...rest].join(" ");
    }
    case "punct-dialogue": {
      const picked = sampleWithoutImmediateRepeat(
        DIALOGUE_PUNCTUATION_SENTENCES,
        3,
        rand
      );
      return picked.join(" ");
    }
    case "punct-review":
    default: {
      // Guarantee all 6 punctuation marks (: , . ? " ') appear in every variation
      const anchor = FULL_PUNCTUATION_REVIEW_SENTENCES[variation % FULL_PUNCTUATION_REVIEW_SENTENCES.length];
      const others = FULL_PUNCTUATION_REVIEW_SENTENCES.filter((s) => s !== anchor);
      const picked = [anchor, ...sampleWithoutImmediateRepeat(others, 2, rand)];
      const joined = picked.join(" ");
      // Ensure every one of the 6 marks is present
      const requiredMarks = [":", ",", ".", "?", '"', "'"];
      const missing = requiredMarks.some((m) => !joined.includes(m));
      if (missing) {
        return [
          FULL_PUNCTUATION_REVIEW_SENTENCES[0],
          FULL_PUNCTUATION_REVIEW_SENTENCES[1],
          FULL_PUNCTUATION_REVIEW_SENTENCES[2],
        ].join(" ");
      }
      return joined;
    }
  }
}

function generateNumberDrillText(
  lesson: CourseLesson,
  variation: number,
  rand: () => number
): string {
  if (!lesson.isRowReview && lesson.focusKeys.length === 2) {
    const [a, b] = lesson.focusKeys;
    return generatePairDrill(a, b, variation, rand, 16);
  }

  // Number Row Review: balanced digit groups covering all 0-9 + realistic unshifted numbers
  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  const warmGroups =
    variation === 0
      ? ["1234", "5678", "9012", "3456", "7890"]
      : [
          sampleWithoutImmediateRepeat(digits, 4, rand).join(""),
          sampleWithoutImmediateRepeat(digits, 4, rand).join(""),
          sampleWithoutImmediateRepeat(digits, 4, rand).join(""),
          "1029",
          "3847",
          "5601",
        ];
  const realItems = sampleWithoutImmediateRepeat(REAL_WORLD_NUMBER_ITEMS, 10, rand);
  return [...warmGroups, ...realItems].join(" ");
}

function generateSymbolDrillText(
  lesson: CourseLesson,
  variation: number,
  rand: () => number
): string {
  switch (lesson.id) {
    case "sym-45": {
      const warmup = variation === 0 ? ["4$", "5%", "4$4", "5%5", "$45", "54%"] : [];
      const pool = [
        "$40", "50%", "$45", "55%", "$54", "45%", "$44", "5%", "$5", "4%",
        "$450", "40%", "$500", "50%", "$4", "$55", "45%", "$405", "54%", "$540",
      ];
      return [...warmup, ...sampleWithoutImmediateRepeat(pool, 14, rand)].join(" ");
    }
    case "sym-123": {
      const warmup = variation === 0 ? ["1!", "2@", "3#", "1!1", "2@2", "3#3"] : [];
      const pool = [
        "#1", "#23", "#12", "#31", "go!", "yes!", "wait!", "done!", "nice!",
        "sam@mail", "hi@home", "dev@work", "team@site", "item #2", "tag #3",
        "step #1", "alert!", "ready!", "test@lab", "#321",
      ];
      return [...warmup, ...sampleWithoutImmediateRepeat(pool, 13, rand)].join(" ");
    }
    case "sym-90": {
      const warmup = variation === 0 ? ["9(", "0)", "9(0)", "(90)", "(09)"] : [];
      const pool = [
        "(10)", "(29)", "(90)", "(2026)", "(19)", "(80)", "(99)", "(0)",
        "(note)", "(yes)", "(item)", "(ok)", "(top)", "(end)", "(sum)", "(net)",
        "(9)", "(100)", "(45)", "(70)",
      ];
      return [...warmup, ...sampleWithoutImmediateRepeat(pool, 13, rand)].join(" ");
    }
    case "sym-678": {
      const warmup = variation === 0 ? ["6^", "7&", "8*", "6^7", "7&8", "8*6"] : [];
      const pool = [
        "2^6", "7&8", "6*8", "8*7", "10^6", "3^7", "4*8", "7*7", "2^8", "8^2",
        "a & b", "x & y", "Q & A", "R & D", "6 * 7", "8 * 8", "5^2", "9 * 6",
        "up & down", "fast & clean",
      ];
      return [...warmup, ...sampleWithoutImmediateRepeat(pool, 13, rand)].join(" ");
    }
    case "sym-mixed": {
      return sampleWithoutImmediateRepeat(REAL_WORLD_SYMBOL_EXPRESSIONS, 15, rand).join(
        " "
      );
    }
    case "sym-review":
    default: {
      // Guarantee full coverage of all digits 0-9 and all symbols ! @ # $ % ^ & * ( )
      const coverageSentence =
        FULL_NUMBERS_SYMBOLS_SENTENCES[FULL_NUMBERS_SYMBOLS_SENTENCES.length - 1];
      const others = FULL_NUMBERS_SYMBOLS_SENTENCES.slice(0, -1);
      const picked = sampleWithoutImmediateRepeat(others, 2, rand);
      return variation === 0
        ? [picked[0], picked[1], coverageSentence].join(" ")
        : [picked[0], coverageSentence, picked[1]].join(" ");
    }
  }
}

/**
 * Generates structured drill text for any course lesson.
 * Deterministic per (lesson.id, variation) so Repeat Same replays identically
 * and New Variation yields fresh practice.
 */
export function generateLessonText(lesson: CourseLesson, variation = 0): string {
  const rand = mulberry32(hashString(`${lesson.id}:${variation}`));

  if (lesson.kind === "word-progression") {
    return generateWordProgressionText(lesson, rand);
  }
  if (lesson.kind === "shift-drill") {
    return generateShiftDrillText(lesson, variation, rand);
  }
  if (lesson.kind === "punctuation-drill") {
    return generatePunctuationDrillText(lesson, variation, rand);
  }
  if (lesson.kind === "number-drill") {
    return generateNumberDrillText(lesson, variation, rand);
  }
  if (lesson.kind === "symbol-drill") {
    return generateSymbolDrillText(lesson, variation, rand);
  }

  // Course 1 key-drill lessons (existing behavior preserved)
  if (!lesson.isRowReview && lesson.focusKeys.length === 2) {
    const [a, b] = lesson.focusKeys;
    return generatePairDrill(a, b, variation, rand, 16);
  }

  if (!lesson.isRowReview && lesson.focusKeys.length === 1) {
    const k = lesson.focusKeys[0];
    const anchor = lesson.anchorKey ?? "j";
    const baseGroups = [
      `${k}${k}${k}`,
      `${k}${anchor}${k}`,
      `${anchor}${k}${k}`,
      `${k}${k}${anchor}`,
      `${k}${anchor}${k}${k}`,
      `${k}${k}${anchor}${k}`,
    ];

    const pool = [
      `${k}${k}${anchor}${k}`,
      `${k}${anchor}${k}${k}`,
      `${anchor}${k}${k}${k}`,
      `${k}${k}${k}${anchor}`,
      `${k}${anchor}${k}${anchor}`,
      `${anchor}${k}${anchor}${k}`,
      `${k}${k}${anchor}`,
      `${k}${anchor}${k}`,
    ];

    const groups = variation === 0 ? [...baseGroups] : [];
    const targetGroups = 15;
    while (groups.length < targetGroups) {
      const candidate = pool[Math.floor(rand() * pool.length)];
      if (groups[groups.length - 1] !== candidate) {
        groups.push(candidate);
      }
    }
    return groups.join(" ");
  }

  // Full row review: ensure balanced coverage across all row keys
  const keys = lesson.practiceKeys;
  const counts: Record<string, number> = {};
  for (const k of keys) counts[k] = 0;

  const groups: string[] = [];
  const targetGroups = 22;

  for (let g = 0; g < targetGroups; g++) {
    const groupLen = g % 3 === 0 ? 5 : 4;
    let word = "";
    for (let c = 0; c < groupLen; c++) {
      const minCount = Math.min(...keys.map((k) => counts[k]));
      const underUsed = keys.filter((k) => counts[k] <= minCount + 1);
      const pool = rand() < 0.7 ? underUsed : keys;

      let chosen = pool[Math.floor(rand() * pool.length)];
      if (
        word.length >= 2 &&
        word[word.length - 1] === chosen &&
        word[word.length - 2] === chosen
      ) {
        const others = keys.filter((k) => k !== chosen);
        chosen = others[Math.floor(rand() * others.length)];
      }
      word += chosen;
      counts[chosen] += 1;
    }
    groups.push(word);
  }

  return groups.join(" ");
}
