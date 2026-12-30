import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { KeyboardVisual } from "@/components/KeyboardVisual";
import { cn } from "@/lib/utils";
import {
  calculateAccuracy,
  calculateWpm,
  clampLatencyMs,
  evaluateKeystroke,
} from "@/lib/typing-engine";
import type { KeyboardFeatures } from "@/lib/curriculum";
import { msPerCharToWpm } from "@/lib/weakness";
import type { KeystrokeSample } from "@/lib/storage";

export interface SessionCompletionData {
  wpm: number;
  accuracy: number;
  charsTyped: number;
  errors: number;
  durationMs: number;
  samples: KeystrokeSample[];
}

interface TypingStageProps {
  mode: "course" | "dynamic";
  title: string;
  subtitle?: string;
  badgeLabel?: string;
  focusKeys: string[];
  targetBigrams?: string[];
  targetWords?: string[];
  tip?: string;
  text: string;
  showKeyboard: boolean;
  showFingerColors: boolean;
  enforceOppositeShift?: boolean;
  keyboardFeatures?: KeyboardFeatures;
  onComplete: (data: SessionCompletionData) => void;
  onBack: () => void;
  onRestart: (newVariation?: boolean) => void;
  nextActionLabel?: string;
  onNextAction?: () => void;
}

interface WordChunk {
  word: string;
  startIndex: number;
  hasTrailingSpace: boolean;
}

function splitIntoChunks(text: string): WordChunk[] {
  const words = text.split(" ");
  const chunks: WordChunk[] = [];
  let offset = 0;
  words.forEach((word, idx) => {
    const hasTrailingSpace = idx < words.length - 1;
    chunks.push({ word, startIndex: offset, hasTrailingSpace });
    offset += word.length + (hasTrailingSpace ? 1 : 0);
  });
  return chunks;
}

function getBigramHighlightIndices(
  text: string,
  targetBigrams?: string[]
): Set<number> {
  const highlighted = new Set<number>();
  if (!targetBigrams || targetBigrams.length === 0) return highlighted;
  const set = new Set(targetBigrams.map((b) => b.toLowerCase()));
  for (let i = 0; i < text.length - 1; i++) {
    const pair = text.slice(i, i + 2).toLowerCase();
    if (set.has(pair)) {
      highlighted.add(i);
      highlighted.add(i + 1);
    }
  }
  return highlighted;
}

export function TypingStage({
  mode,
  title,
  subtitle,
  badgeLabel,
  focusKeys,
  targetBigrams,
  targetWords,
  tip,
  text,
  showKeyboard,
  showFingerColors,
  enforceOppositeShift = true,
  keyboardFeatures,
  onComplete,
  onBack,
  onRestart,
  nextActionLabel,
  onNextAction,
}: TypingStageProps) {
  const [cursor, setCursor] = useState(0);
  const [totalErrors, setTotalErrors] = useState(0);
  const [hadErrorAtIndex, setHadErrorAtIndex] = useState<Record<number, boolean>>({});
  const [isWrongAtCursor, setIsWrongAtCursor] = useState(false);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);
  const [wrongKeyFlash, setWrongKeyFlash] = useState<string | null>(null);
  const [wrongKeyNonce, setWrongKeyNonce] = useState(0);
  const [heldShifts, setHeldShifts] = useState<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [completedData, setCompletedData] = useState<SessionCompletionData | null>(null);

  const cursorRef = useRef(0);
  const startedAtRef = useRef<number | null>(null);
  const lastCorrectAtRef = useRef<number | null>(null);
  const mistakesOnCurrentRef = useRef(0);
  const totalErrorsRef = useRef(0);
  const samplesRef = useRef<KeystrokeSample[]>([]);
  const completedRef = useRef(false);
  const wrongTimeoutRef = useRef<number | null>(null);
  const shiftLeftHeldRef = useRef(false);
  const shiftRightHeldRef = useRef(false);

  const chunks = useMemo(() => splitIntoChunks(text), [text]);
  const bigramHighlightIndices = useMemo(
    () => getBigramHighlightIndices(text, targetBigrams),
    [text, targetBigrams]
  );

  const resetInternalState = useCallback(() => {
    cursorRef.current = 0;
    startedAtRef.current = null;
    lastCorrectAtRef.current = null;
    mistakesOnCurrentRef.current = 0;
    totalErrorsRef.current = 0;
    samplesRef.current = [];
    completedRef.current = false;

    setCursor(0);
    setTotalErrors(0);
    setHadErrorAtIndex({});
    setIsWrongAtCursor(false);
    setErrorFeedback(null);
    setWrongKeyFlash(null);
    setStartedAt(null);
    setElapsedMs(0);
    setCompletedData(null);
  }, []);

  useEffect(() => {
    resetInternalState();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [text, resetInternalState]);

  useEffect(() => {
    if (!startedAt || completedData) return;
    const interval = window.setInterval(() => {
      setElapsedMs(performance.now() - startedAt);
    }, 250);
    return () => window.clearInterval(interval);
  }, [startedAt, completedData]);

  useEffect(() => {
    return () => {
      if (wrongTimeoutRef.current !== null) {
        window.clearTimeout(wrongTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const syncHeldShifts = () => {
      setHeldShifts({
        left: shiftLeftHeldRef.current,
        right: shiftRightHeldRef.current,
      });
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === "ShiftLeft") {
        shiftLeftHeldRef.current = false;
        syncHeldShifts();
      } else if (e.code === "ShiftRight") {
        shiftRightHeldRef.current = false;
        syncHeldShifts();
      }
    };

    const handleBlur = () => {
      if (shiftLeftHeldRef.current || shiftRightHeldRef.current) {
        shiftLeftHeldRef.current = false;
        shiftRightHeldRef.current = false;
        syncHeldShifts();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "ShiftLeft") {
        if (!shiftLeftHeldRef.current) {
          shiftLeftHeldRef.current = true;
          syncHeldShifts();
        }
        return;
      }
      if (e.code === "ShiftRight") {
        if (!shiftRightHeldRef.current) {
          shiftRightHeldRef.current = true;
          syncHeldShifts();
        }
        return;
      }

      if (completedRef.current) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length !== 1) return;

      if (e.key === " " || e.key === "/" || e.key === "'") {
        e.preventDefault();
      }

      const idx = cursorRef.current;
      if (idx >= text.length) return;

      const expected = text[idx];
      const previousKey = idx > 0 ? text[idx - 1] : null;
      const now = performance.now();

      if (startedAtRef.current === null) {
        startedAtRef.current = now;
        setStartedAt(now);
      }

      const evaluation = evaluateKeystroke({
        expected,
        pressedKey: e.key,
        shiftLeftHeld: shiftLeftHeldRef.current,
        shiftRightHeld: shiftRightHeldRef.current,
        capsLockOn: e.getModifierState("CapsLock"),
        enforceOppositeShift,
      });

      if (evaluation.status === "correct") {
        const latencyMs =
          lastCorrectAtRef.current !== null ? now - lastCorrectAtRef.current : null;
        lastCorrectAtRef.current = now;

        samplesRef.current.push({
          expectedKey: expected,
          previousKey,
          mistakesOnChar: mistakesOnCurrentRef.current,
          latencyMs,
        });

        mistakesOnCurrentRef.current = 0;
        const nextIdx = idx + 1;
        cursorRef.current = nextIdx;
        setCursor(nextIdx);
        setIsWrongAtCursor(false);
        setErrorFeedback(null);
        setWrongKeyFlash(null);

        if (nextIdx >= text.length) {
          completedRef.current = true;
          const finalDurationMs = Math.max(250, now - startedAtRef.current);
          const finalWpm = calculateWpm(text.length, finalDurationMs);
          const finalAccuracy = calculateAccuracy(text.length, totalErrorsRef.current);
          const result: SessionCompletionData = {
            wpm: finalWpm,
            accuracy: finalAccuracy,
            charsTyped: text.length,
            errors: totalErrorsRef.current,
            durationMs: finalDurationMs,
            samples: [...samplesRef.current],
          };
          setElapsedMs(finalDurationMs);
          setCompletedData(result);
          if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
          }
          onComplete(result);
        }
      } else {
        mistakesOnCurrentRef.current += 1;
        totalErrorsRef.current += 1;
        setTotalErrors(totalErrorsRef.current);
        setIsWrongAtCursor(true);
        setErrorFeedback(evaluation.message);
        setHadErrorAtIndex((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
        setWrongKeyFlash(
          evaluation.status === "wrong_shift"
            ? evaluation.wrongShiftUsed
            : evaluation.status === "wrong_key"
              ? evaluation.pressedKey
              : null
        );
        setWrongKeyNonce((n) => n + 1);

        if (wrongTimeoutRef.current !== null) {
          window.clearTimeout(wrongTimeoutRef.current);
        }
        wrongTimeoutRef.current = window.setTimeout(() => {
          setWrongKeyFlash(null);
        }, 420);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [text, onComplete, enforceOppositeShift]);

  const handleNextAction = useCallback(() => {
    if (!onNextAction) return;
    resetInternalState();
    onNextAction();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [onNextAction, resetInternalState]);

  // Default Enter shortcut on completion: proceed to next course lesson or replay dynamic drill
  useEffect(() => {
    if (!completedData || !onNextAction) return;

    const handleCompletionKeyDown = (e: KeyboardEvent) => {
      if (
        e.key !== "Enter" ||
        e.repeat ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey
      ) {
        return;
      }

      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLElement &&
        (activeEl.closest('[role="dialog"]') ||
          activeEl.tagName === "BUTTON" ||
          activeEl.tagName === "A" ||
          activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA")
      ) {
        return;
      }

      e.preventDefault();
      handleNextAction();
    };

    window.addEventListener("keydown", handleCompletionKeyDown);
    return () => window.removeEventListener("keydown", handleCompletionKeyDown);
  }, [completedData, onNextAction, handleNextAction]);

  const progressPct = text.length > 0 ? Math.round((cursor / text.length) * 100) : 0;
  const liveWpm = completedData
    ? completedData.wpm
    : calculateWpm(cursor, elapsedMs);
  const liveAccuracy = completedData
    ? completedData.accuracy
    : calculateAccuracy(cursor, totalErrors);

  const expectedChar = !completedData && cursor < text.length ? text[cursor] : null;

  const sessionKeyBreakdown = useMemo(() => {
    if (!completedData) return [];
    const map = new Map<string, { key: string; attempts: number; errors: number }>();
    for (const s of completedData.samples) {
      if (s.expectedKey === " ") continue;
      const entry = map.get(s.expectedKey) ?? {
        key: s.expectedKey,
        attempts: 0,
        errors: 0,
      };
      entry.attempts += 1;
      entry.errors += s.mistakesOnChar;
      map.set(s.expectedKey, entry);
    }
    return Array.from(map.values()).sort((a, b) => {
      const accA = a.attempts / (a.attempts + a.errors);
      const accB = b.attempts / (b.attempts + b.errors);
      return accA - accB;
    });
  }, [completedData]);

  const sessionBigramBreakdown = useMemo(() => {
    if (!completedData) return [];
    const targetSet = new Set((targetBigrams ?? []).map((b) => b.toLowerCase()));
    const map = new Map<
      string,
      {
        bigram: string;
        attempts: number;
        errors: number;
        totalLatencyMs: number;
        latencyCount: number;
        isTarget: boolean;
      }
    >();

    for (const s of completedData.samples) {
      const prev = s.previousKey?.toLowerCase();
      const curr = s.expectedKey.toLowerCase();
      if (!prev || prev < "a" || prev > "z" || curr < "a" || curr > "z") continue;
      const bigram = `${prev}${curr}`;
      const existing = map.get(bigram) ?? {
        bigram,
        attempts: 0,
        errors: 0,
        totalLatencyMs: 0,
        latencyCount: 0,
        isTarget: targetSet.has(bigram),
      };
      existing.attempts += 1;
      existing.errors += s.mistakesOnChar;
      if (s.latencyMs !== null && s.latencyMs > 0) {
        existing.totalLatencyMs += Math.min(2500, s.latencyMs);
        existing.latencyCount += 1;
      }
      map.set(bigram, existing);
    }

    const entries = Array.from(map.values());
    // Show targeted bigrams + any bigrams with mistakes, or top slowest if baseline
    const relevant = entries.filter((e) => e.isTarget || e.errors > 0);
    const list = relevant.length > 0 ? relevant : entries.slice(0, 10);

    return list
      .sort((a, b) => {
        if (a.isTarget !== b.isTarget) return a.isTarget ? -1 : 1;
        const accA = a.attempts / (a.attempts + a.errors);
        const accB = b.attempts / (b.attempts + b.errors);
        if (accA !== accB) return accA - accB;
        return b.attempts - a.attempts;
      })
      .slice(0, 12);
  }, [completedData, targetBigrams]);

  const sessionWordBreakdown = useMemo(() => {
    if (!completedData || targetWords === undefined) return [];
    const targetSet = new Set(targetWords.map((w) => w.toLowerCase()));
    const map = new Map<
      string,
      {
        word: string;
        attempts: number;
        chars: number;
        errors: number;
        totalLatencyMs: number;
        latencySamples: number;
        isTarget: boolean;
      }
    >();

    let wordChars = "";
    let wordErrors = 0;
    let wordLatencyMs = 0;
    let wordLatencySamples = 0;

    const flush = () => {
      if (wordChars.length >= 2) {
        const existing = map.get(wordChars) ?? {
          word: wordChars,
          attempts: 0,
          chars: 0,
          errors: 0,
          totalLatencyMs: 0,
          latencySamples: 0,
          isTarget: targetSet.has(wordChars),
        };
        existing.attempts += 1;
        existing.chars += wordChars.length;
        existing.errors += wordErrors;
        existing.totalLatencyMs += wordLatencyMs;
        existing.latencySamples += wordLatencySamples;
        map.set(wordChars, existing);
      }
      wordChars = "";
      wordErrors = 0;
      wordLatencyMs = 0;
      wordLatencySamples = 0;
    };

    for (const s of completedData.samples) {
      const ch = s.expectedKey.toLowerCase();
      if (ch === " ") {
        flush();
      } else if (ch >= "a" && ch <= "z") {
        wordChars += ch;
        wordErrors += s.mistakesOnChar;
        if (s.latencyMs !== null && s.latencyMs > 0) {
          wordLatencyMs += clampLatencyMs(s.latencyMs);
          wordLatencySamples += 1;
        }
      }
    }
    flush();

    return Array.from(map.values())
      .sort((a, b) => {
        const accA = a.chars / (a.chars + a.errors);
        const accB = b.chars / (b.chars + b.errors);
        if (accA !== accB) return accA - accB;
        const avgLatA =
          a.latencySamples > 0 ? a.totalLatencyMs / a.latencySamples : 0;
        const avgLatB =
          b.latencySamples > 0 ? b.totalLatencyMs / b.latencySamples : 0;
        if (avgLatB !== avgLatA) return avgLatB - avgLatA;
        if (a.isTarget !== b.isTarget) return a.isTarget ? -1 : 1;
        return b.attempts - a.attempts;
      })
      .slice(0, 16);
  }, [completedData, targetWords]);

  const isBigramSession = targetBigrams !== undefined;
  const isWordSession = targetWords !== undefined;

  const handleRestartSame = () => {
    resetInternalState();
    onRestart(false);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  const handleNewVariation = () => {
    resetInternalState();
    onRestart(true);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-3.5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight">{title}</h2>
              {badgeLabel && (
                <Badge variant={mode === "dynamic" ? "default" : "secondary"}>
                  {mode === "dynamic" && <Sparkles className="size-3" />}
                  {badgeLabel}
                </Badge>
              )}
            </div>
            {subtitle && (
              <p className="text-xs sm:text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRestartSame}>
            <RotateCcw className="size-4" />
            Restart
          </Button>
        </div>
      </div>

      {/* Live Metrics Strip */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="py-3 gap-1">
          <CardContent className="px-4 flex items-baseline justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Speed
            </span>
            <span className="text-xl sm:text-2xl font-semibold tabular-nums">
              {liveWpm}{" "}
              <span className="text-xs font-normal text-muted-foreground">WPM</span>
            </span>
          </CardContent>
        </Card>

        <Card className="py-3 gap-1">
          <CardContent className="px-4 flex items-baseline justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Accuracy
            </span>
            <span
              className={cn(
                "text-xl sm:text-2xl font-semibold tabular-nums",
                liveAccuracy < 90 && "text-amber-600 dark:text-amber-400"
              )}
            >
              {liveAccuracy}%
            </span>
          </CardContent>
        </Card>

        <Card className="py-3 gap-1">
          <CardContent className="px-4 flex items-baseline justify-between">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Progress
            </span>
            <span className="text-xl sm:text-2xl font-semibold tabular-nums">
              {progressPct}%
            </span>
          </CardContent>
        </Card>
      </div>

      <Progress value={progressPct} className="h-1.5" />

      {/* Main Prompt OR Completion Summary */}
      {!completedData ? (
        <Card className="py-4 gap-3">
          <CardContent className="px-5 sm:px-7">
            {(tip ||
              (targetBigrams && targetBigrams.length > 0) ||
              (targetWords && targetWords.length > 0) ||
              !startedAt) && (
              <div className="text-xs sm:text-sm text-muted-foreground mb-3 flex items-center justify-between gap-2 flex-wrap">
                {tip ? (
                  <span>{tip}</span>
                ) : targetWords && targetWords.length > 0 ? (
                  <div className="flex items-center gap-1 flex-wrap">
                    {targetWords.map((w) => (
                      <Badge
                        key={w}
                        variant="secondary"
                        className="font-mono text-[11px] px-1.5"
                      >
                        {w}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-2">
                  {targetBigrams && targetBigrams.length > 0 && (
                    <div className="flex items-center gap-1">
                      {targetBigrams.map((bg) => (
                        <Badge
                          key={bg}
                          variant="secondary"
                          className="font-mono text-[11px] uppercase px-1.5"
                        >
                          {bg[0]}→{bg[1]}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {tip && targetWords && targetWords.length > 0 && (
                    <div className="flex items-center gap-1 flex-wrap">
                      {targetWords.map((w) => (
                        <Badge
                          key={w}
                          variant="secondary"
                          className="font-mono text-[11px] px-1.5"
                        >
                          {w}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {!startedAt && (
                    <Badge variant="outline" className="font-normal">
                      Start typing to begin timer
                    </Badge>
                  )}
                </div>
              </div>
            )}

            <div
              aria-label="Typing exercise prompt"
              className="font-mono text-2xl sm:text-[1.7rem] leading-[1.85] tracking-wide select-none flex flex-wrap gap-y-0.5"
            >
              {chunks.map((chunk) => (
                <span key={chunk.startIndex} className="inline-flex">
                  {chunk.word.split("").map((ch, localIdx) => {
                    const globalIdx = chunk.startIndex + localIdx;
                    const isTyped = globalIdx < cursor;
                    const isCurrent = globalIdx === cursor;
                    const stumbled = hadErrorAtIndex[globalIdx];
                    const isTargetBigramChar = bigramHighlightIndices.has(globalIdx);

                    return (
                      <span
                        key={globalIdx}
                        className={cn(
                          "inline-block px-[1px] rounded transition-colors duration-75",
                          isTyped &&
                            (stumbled
                              ? "text-amber-600 dark:text-amber-400"
                              : "text-emerald-600 dark:text-emerald-400"),
                          !isTyped &&
                            !isCurrent &&
                            (isTargetBigramChar
                              ? "text-foreground/85 bg-primary/8 font-semibold"
                              : "text-muted-foreground/65"),
                          isCurrent &&
                            (isWrongAtCursor
                              ? "bg-destructive/15 text-destructive underline decoration-destructive decoration-2 underline-offset-4 animate-key-shake"
                              : "bg-primary/12 text-foreground underline decoration-primary decoration-2 underline-offset-4")
                        )}
                      >
                        {ch}
                      </span>
                    );
                  })}

                  {chunk.hasTrailingSpace &&
                    (() => {
                      const spaceIdx = chunk.startIndex + chunk.word.length;
                      const isTyped = spaceIdx < cursor;
                      const isCurrent = spaceIdx === cursor;

                      return (
                        <span
                          key={spaceIdx}
                          className={cn(
                            "inline-flex items-center justify-center w-4 sm:w-5 mx-0.5 rounded transition-colors",
                            isCurrent &&
                              (isWrongAtCursor
                                ? "bg-destructive/20 text-destructive animate-key-shake"
                                : "bg-primary/15 text-primary"),
                            isTyped && "text-transparent"
                          )}
                        >
                          {isCurrent ? (
                            <span className="text-base sm:text-lg leading-none">␣</span>
                          ) : (
                            "\u00A0"
                          )}
                        </span>
                      );
                    })()}
                </span>
              ))}
            </div>

            {isWrongAtCursor && expectedChar && (
              <div className="mt-4 text-xs sm:text-sm text-destructive font-medium">
                {errorFeedback ?? (
                  <>
                    Wrong key — press{" "}
                    <span className="font-mono px-1.5 py-0.5 rounded bg-destructive/10">
                      {expectedChar === " " ? "Space" : expectedChar}
                    </span>{" "}
                    to continue.
                  </>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="py-6 gap-5 border-emerald-500/30">
          <CardHeader>
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-5" />
              <CardTitle className="text-xl">Exercise Complete!</CardTitle>
            </div>
            <CardDescription>
              Your per-key, 2-key combination, and word accuracy and speed stats have
              been saved to your Dynamic Weakness Coach profile.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-lg border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Speed</div>
                <div className="text-2xl font-semibold tabular-nums mt-0.5">
                  {completedData.wpm} <span className="text-xs font-normal">WPM</span>
                </div>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Accuracy</div>
                <div className="text-2xl font-semibold tabular-nums mt-0.5">
                  {completedData.accuracy}%
                </div>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Mistakes</div>
                <div className="text-2xl font-semibold tabular-nums mt-0.5">
                  {completedData.errors}
                </div>
              </div>
              <div className="rounded-lg border bg-muted/30 p-3">
                <div className="text-xs text-muted-foreground">Time</div>
                <div className="text-2xl font-semibold tabular-nums mt-0.5">
                  {(completedData.durationMs / 1000).toFixed(1)}s
                </div>
              </div>
            </div>

            {isBigramSession && sessionBigramBreakdown.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2.5">
                    Key Combination Breakdown (This Run)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {sessionBigramBreakdown.map((item) => {
                      const acc = Math.round(
                        (item.attempts / (item.attempts + item.errors)) * 100
                      );
                      const avgMs =
                        item.latencyCount > 0
                          ? Math.round(item.totalLatencyMs / item.latencyCount)
                          : null;
                      return (
                        <div
                          key={item.bigram}
                          className={cn(
                            "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm",
                            item.errors > 0
                              ? "border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/25"
                              : item.isTarget
                                ? "border-primary/35 bg-primary/5"
                                : "bg-card"
                          )}
                        >
                          <span className="font-mono font-semibold uppercase">
                            {item.bigram[0]}→{item.bigram[1]}
                          </span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {acc}%
                            {item.errors > 0 && ` (${item.errors} miss)`}
                            {avgMs !== null && ` · ${avgMs}ms`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {isWordSession && sessionWordBreakdown.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2.5">
                    Word Breakdown (This Run)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {sessionWordBreakdown.map((item) => {
                      const acc = Math.round(
                        (item.chars / (item.chars + item.errors)) * 100
                      );
                      const avgLat =
                        item.latencySamples > 0
                          ? item.totalLatencyMs / item.latencySamples
                          : null;
                      const wpm = msPerCharToWpm(avgLat);
                      return (
                        <div
                          key={item.word}
                          className={cn(
                            "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm",
                            item.errors > 0
                              ? "border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/25"
                              : item.isTarget
                                ? "border-primary/35 bg-primary/5"
                                : "bg-card"
                          )}
                        >
                          <span className="font-mono font-semibold">{item.word}</span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {acc}%
                            {item.errors > 0 && ` (${item.errors} miss)`}
                            {wpm !== null && ` · ${wpm} WPM`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {!isBigramSession && !isWordSession && sessionKeyBreakdown.length > 0 && (
              <>
                <Separator />
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2.5">
                    Key Breakdown (This Run)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {sessionKeyBreakdown.map((item) => {
                      const acc = Math.round(
                        (item.attempts / (item.attempts + item.errors)) * 100
                      );
                      return (
                        <div
                          key={item.key}
                          className={cn(
                            "flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm",
                            item.errors > 0
                              ? "border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/25"
                              : "bg-card"
                          )}
                        >
                          <span className="font-mono font-semibold">
                            {item.key}
                          </span>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {acc}%
                            {item.errors > 0 && ` (${item.errors} miss)`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </CardContent>

          <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" onClick={handleRestartSame}>
                <RotateCcw className="size-4" />
                Repeat Same
              </Button>
              <Button variant="outline" onClick={handleNewVariation}>
                <Shuffle className="size-4" />
                New Variation
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={onBack}>
                Back
              </Button>
              {onNextAction && nextActionLabel && (
                <Button onClick={handleNextAction}>
                  <span>{nextActionLabel}</span>
                  <kbd className="hidden sm:inline-flex items-center rounded bg-primary-foreground/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-primary-foreground/90">
                    Enter ↵
                  </kbd>
                  <ArrowRight className="size-4" />
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      )}

      {/* Interactive On-Screen Keyboard */}
      {showKeyboard && !completedData && (
        <KeyboardVisual
          activeKey={expectedChar}
          wrongKey={wrongKeyFlash}
          wrongKeyNonce={wrongKeyNonce}
          focusKeys={focusKeys}
          showFingerColors={showFingerColors}
          showNumberRow={keyboardFeatures?.showNumberRow}
          showShiftKeys={keyboardFeatures?.showShiftKeys}
          showPunctuationKeys={keyboardFeatures?.showPunctuationKeys}
          showQuoteKey={keyboardFeatures?.showQuoteKey}
          heldShifts={heldShifts}
        />
      )}
    </div>
  );
}
