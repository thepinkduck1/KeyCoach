import { useMemo, useState, type FormEvent } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Flame,
  Keyboard,
  Link2,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Type,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { KEYBOARD_ROWS } from "@/lib/typing-engine";
import {
  getAllKeyReports,
  getRankedWeakBigrams,
  getRankedWeakKeys,
  getRankedWeakWords,
  type BigramStat,
  type BigramWeaknessReport,
  type DynamicExerciseConfig,
  type DynamicPracticeMode,
  type KeyStat,
  type WeaknessStatus,
  type WordFocusCriterion,
  type WordStat,
  type WordWeaknessReport,
} from "@/lib/weakness";
import { countBigramWords } from "@/lib/word-bank";
import type { SessionRecord } from "@/lib/storage";
import { cn } from "@/lib/utils";

interface DynamicPracticeViewProps {
  activeMode: DynamicPracticeMode;
  onModeChange: (mode: DynamicPracticeMode) => void;
  keyStats: Record<string, KeyStat>;
  bigramStats: Record<string, BigramStat>;
  wordStats: Record<string, WordStat>;
  recentSessions: SessionRecord[];
  dynamicSessionsCompleted: number;
  onStartDynamic: (config: DynamicExerciseConfig) => void;
  onGoToCourse: () => void;
}

const FOCUS_COUNTS = [2, 4, 6, 8];
const WORD_FOCUS_OPTIONS: Array<{
  value: WordFocusCriterion;
  label: string;
}> = [
  { value: "combined", label: "Combined" },
  { value: "accuracy", label: "Least Accurate" },
  { value: "speed", label: "Slowest" },
];
const LENGTH_OPTIONS: Array<{
  value: DynamicExerciseConfig["length"];
  label: string;
  wordHint: string;
}> = [
  { value: "short", label: "Short", wordHint: "12 words" },
  { value: "medium", label: "Medium", wordHint: "20 words" },
  { value: "long", label: "Long", wordHint: "30 words" },
];

function getStatusClasses(status: WeaknessStatus, isSelected: boolean): string {
  const ring = isSelected
    ? "ring-2 ring-primary ring-offset-1 ring-offset-background"
    : "";
  switch (status) {
    case "weak":
      return cn(
        "bg-rose-50 border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-700 dark:text-rose-200",
        ring
      );
    case "developing":
      return cn(
        "bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-200",
        ring
      );
    case "strong":
      return cn(
        "bg-emerald-50 border-emerald-300 text-emerald-900 dark:bg-emerald-950/50 dark:border-emerald-700 dark:text-emerald-200",
        ring
      );
    default:
      return cn("bg-muted/40 border-border text-muted-foreground", ring);
  }
}

export function DynamicPracticeView({
  activeMode,
  onModeChange,
  keyStats,
  bigramStats,
  wordStats,
  recentSessions,
  dynamicSessionsCompleted,
  onStartDynamic,
  onGoToCourse,
}: DynamicPracticeViewProps) {
  const [focusCount, setFocusCount] = useState(4);
  const [length, setLength] = useState<DynamicExerciseConfig["length"]>("medium");
  const [customKeys, setCustomKeys] = useState<string[]>([]);
  const [customBigrams, setCustomBigrams] = useState<string[]>([]);
  const [customWords, setCustomWords] = useState<string[]>([]);
  const [wordFocus, setWordFocus] = useState<WordFocusCriterion>("combined");
  const [comboInput, setComboInput] = useState("");
  const [comboFilter, setComboFilter] = useState<"word-ready" | "all">("word-ready");
  const [wordInput, setWordInput] = useState("");
  const [wordSearch, setWordSearch] = useState("");
  const [wordStatusFilter, setWordStatusFilter] = useState<"all" | "weak" | "slow">("all");

  // Single-key reports
  const allReports = useMemo(() => getAllKeyReports(keyStats), [keyStats]);
  const rankedWeakKeys = useMemo(() => getRankedWeakKeys(keyStats), [keyStats]);
  const reportByKey = useMemo(
    () => new Map(allReports.map((r) => [r.key, r])),
    [allReports]
  );

  // Bigram reports
  const allRankedBigrams = useMemo(
    () => getRankedWeakBigrams(bigramStats, { requireWordMatches: false }),
    [bigramStats]
  );
  const wordReadyBigrams = useMemo(
    () => getRankedWeakBigrams(bigramStats, { requireWordMatches: true }),
    [bigramStats]
  );
  const reportByBigram = useMemo(
    () => new Map(allRankedBigrams.map((r) => [r.bigram, r])),
    [allRankedBigrams]
  );

  // Word reports
  const rankedWeakWords = useMemo(
    () => getRankedWeakWords(wordStats, wordFocus),
    [wordStats, wordFocus]
  );
  const reportByWord = useMemo(
    () => new Map(rankedWeakWords.map((r) => [r.word, r])),
    [rankedWeakWords]
  );

  const hasEnoughKeyData = rankedWeakKeys.length >= 2;
  const autoTargetKeys = rankedWeakKeys.slice(0, focusCount).map((r) => r.key);
  const activeTargetKeys = customKeys.length > 0 ? customKeys : autoTargetKeys;

  const hasEnoughBigramData = wordReadyBigrams.length >= 1;
  const autoTargetBigrams = wordReadyBigrams
    .slice(0, focusCount)
    .map((r) => r.bigram);
  const activeTargetBigrams =
    customBigrams.length > 0 ? customBigrams : autoTargetBigrams;

  const hasEnoughWordData = rankedWeakWords.length >= 2;
  const autoTargetWords = rankedWeakWords.slice(0, focusCount).map((r) => r.word);
  const activeTargetWords = customWords.length > 0 ? customWords : autoTargetWords;

  const weakWordCount = useMemo(
    () => rankedWeakWords.filter((w) => w.status === "weak").length,
    [rankedWeakWords]
  );

  const allWordsPerfectAccuracy = useMemo(
    () =>
      rankedWeakWords.length > 0 &&
      rankedWeakWords.every((w) => w.recentAccuracy === 100),
    [rankedWeakWords]
  );

  const visibleWords: WordWeaknessReport[] = useMemo(() => {
    const query = wordSearch.trim().toLowerCase();
    return rankedWeakWords.filter((item) => {
      if (query && !item.word.includes(query)) return false;
      if (wordStatusFilter === "weak") {
        return item.status === "weak" || item.status === "developing";
      }
      if (wordStatusFilter === "slow") {
        return item.reason === "Slow to type" || item.reason === "High errors & slow";
      }
      return true;
    });
  }, [rankedWeakWords, wordSearch, wordStatusFilter]);

  const visibleBigrams: BigramWeaknessReport[] =
    comboFilter === "word-ready" ? wordReadyBigrams : allRankedBigrams;

  const toggleCustomKey = (key: string) => {
    setCustomKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const toggleCustomBigram = (bigram: string) => {
    const normalized = bigram.toLowerCase();
    setCustomBigrams((prev) =>
      prev.includes(normalized)
        ? prev.filter((b) => b !== normalized)
        : [...prev, normalized]
    );
  };

  const toggleCustomWord = (word: string) => {
    const normalized = word.toLowerCase();
    setCustomWords((prev) =>
      prev.includes(normalized)
        ? prev.filter((w) => w !== normalized)
        : [...prev, normalized]
    );
  };

  const handleAddCustomCombo = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = comboInput.trim().toLowerCase();
    if (!/^[a-z]{2}$/.test(cleaned)) return;
    setCustomBigrams((prev) => (prev.includes(cleaned) ? prev : [...prev, cleaned]));
    setComboInput("");
  };

  const handleAddCustomWord = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = wordInput.trim().toLowerCase();
    if (!/^[a-z]{2,}$/.test(cleaned)) return;
    setCustomWords((prev) => (prev.includes(cleaned) ? prev : [...prev, cleaned]));
    setWordInput("");
  };

  const handleLaunchKeys = () => {
    onStartDynamic({
      mode: "keys",
      focusCount,
      length,
      customKeys: customKeys.length > 0 ? customKeys : undefined,
      seed: Date.now(),
    });
  };

  const handleLaunchBigrams = () => {
    onStartDynamic({
      mode: "bigrams",
      focusCount,
      length,
      customBigrams: customBigrams.length > 0 ? customBigrams : undefined,
      seed: Date.now(),
    });
  };

  const handleLaunchWords = () => {
    onStartDynamic({
      mode: "words",
      focusCount,
      length,
      wordFocus,
      customWords: customWords.length > 0 ? customWords : undefined,
      seed: Date.now(),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Focus Mode Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onModeChange("keys")}
          data-mode="keys"
          aria-pressed={activeMode === "keys"}
          className={cn(
            "text-left rounded-xl border px-4 py-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            activeMode === "keys"
              ? "border-primary bg-card ring-1 ring-primary/25 shadow-xs"
              : "bg-muted/25 hover:bg-muted/40 border-border"
          )}
        >
          <div className="flex items-center gap-2 font-semibold text-sm sm:text-base">
            <Keyboard className="size-4 text-primary" />
            <span>Individual Keys</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onModeChange("bigrams")}
          data-mode="bigrams"
          aria-pressed={activeMode === "bigrams"}
          className={cn(
            "text-left rounded-xl border px-4 py-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            activeMode === "bigrams"
              ? "border-primary bg-card ring-1 ring-primary/25 shadow-xs"
              : "bg-muted/25 hover:bg-muted/40 border-border"
          )}
        >
          <div className="flex items-center gap-2 font-semibold text-sm sm:text-base">
            <Link2 className="size-4 text-primary" />
            <span>Key Combinations</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onModeChange("words")}
          data-mode="words"
          aria-pressed={activeMode === "words"}
          className={cn(
            "text-left rounded-xl border px-4 py-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            activeMode === "words"
              ? "border-primary bg-card ring-1 ring-primary/25 shadow-xs"
              : "bg-muted/25 hover:bg-muted/40 border-border"
          )}
        >
          <div className="flex items-center gap-2 font-semibold text-sm sm:text-base">
            <Type className="size-4 text-primary" />
            <span>Words</span>
          </div>
        </button>
      </div>

      {/* MODE 1: INDIVIDUAL KEYS */}
      {activeMode === "keys" ? (
        <>
          <Card className="py-6 gap-5">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-5 text-primary" />
                  <CardTitle className="text-lg sm:text-xl">
                    Individual Keys Coach
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {rankedWeakKeys.length} / 26 keys assessed
                  </Badge>
                  {dynamicSessionsCompleted > 0 && (
                    <Badge variant="outline">
                      {dynamicSessionsCompleted} drills completed
                    </Badge>
                  )}
                </div>
              </div>
              <CardDescription>
                Every keystroke across Course lessons and Dynamic drills updates your
                per-key accuracy and reaction-time profile.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5">
              {!hasEnoughKeyData && customKeys.length === 0 ? (
                <div className="rounded-xl border border-dashed bg-muted/25 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="font-medium text-sm">
                      Build your weakness profile to unlock tailored drills
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                      Complete a Course lesson or run a quick Baseline Diagnostic Drill
                      right now to measure your initial accuracy and reaction speed.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button variant="outline" onClick={onGoToCourse}>
                      <BookOpen className="size-4" />
                      Go to Course
                    </Button>
                    <Button onClick={handleLaunchKeys}>
                      <Activity className="size-4" />
                      Run Baseline Drill
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl border bg-muted/25 p-4 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Target className="size-4 text-primary" />
                        <span>
                          {customKeys.length > 0
                            ? `Custom selection (${customKeys.length} keys)`
                            : `Next curated drill targets your weakest ${activeTargetKeys.length} keys`}
                        </span>
                      </div>
                      {customKeys.length > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setCustomKeys([])}
                        >
                          <RotateCcw className="size-3.5" />
                          Reset to Auto Weakest
                        </Button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeTargetKeys.map((key) => {
                        const report = reportByKey.get(key);
                        return (
                          <div
                            key={key}
                            className="flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5"
                          >
                            <span className="font-mono text-base font-bold uppercase">
                              {key}
                            </span>
                            {report && report.status !== "unassessed" ? (
                              <span className="text-xs text-muted-foreground tabular-nums">
                                {report.recentAccuracy}% acc
                                {report.avgLatencyMs ? ` · ${report.avgLatencyMs}ms` : ""}
                              </span>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                unassessed
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                      {customKeys.length === 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Focus keys:
                          </span>
                          <div className="inline-flex rounded-lg border p-0.5 bg-muted/40">
                            {FOCUS_COUNTS.map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setFocusCount(n)}
                                className={cn(
                                  "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                  focusCount === n
                                    ? "bg-background text-foreground shadow-xs"
                                    : "text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          Length:
                        </span>
                        <div className="inline-flex rounded-lg border p-0.5 bg-muted/40">
                          {LENGTH_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setLength(opt.value)}
                              className={cn(
                                "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                length === opt.value
                                  ? "bg-background text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button size="lg" onClick={handleLaunchKeys}>
                      <Sparkles className="size-4" />
                      {customKeys.length > 0
                        ? "Start Custom Drill"
                        : "Start Curated Drill"}
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Interactive Keyboard Weakness Heatmap */}
          <Card className="py-5 gap-4">
            <CardHeader className="pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base">Per-Key Weakness Map</CardTitle>
                  <CardDescription className="text-xs mt-0.5">
                    Click any letters to pin a custom drill, or leave unselected for
                    automatic curation.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-rose-400" />
                    Weak
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-amber-400" />
                    Developing
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-emerald-400" />
                    Strong
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                    Unassessed
                  </span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="flex flex-col gap-2">
              {KEYBOARD_ROWS.map((row, rowIdx) => {
                const letterDefs = row.filter((def) => def.inCurriculum);
                const indent =
                  rowIdx === 0 ? "pl-0" : rowIdx === 1 ? "sm:pl-5" : "sm:pl-12";
                return (
                  <div
                    key={rowIdx}
                    className={cn(
                      "flex flex-wrap sm:flex-nowrap gap-1.5 sm:gap-2",
                      indent
                    )}
                  >
                    {letterDefs.map((def) => {
                      const report = reportByKey.get(def.key)!;
                      const isSelected = customKeys.includes(def.key);
                      return (
                        <button
                          key={def.key}
                          type="button"
                          onClick={() => toggleCustomKey(def.key)}
                          title={`${def.label}: ${report.reason} (${report.attempts} hits, ${report.errors} misses)`}
                          className={cn(
                            "flex flex-col items-center justify-center rounded-lg border px-2 py-2 min-w-[3.1rem] sm:flex-1 transition-all cursor-pointer hover:brightness-95 dark:hover:brightness-110",
                            getStatusClasses(report.status, isSelected)
                          )}
                        >
                          <span className="font-mono text-sm font-bold">{def.label}</span>
                          <span className="text-[10px] tabular-nums opacity-80 leading-tight mt-0.5">
                            {report.status === "unassessed"
                              ? "—"
                              : `${report.recentAccuracy}%`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </>
      ) : activeMode === "bigrams" ? (
        /* MODE 2: KEY COMBINATIONS (BIGRAM WORD DRILLS) */
        <>
          <Card className="py-6 gap-5">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Link2 className="size-5 text-primary" />
                  <CardTitle className="text-lg sm:text-xl">
                    Key Combinations Coach (Word Drills)
                  </CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {wordReadyBigrams.length} word-ready combos
                  </Badge>
                  {allRankedBigrams.length > wordReadyBigrams.length && (
                    <Badge variant="outline">
                      {allRankedBigrams.length} total tracked
                    </Badge>
                  )}
                </div>
              </div>
              <CardDescription>
                Measures accuracy and transition speed for consecutive 2-key pairs (for
                example, pressing <strong className="font-mono text-foreground">e</strong>{" "}
                immediately after <strong className="font-mono text-foreground">c</strong>
                ) and drills real English words prioritizing your weakest combinations.
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5">
              {!hasEnoughBigramData && customBigrams.length === 0 ? (
                <div className="rounded-xl border border-dashed bg-muted/25 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="font-medium text-sm">
                      Run a Baseline Word Drill to map your 2-key combinations
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                      Type a short set of real English words rich in common transitions
                      (like <span className="font-mono">ce</span>,{" "}
                      <span className="font-mono">th</span>,{" "}
                      <span className="font-mono">qu</span>,{" "}
                      <span className="font-mono">er</span>) to immediately detect which
                      combinations trip you up—or pin any 2-letter combo below.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button onClick={handleLaunchBigrams}>
                      <Activity className="size-4" />
                      Run Baseline Word Drill
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl border bg-muted/25 p-4 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Target className="size-4 text-primary" />
                        <span>
                          {customBigrams.length > 0
                            ? `Custom combinations (${customBigrams.length})`
                            : `Next word drill prioritizes your weakest ${activeTargetBigrams.length} combination${activeTargetBigrams.length === 1 ? "" : "s"}`}
                        </span>
                      </div>
                      {customBigrams.length > 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setCustomBigrams([])}
                        >
                          <RotateCcw className="size-3.5" />
                          Reset to Auto Weakest
                        </Button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeTargetBigrams.map((bg) => {
                        const report = reportByBigram.get(bg);
                        const wordMatches = countBigramWords(bg);
                        return (
                          <div
                            key={bg}
                            className="flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5"
                          >
                            <span className="font-mono text-base font-bold uppercase">
                              {bg[0]}→{bg[1]}
                            </span>
                            {report ? (
                              <span className="text-xs text-muted-foreground tabular-nums">
                                {report.recentAccuracy}% acc
                                {report.avgLatencyMs ? ` · ${report.avgLatencyMs}ms` : ""}
                              </span>
                            ) : (
                              <span className="text-xs text-muted-foreground tabular-nums">
                                {wordMatches > 0 ? `${wordMatches} words` : "custom drill"}
                              </span>
                            )}
                            {customBigrams.includes(bg) && (
                              <button
                                type="button"
                                onClick={() => toggleCustomBigram(bg)}
                                aria-label={`Remove ${bg}`}
                                className="text-muted-foreground hover:text-foreground cursor-pointer"
                              >
                                <X className="size-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                      {customBigrams.length === 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Focus combos:
                          </span>
                          <div className="inline-flex rounded-lg border p-0.5 bg-muted/40">
                            {FOCUS_COUNTS.map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setFocusCount(n)}
                                className={cn(
                                  "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                  focusCount === n
                                    ? "bg-background text-foreground shadow-xs"
                                    : "text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          Length:
                        </span>
                        <div className="inline-flex rounded-lg border p-0.5 bg-muted/40">
                          {LENGTH_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setLength(opt.value)}
                              title={opt.wordHint}
                              className={cn(
                                "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                length === opt.value
                                  ? "bg-background text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button size="lg" onClick={handleLaunchBigrams}>
                        <Sparkles className="size-4" />
                        {customBigrams.length > 0
                          ? "Start Custom Word Drill"
                          : "Start Word Drill"}
                        <ArrowRight className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tracked Combinations Explorer + Custom 2-Letter Combo Pin */}
          <Card className="py-5 gap-4">
            <CardHeader className="pb-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base">
                    Tracked 2-Key Combinations
                  </CardTitle>
                  <CardDescription className="text-xs mt-0.5">
                    Click any tracked combination to pin it for a word drill, or add any
                    2-letter sequence (e.g. <span className="font-mono">ce</span>)
                    directly.
                  </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <form
                    onSubmit={handleAddCustomCombo}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="text"
                      value={comboInput}
                      onChange={(e) =>
                        setComboInput(
                          e.target.value.replace(/[^a-zA-Z]/g, "").slice(0, 2)
                        )
                      }
                      placeholder="e.g. ce"
                      aria-label="Add custom 2-letter combination"
                      className="h-8 w-24 rounded-md border bg-background px-2.5 text-xs font-mono uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <Button
                      type="submit"
                      variant="outline"
                      size="sm"
                      disabled={comboInput.trim().length !== 2}
                    >
                      <Plus className="size-3.5" />
                      Pin
                    </Button>
                  </form>

                  <div className="inline-flex rounded-lg border p-0.5 bg-muted/40 text-xs">
                    <button
                      type="button"
                      onClick={() => setComboFilter("word-ready")}
                      className={cn(
                        "px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer",
                        comboFilter === "word-ready"
                          ? "bg-background text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      Word Combos
                    </button>
                    <button
                      type="button"
                      onClick={() => setComboFilter("all")}
                      className={cn(
                        "px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer",
                        comboFilter === "all"
                          ? "bg-background text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      All ({allRankedBigrams.length})
                    </button>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {visibleBigrams.length === 0 ? (
                <p className="text-sm text-muted-foreground py-3">
                  No assessed 2-key combinations yet. Run a Baseline Word Drill above (at
                  least 2 transitions per pair) or pin a custom combo like{" "}
                  <span className="font-mono text-foreground">ce</span> to begin right
                  away.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {visibleBigrams.slice(0, 48).map((item) => {
                    const isSelected = customBigrams.includes(item.bigram);
                    return (
                      <button
                        key={item.bigram}
                        type="button"
                        onClick={() => toggleCustomBigram(item.bigram)}
                        title={`${item.bigram.toUpperCase()}: ${item.reason} (${item.attempts} hits, ${item.errors} misses, ${item.matchingWordCount} dictionary words)`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-all cursor-pointer hover:brightness-95 dark:hover:brightness-110",
                          getStatusClasses(item.status, isSelected)
                        )}
                      >
                        <span className="font-mono font-bold uppercase text-sm">
                          {item.firstKey}→{item.secondKey}
                        </span>
                        <span className="tabular-nums opacity-85">
                          {item.recentAccuracy}%
                          {item.avgLatencyMs ? ` · ${item.avgLatencyMs}ms` : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      ) : (
        /* MODE 3: WEAK WORDS COACH */
        <>
          <Card className="py-6 gap-5">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Type className="size-5 text-primary" />
                  <CardTitle className="text-lg sm:text-xl">Words Coach</CardTitle>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">
                    {rankedWeakWords.length} words tracked
                  </Badge>
                  {weakWordCount > 0 && (
                    <Badge variant="outline">{weakWordCount} weak</Badge>
                  )}
                </div>
              </div>
              <CardDescription>
                Tracks character accuracy and length-normalized speed (WPM) for every
                real English word you type across Words and Key Combinations drills.
                Auto-curated drills pair your weakest words (~75%) with fresh discovery
                words (~25%).
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5">
              {!hasEnoughWordData && customWords.length === 0 ? (
                <div className="rounded-xl border border-dashed bg-muted/25 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <div className="font-medium text-sm">
                      Run a Baseline Word Drill to map your weakest & slowest words
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                      Type a short set of real English words to immediately measure your
                      per-word accuracy and WPM—or pin any custom words below to practice
                      right away.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button onClick={handleLaunchWords}>
                      <Activity className="size-4" />
                      Run Baseline Word Drill
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl border bg-muted/25 p-4 flex flex-col gap-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Target className="size-4 text-primary" />
                        <span>
                          {customWords.length > 0
                            ? `Custom words (${customWords.length})`
                            : wordFocus === "accuracy"
                              ? `Next drill targets your ${activeTargetWords.length} least accurate words + fresh discovery words`
                              : wordFocus === "speed"
                                ? `Next drill targets your ${activeTargetWords.length} slowest words + fresh discovery words`
                                : `Next drill targets your ${activeTargetWords.length} weakest words + fresh discovery words`}
                        </span>
                      </div>

                      {customWords.length > 0 ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setCustomWords([])}
                        >
                          <RotateCcw className="size-3.5" />
                          Reset to Auto Weakest
                        </Button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Target:
                          </span>
                          <div className="inline-flex rounded-lg border p-0.5 bg-background/70">
                            {WORD_FOCUS_OPTIONS.map((opt) => (
                              <button
                                key={opt.value}
                                type="button"
                                onClick={() => setWordFocus(opt.value)}
                                className={cn(
                                  "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                  wordFocus === opt.value
                                    ? "bg-primary text-primary-foreground shadow-xs"
                                    : "text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {customWords.length === 0 &&
                      wordFocus === "accuracy" &&
                      allWordsPerfectAccuracy && (
                        <p className="text-xs text-muted-foreground">
                          All tracked words are currently at 100% accuracy — ordering by
                          slowest speed first and mixing in fresh words to test.
                        </p>
                      )}

                    <div className="flex flex-wrap gap-2">
                      {activeTargetWords.map((word) => {
                        const report = reportByWord.get(word);
                        return (
                          <div
                            key={word}
                            className="flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5"
                          >
                            <span className="font-mono text-sm font-bold">{word}</span>
                            {report ? (
                              <span className="text-xs text-muted-foreground tabular-nums">
                                {report.recentAccuracy}% acc
                                {report.avgWpm !== null ? ` · ${report.avgWpm} WPM` : ""}
                              </span>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                custom word
                              </span>
                            )}
                            {customWords.includes(word) && (
                              <button
                                type="button"
                                onClick={() => toggleCustomWord(word)}
                                aria-label={`Remove ${word}`}
                                className="text-muted-foreground hover:text-foreground cursor-pointer"
                              >
                                <X className="size-3.5" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4">
                      {customWords.length === 0 && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">
                            Focus words:
                          </span>
                          <div className="inline-flex rounded-lg border p-0.5 bg-muted/40">
                            {FOCUS_COUNTS.map((n) => (
                              <button
                                key={n}
                                type="button"
                                onClick={() => setFocusCount(n)}
                                className={cn(
                                  "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                  focusCount === n
                                    ? "bg-background text-foreground shadow-xs"
                                    : "text-muted-foreground hover:text-foreground"
                                )}
                              >
                                {n}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-muted-foreground">
                          Length:
                        </span>
                        <div className="inline-flex rounded-lg border p-0.5 bg-muted/40">
                          {LENGTH_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => setLength(opt.value)}
                              title={opt.wordHint}
                              className={cn(
                                "px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer",
                                length === opt.value
                                  ? "bg-background text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button size="lg" onClick={handleLaunchWords}>
                      <Sparkles className="size-4" />
                      {customWords.length > 0
                        ? "Start Custom Word Drill"
                        : "Start Word Drill"}
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Tracked Words Explorer + Custom Word Pin + Search */}
          <Card className="py-5 gap-4">
            <CardHeader className="pb-0">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-base">Tracked Words</CardTitle>
                  <CardDescription className="text-xs mt-0.5">
                    Click any tracked word to pin it for a custom drill, or pin any
                    alphabetic word directly (even outside the built-in dictionary).
                  </CardDescription>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <form
                    onSubmit={handleAddCustomWord}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="text"
                      value={wordInput}
                      onChange={(e) =>
                        setWordInput(
                          e.target.value.replace(/[^a-zA-Z]/g, "").slice(0, 24)
                        )
                      }
                      placeholder="Pin a word..."
                      aria-label="Pin a custom word"
                      className="h-8 w-32 rounded-md border bg-background px-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <Button
                      type="submit"
                      variant="outline"
                      size="sm"
                      disabled={wordInput.trim().length < 2}
                    >
                      <Plus className="size-3.5" />
                      Pin
                    </Button>
                  </form>
                </div>
              </div>

              {rankedWeakWords.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3">
                  <div className="relative flex-1 min-w-[180px] max-w-xs">
                    <Search className="size-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={wordSearch}
                      onChange={(e) => setWordSearch(e.target.value)}
                      placeholder="Search tracked words..."
                      aria-label="Search tracked words"
                      className="h-8 w-full rounded-md border bg-background pl-8 pr-7 text-xs focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    {wordSearch && (
                      <button
                        type="button"
                        onClick={() => setWordSearch("")}
                        aria-label="Clear search"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <X className="size-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="inline-flex rounded-lg border p-0.5 bg-muted/40 text-xs">
                    {(
                      [
                        { value: "all", label: `All (${rankedWeakWords.length})` },
                        { value: "weak", label: "Needs Work" },
                        { value: "slow", label: "Slow" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setWordStatusFilter(opt.value)}
                        className={cn(
                          "px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer",
                          wordStatusFilter === opt.value
                            ? "bg-background text-foreground shadow-xs"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </CardHeader>

            <CardContent>
              {rankedWeakWords.length === 0 ? (
                <p className="text-sm text-muted-foreground py-3">
                  No words tracked yet. Run a Baseline Word Drill above (or complete a
                  Key Combinations drill) to start building your per-word profile, or pin
                  a custom word like{" "}
                  <span className="font-mono text-foreground">rhythm</span> right away.
                </p>
              ) : visibleWords.length === 0 ? (
                <p className="text-sm text-muted-foreground py-3">
                  No tracked words match your current search or filter.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap gap-2">
                    {visibleWords.slice(0, 60).map((item) => {
                      const isSelected = customWords.includes(item.word);
                      return (
                        <button
                          key={item.word}
                          type="button"
                          onClick={() => toggleCustomWord(item.word)}
                          title={`${item.word}: ${item.reason} (${item.attempts} ${item.attempts === 1 ? "attempt" : "attempts"}, ${item.errors} ${item.errors === 1 ? "miss" : "misses"})`}
                          className={cn(
                            "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs transition-all cursor-pointer hover:brightness-95 dark:hover:brightness-110",
                            getStatusClasses(item.status, isSelected)
                          )}
                        >
                          <span className="font-mono font-bold text-sm">
                            {item.word}
                          </span>
                          <span className="tabular-nums opacity-85">
                            {item.recentAccuracy}%
                            {item.avgWpm !== null ? ` · ${item.avgWpm} WPM` : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {visibleWords.length > 60 && (
                    <p className="text-xs text-muted-foreground pt-1">
                      Showing top 60 of {visibleWords.length} matching words. Use search
                      to find a specific word.
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Bottom Grid: Priority Weaknesses (mode-aware) + Recent Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="py-5 gap-4">
          <CardHeader className="pb-0">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-rose-500" />
              <CardTitle className="text-base">
                {activeMode === "keys"
                  ? "Priority Weak Keys"
                  : activeMode === "bigrams"
                    ? "Priority Weak Combinations"
                    : wordFocus === "accuracy"
                      ? "Least Accurate Words"
                      : wordFocus === "speed"
                        ? "Slowest Words"
                        : "Priority Weak Words"}
              </CardTitle>
            </div>
            <CardDescription className="text-xs">
              {activeMode === "keys"
                ? "Ranked by combined recent miss rate, overall accuracy, and response speed."
                : activeMode === "bigrams"
                  ? "Ranked by transition miss rate and delay when moving from the first key to the second."
                  : wordFocus === "accuracy"
                    ? "Ranked by lowest recent character accuracy across tracked words."
                    : wordFocus === "speed"
                      ? "Ranked by lowest length-normalized typing speed (WPM)."
                      : "Ranked by combined character error rate and length-normalized typing speed."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {activeMode === "keys" ? (
              rankedWeakKeys.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4">
                  No keys assessed yet. Complete an exercise (at least 3 hits per key) to
                  populate your weakness ranking.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {rankedWeakKeys.slice(0, 6).map((item) => (
                    <div key={item.key} className="flex items-center gap-3 text-sm">
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border bg-muted/50 font-mono font-bold uppercase">
                        {item.key}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-xs mb-1">
                          <span className="font-medium truncate">{item.reason}</span>
                          <span className="text-muted-foreground tabular-nums shrink-0">
                            {item.recentAccuracy}% acc
                            {item.avgLatencyMs ? ` · ${item.avgLatencyMs}ms` : ""}
                          </span>
                        </div>
                        <Progress
                          value={Math.max(6, item.weaknessScore)}
                          className="h-1.5"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : activeMode === "bigrams" ? (
              wordReadyBigrams.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4">
                  No word-ready 2-key combinations assessed yet. Run a Baseline Word Drill
                  to start ranking your weakest transitions.
                </p>
              ) : (
                <div className="flex flex-col gap-3">
                  {wordReadyBigrams.slice(0, 6).map((item) => (
                    <div key={item.bigram} className="flex items-center gap-3 text-sm">
                      <span className="inline-flex h-8 px-2 shrink-0 items-center justify-center rounded-md border bg-muted/50 font-mono text-xs font-bold uppercase">
                        {item.firstKey}→{item.secondKey}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 text-xs mb-1">
                          <span className="font-medium truncate">
                            {item.reason}{" "}
                            <span className="font-normal text-muted-foreground">
                              ({item.matchingWordCount} words)
                            </span>
                          </span>
                          <span className="text-muted-foreground tabular-nums shrink-0">
                            {item.recentAccuracy}% acc
                            {item.avgLatencyMs ? ` · ${item.avgLatencyMs}ms` : ""}
                          </span>
                        </div>
                        <Progress
                          value={Math.max(6, item.weaknessScore)}
                          className="h-1.5"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : rankedWeakWords.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                No words tracked yet. Run a Baseline Word Drill to start ranking your
                least accurate and slowest words.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {rankedWeakWords.slice(0, 6).map((item) => (
                  <div key={item.word} className="flex items-center gap-3 text-sm">
                    <span className="inline-flex h-8 px-2.5 shrink-0 items-center justify-center rounded-md border bg-muted/50 font-mono text-xs font-bold">
                      {item.word}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-medium truncate">
                          {item.reason}{" "}
                          <span className="font-normal text-muted-foreground">
                            ({item.attempts}×)
                          </span>
                        </span>
                        <span className="text-muted-foreground tabular-nums shrink-0">
                          {item.recentAccuracy}% acc
                          {item.avgWpm !== null ? ` · ${item.avgWpm} WPM` : ""}
                        </span>
                      </div>
                      <Progress
                        value={Math.max(6, item.weaknessScore)}
                        className="h-1.5"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="py-5 gap-4">
          <CardHeader className="pb-0">
            <CardTitle className="text-base">Recent Sessions</CardTitle>
            <CardDescription className="text-xs">
              Latest completed course lessons and dynamic drills.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentSessions.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                No completed exercises yet. Your session history will appear here once
                you finish your first drill.
              </p>
            ) : (
              <div className="flex flex-col divide-y">
                {recentSessions.slice(0, 6).map((session) => (
                  <div
                    key={session.id}
                    className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium truncate">{session.label}</span>
                        <Badge
                          variant={session.mode === "dynamic" ? "default" : "secondary"}
                          className="text-[10px] px-1.5 py-0"
                        >
                          {session.mode === "dynamic"
                            ? session.dynamicMode === "bigrams"
                              ? "Combos"
                              : session.dynamicMode === "words"
                                ? "Words"
                                : "Keys"
                            : "Course"}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {session.charsTyped} chars · {session.errors}{" "}
                        {session.errors === 1 ? "mistake" : "mistakes"}
                      </div>
                    </div>
                    <div className="text-right tabular-nums shrink-0">
                      <div className="font-semibold">{session.wpm} WPM</div>
                      <div className="text-xs text-muted-foreground">
                        {session.accuracy}% acc
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
