export type FingerZone =
  | "left-pinky"
  | "left-ring"
  | "left-middle"
  | "left-index"
  | "right-index"
  | "right-middle"
  | "right-ring"
  | "right-pinky"
  | "thumbs";

export type KeyboardRowId =
  | "number"
  | "top"
  | "home"
  | "bottom"
  | "space"
  | "modifier";

export type ShiftSide = "ShiftLeft" | "ShiftRight";

export interface KeyDefinition {
  key: string;
  label: string;
  /** Shifted character produced by this key (for non-letter dual-legend keys) */
  shiftKey?: string;
  /** Top-corner legend shown for shifted output */
  shiftLabel?: string;
  row: KeyboardRowId;
  finger: FingerZone;
  /** Whether this key is part of the 26-letter + spacebar Dynamic Practice heatmap */
  inCurriculum: boolean;
  /** Tactile home bump on F and J */
  hasHomeBump?: boolean;
}

export interface CharKeyInfo {
  char: string;
  baseKey: KeyDefinition;
  requiresShift: boolean;
  requiredShift: ShiftSide | null;
}

export const FINGER_LABELS: Record<FingerZone, string> = {
  "left-pinky": "Left Pinky",
  "left-ring": "Left Ring",
  "left-middle": "Left Middle",
  "left-index": "Left Index",
  "right-index": "Right Index",
  "right-middle": "Right Middle",
  "right-ring": "Right Ring",
  "right-pinky": "Right Pinky",
  thumbs: "Thumbs",
};

export interface FingerStyle {
  idleBg: string;
  idleBorder: string;
  idleText: string;
  activeBg: string;
  activeBorder: string;
  activeText: string;
  legendDot: string;
}

export const FINGER_STYLES: Record<FingerZone, FingerStyle> = {
  "left-pinky": {
    idleBg: "bg-rose-50 dark:bg-rose-950/40",
    idleBorder: "border-rose-200 dark:border-rose-800/60",
    idleText: "text-rose-900 dark:text-rose-200",
    activeBg: "bg-rose-500 dark:bg-rose-500",
    activeBorder: "border-rose-600 dark:border-rose-400",
    activeText: "text-white",
    legendDot: "bg-rose-400",
  },
  "left-ring": {
    idleBg: "bg-amber-50 dark:bg-amber-950/40",
    idleBorder: "border-amber-200 dark:border-amber-800/60",
    idleText: "text-amber-900 dark:text-amber-200",
    activeBg: "bg-amber-500 dark:bg-amber-500",
    activeBorder: "border-amber-600 dark:border-amber-400",
    activeText: "text-white",
    legendDot: "bg-amber-400",
  },
  "left-middle": {
    idleBg: "bg-emerald-50 dark:bg-emerald-950/40",
    idleBorder: "border-emerald-200 dark:border-emerald-800/60",
    idleText: "text-emerald-900 dark:text-emerald-200",
    activeBg: "bg-emerald-500 dark:bg-emerald-500",
    activeBorder: "border-emerald-600 dark:border-emerald-400",
    activeText: "text-white",
    legendDot: "bg-emerald-400",
  },
  "left-index": {
    idleBg: "bg-sky-50 dark:bg-sky-950/40",
    idleBorder: "border-sky-200 dark:border-sky-800/60",
    idleText: "text-sky-900 dark:text-sky-200",
    activeBg: "bg-sky-500 dark:bg-sky-500",
    activeBorder: "border-sky-600 dark:border-sky-400",
    activeText: "text-white",
    legendDot: "bg-sky-400",
  },
  "right-index": {
    idleBg: "bg-violet-50 dark:bg-violet-950/40",
    idleBorder: "border-violet-200 dark:border-violet-800/60",
    idleText: "text-violet-900 dark:text-violet-200",
    activeBg: "bg-violet-500 dark:bg-violet-500",
    activeBorder: "border-violet-600 dark:border-violet-400",
    activeText: "text-white",
    legendDot: "bg-violet-400",
  },
  "right-middle": {
    idleBg: "bg-emerald-50 dark:bg-emerald-950/40",
    idleBorder: "border-emerald-200 dark:border-emerald-800/60",
    idleText: "text-emerald-900 dark:text-emerald-200",
    activeBg: "bg-emerald-500 dark:bg-emerald-500",
    activeBorder: "border-emerald-600 dark:border-emerald-400",
    activeText: "text-white",
    legendDot: "bg-emerald-400",
  },
  "right-ring": {
    idleBg: "bg-amber-50 dark:bg-amber-950/40",
    idleBorder: "border-amber-200 dark:border-amber-800/60",
    idleText: "text-amber-900 dark:text-amber-200",
    activeBg: "bg-amber-500 dark:bg-amber-500",
    activeBorder: "border-amber-600 dark:border-amber-400",
    activeText: "text-white",
    legendDot: "bg-amber-400",
  },
  "right-pinky": {
    idleBg: "bg-rose-50 dark:bg-rose-950/40",
    idleBorder: "border-rose-200 dark:border-rose-800/60",
    idleText: "text-rose-900 dark:text-rose-200",
    activeBg: "bg-rose-500 dark:bg-rose-500",
    activeBorder: "border-rose-600 dark:border-rose-400",
    activeText: "text-white",
    legendDot: "bg-rose-400",
  },
  thumbs: {
    idleBg: "bg-zinc-100 dark:bg-zinc-800/70",
    idleBorder: "border-zinc-200 dark:border-zinc-700",
    idleText: "text-zinc-700 dark:text-zinc-300",
    activeBg: "bg-zinc-900 dark:bg-zinc-100",
    activeBorder: "border-zinc-900 dark:border-zinc-100",
    activeText: "text-white dark:text-zinc-900",
    legendDot: "bg-zinc-400",
  },
};

export const NUMBER_ROW: KeyDefinition[] = [
  { key: "1", label: "1", shiftKey: "!", shiftLabel: "!", row: "number", finger: "left-pinky", inCurriculum: false },
  { key: "2", label: "2", shiftKey: "@", shiftLabel: "@", row: "number", finger: "left-ring", inCurriculum: false },
  { key: "3", label: "3", shiftKey: "#", shiftLabel: "#", row: "number", finger: "left-middle", inCurriculum: false },
  { key: "4", label: "4", shiftKey: "$", shiftLabel: "$", row: "number", finger: "left-index", inCurriculum: false },
  { key: "5", label: "5", shiftKey: "%", shiftLabel: "%", row: "number", finger: "left-index", inCurriculum: false },
  { key: "6", label: "6", shiftKey: "^", shiftLabel: "^", row: "number", finger: "right-index", inCurriculum: false },
  { key: "7", label: "7", shiftKey: "&", shiftLabel: "&", row: "number", finger: "right-index", inCurriculum: false },
  { key: "8", label: "8", shiftKey: "*", shiftLabel: "*", row: "number", finger: "right-middle", inCurriculum: false },
  { key: "9", label: "9", shiftKey: "(", shiftLabel: "(", row: "number", finger: "right-ring", inCurriculum: false },
  { key: "0", label: "0", shiftKey: ")", shiftLabel: ")", row: "number", finger: "right-pinky", inCurriculum: false },
];

export const KEYBOARD_ROWS: KeyDefinition[][] = [
  [
    { key: "q", label: "Q", row: "top", finger: "left-pinky", inCurriculum: true },
    { key: "w", label: "W", row: "top", finger: "left-ring", inCurriculum: true },
    { key: "e", label: "E", row: "top", finger: "left-middle", inCurriculum: true },
    { key: "r", label: "R", row: "top", finger: "left-index", inCurriculum: true },
    { key: "t", label: "T", row: "top", finger: "left-index", inCurriculum: true },
    { key: "y", label: "Y", row: "top", finger: "right-index", inCurriculum: true },
    { key: "u", label: "U", row: "top", finger: "right-index", inCurriculum: true },
    { key: "i", label: "I", row: "top", finger: "right-middle", inCurriculum: true },
    { key: "o", label: "O", row: "top", finger: "right-ring", inCurriculum: true },
    { key: "p", label: "P", row: "top", finger: "right-pinky", inCurriculum: true },
  ],
  [
    { key: "a", label: "A", row: "home", finger: "left-pinky", inCurriculum: true },
    { key: "s", label: "S", row: "home", finger: "left-ring", inCurriculum: true },
    { key: "d", label: "D", row: "home", finger: "left-middle", inCurriculum: true },
    { key: "f", label: "F", row: "home", finger: "left-index", inCurriculum: true, hasHomeBump: true },
    { key: "g", label: "G", row: "home", finger: "left-index", inCurriculum: true },
    { key: "h", label: "H", row: "home", finger: "right-index", inCurriculum: true },
    { key: "j", label: "J", row: "home", finger: "right-index", inCurriculum: true, hasHomeBump: true },
    { key: "k", label: "K", row: "home", finger: "right-middle", inCurriculum: true },
    { key: "l", label: "L", row: "home", finger: "right-ring", inCurriculum: true },
    { key: ";", label: ";", shiftKey: ":", shiftLabel: ":", row: "home", finger: "right-pinky", inCurriculum: false },
  ],
  [
    { key: "z", label: "Z", row: "bottom", finger: "left-pinky", inCurriculum: true },
    { key: "x", label: "X", row: "bottom", finger: "left-ring", inCurriculum: true },
    { key: "c", label: "C", row: "bottom", finger: "left-middle", inCurriculum: true },
    { key: "v", label: "V", row: "bottom", finger: "left-index", inCurriculum: true },
    { key: "b", label: "B", row: "bottom", finger: "left-index", inCurriculum: true },
    { key: "n", label: "N", row: "bottom", finger: "right-index", inCurriculum: true },
    { key: "m", label: "M", row: "bottom", finger: "right-index", inCurriculum: true },
    { key: ",", label: ",", shiftKey: "<", shiftLabel: "<", row: "bottom", finger: "right-middle", inCurriculum: false },
    { key: ".", label: ".", shiftKey: ">", shiftLabel: ">", row: "bottom", finger: "right-ring", inCurriculum: false },
    { key: "/", label: "/", shiftKey: "?", shiftLabel: "?", row: "bottom", finger: "right-pinky", inCurriculum: false },
  ],
];

export const QUOTE_KEY: KeyDefinition = {
  key: "'",
  label: "'",
  shiftKey: '"',
  shiftLabel: '"',
  row: "home",
  finger: "right-pinky",
  inCurriculum: false,
};

export const LEFT_SHIFT_KEY: KeyDefinition = {
  key: "ShiftLeft",
  label: "Shift",
  row: "modifier",
  finger: "left-pinky",
  inCurriculum: false,
};

export const RIGHT_SHIFT_KEY: KeyDefinition = {
  key: "ShiftRight",
  label: "Shift",
  row: "modifier",
  finger: "right-pinky",
  inCurriculum: false,
};

export const SPACE_KEY: KeyDefinition = {
  key: " ",
  label: "Space",
  row: "space",
  finger: "thumbs",
  inCurriculum: true,
};

export const ALL_LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

const ALL_PHYSICAL_KEYS: KeyDefinition[] = [
  ...NUMBER_ROW,
  ...KEYBOARD_ROWS.flat(),
  QUOTE_KEY,
  SPACE_KEY,
];

export const KEY_MAP: Record<string, KeyDefinition> = (() => {
  const map: Record<string, KeyDefinition> = {};
  for (const def of ALL_PHYSICAL_KEYS) {
    map[def.key] = def;
  }
  return map;
})();

export const SHIFTED_CHAR_MAP: Record<string, KeyDefinition> = (() => {
  const map: Record<string, KeyDefinition> = {};
  for (const def of ALL_PHYSICAL_KEYS) {
    if (def.shiftKey) {
      map[def.shiftKey] = def;
    }
  }
  return map;
})();

export function getKeyDefinition(char: string): KeyDefinition | undefined {
  if (char === "ShiftLeft") return LEFT_SHIFT_KEY;
  if (char === "ShiftRight") return RIGHT_SHIFT_KEY;
  return KEY_MAP[char] ?? SHIFTED_CHAR_MAP[char] ?? KEY_MAP[char.toLowerCase()];
}

export function isLeftHandKey(char: string): boolean {
  const def = getKeyDefinition(char);
  return def ? def.finger.startsWith("left-") : false;
}

export function getShiftLabel(side: ShiftSide): string {
  return side === "ShiftLeft" ? "Left Shift" : "Right Shift";
}

export function getShiftFinger(side: ShiftSide): FingerZone {
  return side === "ShiftLeft" ? "left-pinky" : "right-pinky";
}

export function getCharKeyInfo(char: string): CharKeyInfo | undefined {
  if (char.length !== 1) return undefined;

  // Uppercase letter A-Z requires opposite Shift
  if (char >= "A" && char <= "Z") {
    const baseKey = KEY_MAP[char.toLowerCase()];
    if (!baseKey) return undefined;
    const requiredShift: ShiftSide = baseKey.finger.startsWith("left-")
      ? "ShiftRight"
      : "ShiftLeft";
    return {
      char,
      baseKey,
      requiresShift: true,
      requiredShift,
    };
  }

  // Shifted punctuation or number-row symbol
  const shiftedDef = SHIFTED_CHAR_MAP[char];
  if (shiftedDef) {
    const requiredShift: ShiftSide = shiftedDef.finger.startsWith("left-")
      ? "ShiftRight"
      : "ShiftLeft";
    return {
      char,
      baseKey: shiftedDef,
      requiresShift: true,
      requiredShift,
    };
  }

  // Unshifted key
  const baseKey = KEY_MAP[char];
  if (!baseKey) return undefined;
  return {
    char,
    baseKey,
    requiresShift: false,
    requiredShift: null,
  };
}

export interface KeystrokeInput {
  expected: string;
  pressedKey: string;
  shiftLeftHeld: boolean;
  shiftRightHeld: boolean;
  capsLockOn: boolean;
  enforceOppositeShift: boolean;
}

export type KeystrokeResult =
  | { status: "correct" }
  | {
      status: "wrong_shift";
      requiredShift: ShiftSide;
      wrongShiftUsed: ShiftSide;
      message: string;
    }
  | {
      status: "caps_lock";
      requiredShift: ShiftSide | null;
      message: string;
    }
  | {
      status: "wrong_key";
      pressedKey: string;
      message: string;
    };

export function evaluateKeystroke(input: KeystrokeInput): KeystrokeResult {
  const {
    expected,
    pressedKey,
    shiftLeftHeld,
    shiftRightHeld,
    capsLockOn,
    enforceOppositeShift,
  } = input;

  const info = getCharKeyInfo(expected);

  if (pressedKey === expected) {
    if (info?.requiresShift && info.requiredShift && enforceOppositeShift) {
      const requiredShift = info.requiredShift;
      const oppositeShift: ShiftSide =
        requiredShift === "ShiftLeft" ? "ShiftRight" : "ShiftLeft";
      const hasRequired =
        requiredShift === "ShiftLeft" ? shiftLeftHeld : shiftRightHeld;
      const hasWrong =
        oppositeShift === "ShiftLeft" ? shiftLeftHeld : shiftRightHeld;

      if (!shiftLeftHeld && !shiftRightHeld && capsLockOn) {
        return {
          status: "caps_lock",
          requiredShift,
          message: `Turn off Caps Lock — hold ${getShiftLabel(requiredShift)} for ${expected}`,
        };
      }

      if (hasWrong) {
        return {
          status: "wrong_shift",
          requiredShift,
          wrongShiftUsed: oppositeShift,
          message: `Use ${getShiftLabel(requiredShift)} for ${expected}`,
        };
      }

      // If hasRequired is true, or if neither side was observed (e.g. Shift held prior to focus without CapsLock), accept cleanly
      if (hasRequired || !capsLockOn) {
        return { status: "correct" };
      }
    }

    return { status: "correct" };
  }

  // Detect Caps Lock mismatch (e.g., expected 'a' but typed 'A', or expected 'A' while holding Shift with Caps Lock on -> 'a')
  if (
    capsLockOn &&
    expected.length === 1 &&
    pressedKey.length === 1 &&
    expected.toLowerCase() === pressedKey.toLowerCase() &&
    expected !== pressedKey
  ) {
    if (info?.requiresShift && info.requiredShift) {
      return {
        status: "caps_lock",
        requiredShift: info.requiredShift,
        message: `Turn off Caps Lock — hold ${getShiftLabel(info.requiredShift)} for ${expected}`,
      };
    }
    return {
      status: "caps_lock",
      requiredShift: null,
      message: "Caps Lock is on — turn it off to type lowercase letters",
    };
  }

  const displayExpected = expected === " " ? "Space" : expected;
  return {
    status: "wrong_key",
    pressedKey,
    message:
      info?.requiresShift && info.requiredShift
        ? `Hold ${getShiftLabel(info.requiredShift)} and press ${info.baseKey.label}`
        : `Press ${displayExpected} to continue`,
  };
}

export function calculateWpm(correctChars: number, elapsedMs: number): number {
  if (correctChars <= 0 || elapsedMs < 250) return 0;
  const minutes = elapsedMs / 60000;
  return Math.round(correctChars / 5 / minutes);
}

export function calculateAccuracy(correctChars: number, totalErrors: number): number {
  const totalPresses = correctChars + totalErrors;
  if (totalPresses <= 0) return 100;
  return Math.round((correctChars / totalPresses) * 100);
}

/** Clamp inter-key latency so pauses/distractions don't distort per-key speed stats */
export function clampLatencyMs(rawMs: number): number {
  return Math.max(40, Math.min(2500, Math.round(rawMs)));
}
