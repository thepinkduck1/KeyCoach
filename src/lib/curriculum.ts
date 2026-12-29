export type CourseRowId = "home" | "top" | "bottom";

export interface CourseLesson {
  id: string;
  row: CourseRowId;
  order: number;
  title: string;
  subtitle: string;
  /** New / primary keys taught in this lesson */
  focusKeys: string[];
  /** Optional opposite-hand anchor key used for single-letter pinky drills */
  anchorKey?: string;
  /** Full set of keys used in the drill */
  practiceKeys: string[];
  isRowReview: boolean;
  /** Finger coaching tip shown before starting */
  tip: string;
}

export interface CourseSection {
  id: CourseRowId;
  title: string;
  description: string;
  rowKeys: string[];
  lessons: CourseLesson[];
}

export interface CourseDefinition {
  id: string;
  title: string;
  sections: CourseSection[];
}

export const COURSE_LESSONS: CourseLesson[] = [
  // --- HOME ROW ---
  {
    id: "home-fj",
    row: "home",
    order: 1,
    title: "F & J",
    subtitle: "Home row anchors",
    focusKeys: ["f", "j"],
    practiceKeys: ["f", "j"],
    isRowReview: false,
    tip: "Rest your index fingers on the tactile bumps on F and J, and press Space with either thumb.",
  },
  {
    id: "home-dk",
    row: "home",
    order: 2,
    title: "D & K",
    subtitle: "Middle fingers",
    focusKeys: ["d", "k"],
    practiceKeys: ["d", "k"],
    isRowReview: false,
    tip: "Keep your index fingers lightly anchored on F and J while striking D and K with your middle fingers.",
  },
  {
    id: "home-sl",
    row: "home",
    order: 3,
    title: "S & L",
    subtitle: "Ring fingers",
    focusKeys: ["s", "l"],
    practiceKeys: ["s", "l"],
    isRowReview: false,
    tip: "Use your ring fingers for S and L without lifting your wrists off their relaxed hover position.",
  },
  {
    id: "home-gh",
    row: "home",
    order: 4,
    title: "G & H",
    subtitle: "Index inner reach",
    focusKeys: ["g", "h"],
    practiceKeys: ["g", "h"],
    isRowReview: false,
    tip: "Reach inward with your left index for G and right index for H, then return immediately to F and J.",
  },
  {
    id: "home-a",
    row: "home",
    order: 5,
    title: "A",
    subtitle: "Left pinky (with J rhythm anchor)",
    focusKeys: ["a"],
    anchorKey: "j",
    practiceKeys: ["a", "j"],
    isRowReview: false,
    tip: "Tap A cleanly with your left pinky, alternating with J on your right index to maintain hand balance.",
  },
  {
    id: "home-review",
    row: "home",
    order: 6,
    title: "Home Row Review",
    subtitle: "All 9 home row letters",
    focusKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    practiceKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    isRowReview: true,
    tip: "Combine every home row letter in steady rhythm. Prioritize smooth accuracy over raw speed.",
  },

  // --- TOP ROW ---
  {
    id: "top-ru",
    row: "top",
    order: 7,
    title: "R & U",
    subtitle: "Index reach up",
    focusKeys: ["r", "u"],
    practiceKeys: ["r", "u"],
    isRowReview: false,
    tip: "Reach up from F to R with your left index and from J to U with your right index.",
  },
  {
    id: "top-ei",
    row: "top",
    order: 8,
    title: "E & I",
    subtitle: "Middle reach up",
    focusKeys: ["e", "i"],
    practiceKeys: ["e", "i"],
    isRowReview: false,
    tip: "Extend your middle fingers up from D to E and from K to I, keeping your other fingers relaxed.",
  },
  {
    id: "top-wo",
    row: "top",
    order: 9,
    title: "W & O",
    subtitle: "Ring reach up",
    focusKeys: ["w", "o"],
    practiceKeys: ["w", "o"],
    isRowReview: false,
    tip: "Reach up from S to W and from L to O with your ring fingers.",
  },
  {
    id: "top-qp",
    row: "top",
    order: 10,
    title: "Q & P",
    subtitle: "Pinky reach up",
    focusKeys: ["q", "p"],
    practiceKeys: ["q", "p"],
    isRowReview: false,
    tip: "Use your left pinky for Q and right pinky for P — small, controlled reaches without twisting your hands.",
  },
  {
    id: "top-ty",
    row: "top",
    order: 11,
    title: "T & Y",
    subtitle: "Index diagonal reach",
    focusKeys: ["t", "y"],
    practiceKeys: ["t", "y"],
    isRowReview: false,
    tip: "Reach up and inward with your left index for T and right index for Y, snapping back to F and J.",
  },
  {
    id: "top-review",
    row: "top",
    order: 12,
    title: "Top Row Review",
    subtitle: "All 10 top row letters",
    focusKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    practiceKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    isRowReview: true,
    tip: "Bring all ten top row letters together while returning fingers toward the home row between strokes.",
  },

  // --- BOTTOM ROW ---
  {
    id: "bottom-vm",
    row: "bottom",
    order: 13,
    title: "V & M",
    subtitle: "Index reach down",
    focusKeys: ["v", "m"],
    practiceKeys: ["v", "m"],
    isRowReview: false,
    tip: "Curl your left index down from F to V and right index down from J to M.",
  },
  {
    id: "bottom-bn",
    row: "bottom",
    order: 14,
    title: "B & N",
    subtitle: "Index inner reach down",
    focusKeys: ["b", "n"],
    practiceKeys: ["b", "n"],
    isRowReview: false,
    tip: "Reach down and inward with your left index for B and right index for N.",
  },
  {
    id: "bottom-cx",
    row: "bottom",
    order: 15,
    title: "C & X",
    subtitle: "Left middle & ring down",
    focusKeys: ["c", "x"],
    practiceKeys: ["c", "x"],
    isRowReview: false,
    tip: "Use your left middle finger for C and left ring finger for X, keeping your index finger anchored near F.",
  },
  {
    id: "bottom-z",
    row: "bottom",
    order: 16,
    title: "Z",
    subtitle: "Left pinky down (with M rhythm anchor)",
    focusKeys: ["z"],
    anchorKey: "m",
    practiceKeys: ["z", "m"],
    isRowReview: false,
    tip: "Reach down to Z with your left pinky, alternating with M on your right index for steady pacing.",
  },
  {
    id: "bottom-review",
    row: "bottom",
    order: 17,
    title: "Bottom Row Review",
    subtitle: "All 7 bottom row letters",
    focusKeys: ["z", "x", "c", "v", "b", "n", "m"],
    practiceKeys: ["z", "x", "c", "v", "b", "n", "m"],
    isRowReview: true,
    tip: "Practice all seven bottom row letters together. Watch your accuracy on the left-hand reaches Z, X, and C.",
  },
];

export const COURSE_SECTIONS: CourseSection[] = [
  {
    id: "home",
    title: "Home Row",
    description: "Build your foundation on the resting row, starting with F & J.",
    rowKeys: ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    lessons: COURSE_LESSONS.filter((l) => l.row === "home"),
  },
  {
    id: "top",
    title: "Top Row",
    description: "Extend upward from your home anchors across all ten top-row letters.",
    rowKeys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    lessons: COURSE_LESSONS.filter((l) => l.row === "top"),
  },
  {
    id: "bottom",
    title: "Bottom Row",
    description: "Master downward reaches across all seven bottom-row letters.",
    rowKeys: ["z", "x", "c", "v", "b", "n", "m"],
    lessons: COURSE_LESSONS.filter((l) => l.row === "bottom"),
  },
];

export const COURSES: CourseDefinition[] = [
  {
    id: "touch-typing-fundamentals",
    title: "Touch-Typing Fundamentals",
    sections: COURSE_SECTIONS,
  },
];

export function getLessonById(id: string): CourseLesson | undefined {
  return COURSE_LESSONS.find((lesson) => lesson.id === id);
}

export function getNextLesson(currentId: string): CourseLesson | undefined {
  const idx = COURSE_LESSONS.findIndex((lesson) => lesson.id === currentId);
  if (idx === -1 || idx + 1 >= COURSE_LESSONS.length) return undefined;
  return COURSE_LESSONS[idx + 1];
}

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

/**
 * Generates structured drill text for a course lesson.
 * - Pair lessons (~72 chars): progressive warm-up (triples -> alternations -> varied 4-char patterns)
 * - Single-key + anchor lessons (~72 chars): weighted ~65% focus key with opposite-hand rhythm anchor
 * - Row review lessons (~110 chars): guarantees every key in the row appears multiple times
 */
export function generateLessonText(lesson: CourseLesson, variation = 0): string {
  const rand = mulberry32(hashString(`${lesson.id}:${variation}`));

  if (!lesson.isRowReview && lesson.focusKeys.length === 2) {
    const [a, b] = lesson.focusKeys;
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
    const targetGroups = 16;
    while (groups.length < targetGroups) {
      const candidate = patternPool[Math.floor(rand() * patternPool.length)];
      if (groups[groups.length - 1] !== candidate) {
        groups.push(candidate);
      }
    }
    return groups.join(" ");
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
      // Bias slightly toward under-represented keys in this drill so every key gets plenty of reps
      const minCount = Math.min(...keys.map((k) => counts[k]));
      const underUsed = keys.filter((k) => counts[k] <= minCount + 1);
      const pool = rand() < 0.7 ? underUsed : keys;

      let chosen = pool[Math.floor(rand() * pool.length)];
      // Avoid triple identical letters in review drills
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
