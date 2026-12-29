import { cn } from "@/lib/utils";
import {
  FINGER_LABELS,
  FINGER_STYLES,
  getKeyDefinition,
  KEYBOARD_ROWS,
  SPACE_KEY,
  type FingerZone,
  type KeyDefinition,
} from "@/lib/typing-engine";

interface KeyboardVisualProps {
  /** The next expected character to press (e.g. "f", "j", " ") */
  activeKey: string | null;
  /** The wrong key most recently pressed (flashes red briefly) */
  wrongKey?: string | null;
  /** Monotonic counter to re-trigger shake animation on repeated mistakes */
  wrongKeyNonce?: number;
  /** Keys emphasized for the current lesson/drill */
  focusKeys?: string[];
  /** Whether to show finger-zone color tinting on idle keys */
  showFingerColors?: boolean;
}

const LEGEND_ITEMS: Array<{ label: string; dotClass: string }> = [
  { label: "Pinky", dotClass: FINGER_STYLES["left-pinky"].legendDot },
  { label: "Ring", dotClass: FINGER_STYLES["left-ring"].legendDot },
  { label: "Middle", dotClass: FINGER_STYLES["left-middle"].legendDot },
  { label: "L. Index", dotClass: FINGER_STYLES["left-index"].legendDot },
  { label: "R. Index", dotClass: FINGER_STYLES["right-index"].legendDot },
  { label: "Thumbs", dotClass: FINGER_STYLES["thumbs"].legendDot },
];

const ROW_OFFSETS = ["pl-0", "pl-3 sm:pl-5", "pl-7 sm:pl-11"];

export function KeyboardVisual({
  activeKey,
  wrongKey,
  wrongKeyNonce = 0,
  focusKeys = [],
  showFingerColors = true,
}: KeyboardVisualProps) {
  const normalizedActive = activeKey ? activeKey.toLowerCase() : null;
  const normalizedWrong = wrongKey ? wrongKey.toLowerCase() : null;
  const focusSet = new Set(focusKeys.map((k) => k.toLowerCase()));
  const activeDef = normalizedActive ? getKeyDefinition(normalizedActive) : undefined;

  const renderKeyCap = (def: KeyDefinition, extraClass?: string) => {
    const isActive = normalizedActive === def.key;
    const isWrong = normalizedWrong === def.key && !isActive;
    const isFocus = focusSet.has(def.key);
    const style = FINGER_STYLES[def.finger];

    return (
      <div
        key={`${def.key}-${isWrong ? wrongKeyNonce : 0}`}
        data-key={def.key}
        data-active={isActive ? "true" : undefined}
        data-wrong={isWrong ? "true" : undefined}
        className={cn(
          "relative flex select-none items-center justify-center rounded-lg border font-mono text-sm sm:text-base font-semibold transition-all duration-100",
          "h-9 sm:h-11 shadow-[0_2px_0_0_rgba(0,0,0,0.06)] dark:shadow-[0_2px_0_0_rgba(0,0,0,0.35)]",
          !def.inCurriculum && "opacity-35",
          // Idle color vs active vs wrong
          isWrong
            ? "bg-destructive text-white border-destructive ring-2 ring-destructive/40 animate-key-shake z-10"
            : isActive
              ? cn(
                  style.activeBg,
                  style.activeBorder,
                  style.activeText,
                  "scale-105 ring-2 ring-offset-1 ring-offset-background ring-foreground/25 z-10 shadow-md"
                )
              : showFingerColors && def.inCurriculum
                ? cn(style.idleBg, style.idleBorder, style.idleText)
                : "bg-card border-border text-foreground",
          isFocus && !isActive && !isWrong && "border-b-2 border-b-foreground/40",
          extraClass
        )}
      >
        <span>{def.label}</span>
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

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-3">
      {/* Next-key finger coaching banner */}
      <div className="flex flex-wrap items-center justify-between gap-2 w-full px-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-2 min-h-6">
          {activeDef ? (
            <>
              <span
                className={cn(
                  "inline-block size-2.5 rounded-full",
                  FINGER_STYLES[activeDef.finger as FingerZone].legendDot
                )}
              />
              <span>
                Press{" "}
                <strong className="font-mono text-foreground px-1.5 py-0.5 rounded bg-muted">
                  {activeDef.key === " " ? "Space" : activeDef.label}
                </strong>{" "}
                with{" "}
                <strong className="text-foreground">
                  {FINGER_LABELS[activeDef.finger]}
                </strong>
              </span>
            </>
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
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn("grid grid-cols-10 gap-1.5 sm:gap-2", ROW_OFFSETS[rowIndex])}
          >
            {row.map((keyDef) => renderKeyCap(keyDef))}
          </div>
        ))}

        {/* Spacebar row */}
        <div className="flex justify-center pt-0.5">
          {renderKeyCap(SPACE_KEY, "w-56 sm:w-72 text-xs uppercase tracking-widest")}
        </div>
      </div>
    </div>
  );
}
