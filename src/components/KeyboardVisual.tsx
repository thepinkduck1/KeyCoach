import { cn } from "@/lib/utils";
import {
  FINGER_LABELS,
  FINGER_STYLES,
  getCharKeyInfo,
  getKeyDefinition,
  getShiftFinger,
  getShiftLabel,
  KEYBOARD_ROWS,
  LEFT_SHIFT_KEY,
  NUMBER_ROW,
  QUOTE_KEY,
  RIGHT_SHIFT_KEY,
  SPACE_KEY,
  type FingerZone,
  type KeyDefinition,
} from "@/lib/typing-engine";

interface KeyboardVisualProps {
  /** The next expected character to press (case-sensitive, e.g. "f", "A", "?", "4", "$", " ") */
  activeKey: string | null;
  /** The wrong key most recently pressed (character or "ShiftLeft" / "ShiftRight") */
  wrongKey?: string | null;
  /** Monotonic counter to re-trigger shake animation on repeated mistakes */
  wrongKeyNonce?: number;
  /** Keys emphasized for the current lesson/drill */
  focusKeys?: string[];
  /** Whether to show finger-zone color tinting on idle keys */
  showFingerColors?: boolean;
  /** Show top number row (1-0) */
  showNumberRow?: boolean;
  /** Show Left & Right Shift keys and shifted legends */
  showShiftKeys?: boolean;
  /** Activate punctuation keys (, . / ;) at full opacity */
  showPunctuationKeys?: boolean;
  /** Show the apostrophe/quote (' / ") key to the right of ; */
  showQuoteKey?: boolean;
  /** Currently held Shift keys for live confirmation highlight */
  heldShifts?: { left: boolean; right: boolean };
}

const LEGEND_ITEMS: Array<{ label: string; dotClass: string }> = [
  { label: "Pinky", dotClass: FINGER_STYLES["left-pinky"].legendDot },
  { label: "Ring", dotClass: FINGER_STYLES["left-ring"].legendDot },
  { label: "Middle", dotClass: FINGER_STYLES["left-middle"].legendDot },
  { label: "L. Index", dotClass: FINGER_STYLES["left-index"].legendDot },
  { label: "R. Index", dotClass: FINGER_STYLES["right-index"].legendDot },
  { label: "Thumbs", dotClass: FINGER_STYLES["thumbs"].legendDot },
];

const COMPACT_ROW_OFFSETS = ["pl-0", "pl-3 sm:pl-5", "pl-7 sm:pl-11"];
const PUNCTUATION_BASE_KEYS = new Set([";", ",", ".", "/", "'"]);

export function KeyboardVisual({
  activeKey,
  wrongKey,
  wrongKeyNonce = 0,
  focusKeys = [],
  showFingerColors = true,
  showNumberRow = false,
  showShiftKeys = false,
  showPunctuationKeys = false,
  showQuoteKey = false,
  heldShifts,
}: KeyboardVisualProps) {
  const activeInfo = activeKey ? getCharKeyInfo(activeKey) : undefined;
  const activeBaseKey = activeInfo?.baseKey.key ?? null;
  const requiredShift = activeInfo?.requiredShift ?? null;

  const isWrongShift = wrongKey === "ShiftLeft" || wrongKey === "ShiftRight";
  const wrongBaseKey =
    wrongKey && !isWrongShift ? getKeyDefinition(wrongKey)?.key ?? null : null;

  const focusBaseSet = new Set<string>();
  for (const fk of focusKeys) {
    const def = getKeyDefinition(fk);
    if (def) focusBaseSet.add(def.key);
  }

  const isExpandedLayout = showNumberRow || showShiftKeys || showQuoteKey;

  const isKeyEnabled = (def: KeyDefinition): boolean => {
    if (def.inCurriculum) return true;
    if (def.row === "number") return showNumberRow;
    if (def.row === "modifier") return showShiftKeys;
    if (PUNCTUATION_BASE_KEYS.has(def.key)) {
      return showPunctuationKeys || (def.key === "'" && showQuoteKey);
    }
    return false;
  };

  const renderKeyCap = (def: KeyDefinition, extraClass?: string) => {
    const isActive = activeBaseKey === def.key;
    const isWrong = wrongBaseKey === def.key && !isActive;
    const isFocus = focusBaseSet.has(def.key);
    const enabled = isKeyEnabled(def);
    const style = FINGER_STYLES[def.finger];

    const showDualLegend =
      Boolean(def.shiftLabel) &&
      (showShiftKeys || (isActive && Boolean(activeInfo?.requiresShift)));
    const emphasizeShifted = Boolean(
      showDualLegend && isActive && activeInfo?.requiresShift
    );
    const emphasizePrimary = Boolean(
      showDualLegend && isActive && !activeInfo?.requiresShift
    );

    return (
      <div
        key={`${def.key}-${isWrong ? wrongKeyNonce : 0}`}
        data-key={def.key}
        data-active={isActive ? "true" : undefined}
        data-wrong={isWrong ? "true" : undefined}
        className={cn(
          "relative flex select-none items-center justify-center rounded-lg border font-mono text-sm sm:text-base font-semibold transition-all duration-100",
          "h-9 sm:h-11 shadow-[0_2px_0_0_rgba(0,0,0,0.06)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.35)]",
          !enabled && !isActive && "opacity-35",
          isWrong
            ? "bg-destructive text-white border-destructive ring-2 ring-destructive/40 animate-key-shake z-10"
            : isActive
              ? cn(
                  style.activeBg,
                  style.activeBorder,
                  style.activeText,
                  "scale-105 ring-2 ring-offset-1 ring-offset-background ring-foreground/25 z-10 shadow-md"
                )
              : showFingerColors && enabled
                ? cn(style.idleBg, style.idleBorder, style.idleText)
                : "bg-card border-border text-foreground",
          isFocus && !isActive && !isWrong && "border-b-2 border-b-foreground/40",
          extraClass
        )}
      >
        {showDualLegend ? (
          <div className="flex flex-col items-center justify-center leading-none gap-0.5">
            <span
              className={cn(
                "transition-all",
                emphasizeShifted
                  ? "text-sm sm:text-base font-bold"
                  : emphasizePrimary
                    ? "text-[9px] sm:text-[10px] opacity-65"
                    : "text-[10px] sm:text-[11px] opacity-75"
              )}
            >
              {def.shiftLabel}
            </span>
            <span
              className={cn(
                "transition-all",
                emphasizeShifted
                  ? "text-[9px] sm:text-[10px] opacity-70"
                  : "text-xs sm:text-sm font-semibold"
              )}
            >
              {def.label}
            </span>
          </div>
        ) : (
          <span>{def.label}</span>
        )}
        {def.hasHomeBump && (
          <span
            aria-hidden="true"
            className={cn(
              "absolute bottom-1.5 h-0.5 w-3 rounded-full",
              isActive || isWrong ? "bg-white/80" : "bg-current opacity-45"
            )}
          />
        )}
      </div>
    );
  };

  const renderShiftCap = (shiftDef: KeyDefinition) => {
    const isRequired = requiredShift === shiftDef.key;
    const isWrong = wrongKey === shiftDef.key;
    const isHeld =
      shiftDef.key === "ShiftLeft"
        ? Boolean(heldShifts?.left)
        : Boolean(heldShifts?.right);
    const style = FINGER_STYLES[shiftDef.finger];

    return (
      <div
        key={`${shiftDef.key}-${isWrong ? wrongKeyNonce : 0}`}
        data-key={shiftDef.key}
        data-active={isRequired ? "true" : undefined}
        data-held={isHeld ? "true" : undefined}
        data-wrong={isWrong ? "true" : undefined}
        className={cn(
          "relative flex select-none items-center justify-center rounded-lg border font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wide transition-all duration-100",
          "h-9 sm:h-11 px-2 shadow-[0_2px_0_0_rgba(0,0,0,0.06)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.35)]",
          isWrong
            ? "bg-destructive text-white border-destructive ring-2 ring-destructive/40 animate-key-shake z-10"
            : isRequired
              ? cn(
                  style.activeBg,
                  style.activeBorder,
                  style.activeText,
                  isHeld
                    ? "scale-105 ring-2 ring-offset-1 ring-offset-background ring-emerald-500 z-10 shadow-md"
                    : "scale-105 ring-2 ring-offset-1 ring-offset-background ring-foreground/25 z-10 shadow-md"
                )
              : isHeld
                ? "bg-muted border-foreground/40 text-foreground"
                : showFingerColors
                  ? cn(style.idleBg, style.idleBorder, style.idleText)
                  : "bg-card border-border text-foreground"
        )}
      >
        <span>{shiftDef.key === "ShiftLeft" ? "L Shift" : "R Shift"}</span>
      </div>
    );
  };

  const homeRowKeys = showQuoteKey
    ? [...KEYBOARD_ROWS[1], QUOTE_KEY]
    : KEYBOARD_ROWS[1];

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-3">
      {/* Next-key finger coaching banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 w-full px-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-2 min-h-6 flex-wrap">
          {activeInfo ? (
            activeInfo.requiresShift && activeInfo.requiredShift ? (
              <>
                <span
                  className={cn(
                    "inline-block size-2.5 rounded-full",
                    FINGER_STYLES[getShiftFinger(activeInfo.requiredShift)].legendDot
                  )}
                />
                <span>
                  Hold{" "}
                  <strong className="font-mono text-foreground px-1.5 py-0.5 rounded bg-muted">
                    {getShiftLabel(activeInfo.requiredShift)}
                  </strong>{" "}
                  ({FINGER_LABELS[getShiftFinger(activeInfo.requiredShift)]}) + press{" "}
                  <strong className="font-mono text-foreground px-1.5 py-0.5 rounded bg-muted">
                    {activeInfo.baseKey.shiftKey
                      ? `${activeInfo.char} on ${activeInfo.baseKey.label}`
                      : activeInfo.char}
                  </strong>{" "}
                  ({FINGER_LABELS[activeInfo.baseKey.finger]})
                </span>
              </>
            ) : (
              <>
                <span
                  className={cn(
                    "inline-block size-2.5 rounded-full",
                    FINGER_STYLES[activeInfo.baseKey.finger as FingerZone].legendDot
                  )}
                />
                <span>
                  Press{" "}
                  <strong className="font-mono text-foreground px-1.5 py-0.5 rounded bg-muted">
                    {activeInfo.baseKey.key === " "
                      ? "Space"
                      : activeInfo.baseKey.label}
                  </strong>{" "}
                  with{" "}
                  <strong className="text-foreground">
                    {FINGER_LABELS[activeInfo.baseKey.finger]}
                  </strong>
                </span>
              </>
            )
          ) : (
            <span>Keyboard guide ready</span>
          )}
        </div>

        {/* Compact finger-zone color legend */}
        {showFingerColors && (
          <div className="hidden sm:flex items-center gap-3">
            {LEGEND_ITEMS.map((item) => (
              <span key={item.label} className="inline-flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full", item.dotClass)} />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Key rows */}
      <div className="w-full rounded-xl border bg-muted/30 p-2.5 sm:p-3.5 flex flex-col gap-1.5">
        {/* Optional Number Row (1-0) */}
        {showNumberRow && (
          <div className="grid grid-cols-10 gap-1.5 sm:gap-2 pr-3 sm:pr-6">
            {NUMBER_ROW.map((keyDef) => renderKeyCap(keyDef))}
          </div>
        )}

        {!isExpandedLayout ? (
          /* Original compact 3-row lowercase keyboard */
          KEYBOARD_ROWS.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={cn(
                "grid grid-cols-10 gap-1.5 sm:gap-2",
                COMPACT_ROW_OFFSETS[rowIndex]
              )}
            >
              {row.map((keyDef) => renderKeyCap(keyDef))}
            </div>
          ))
        ) : (
          /* Expanded adaptive layout with Shift and/or Quote key */
          <>
            {/* Top Row (Q-P) */}
            <div className="flex gap-1.5 sm:gap-2 pl-3 sm:pl-6 pr-3 sm:pr-6">
              {KEYBOARD_ROWS[0].map((keyDef) => renderKeyCap(keyDef, "flex-1"))}
            </div>

            {/* Home Row (A-; or A-') */}
            <div
              className={cn(
                "flex gap-1.5 sm:gap-2 pl-5 sm:pl-9",
                showQuoteKey ? "pr-0 sm:pr-1" : "pr-1 sm:pr-4"
              )}
            >
              {homeRowKeys.map((keyDef) => renderKeyCap(keyDef, "flex-1"))}
            </div>

            {/* Bottom Row (with optional Left & Right Shift) */}
            {showShiftKeys ? (
              <div className="flex gap-1.5 sm:gap-2 items-center">
                <div className="w-16 sm:w-20 shrink-0">
                  {renderShiftCap(LEFT_SHIFT_KEY)}
                </div>
                <div className="flex flex-1 gap-1.5 sm:gap-2">
                  {KEYBOARD_ROWS[2].map((keyDef) => renderKeyCap(keyDef, "flex-1"))}
                </div>
                <div className="w-16 sm:w-20 shrink-0">
                  {renderShiftCap(RIGHT_SHIFT_KEY)}
                </div>
              </div>
            ) : (
              <div className="flex gap-1.5 sm:gap-2 pl-7 sm:pl-12 pr-0 sm:pr-1">
                {KEYBOARD_ROWS[2].map((keyDef) => renderKeyCap(keyDef, "flex-1"))}
              </div>
            )}
          </>
        )}

        {/* Spacebar row */}
        <div className="flex justify-center pt-0.5">
          {renderKeyCap(SPACE_KEY, "w-56 sm:w-72 text-xs uppercase tracking-widest")}
        </div>
      </div>
    </div>
  );
}
