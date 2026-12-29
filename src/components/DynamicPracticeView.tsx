import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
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
  getRankedWeakKeys,
  type DynamicExerciseConfig,
  type KeyStat,
  type KeyWeaknessReport,
} from "@/lib/weakness";
import type { SessionRecord } from "@/lib/storage";
import { cn } from "@/lib/utils";

interface DynamicPracticeViewProps {
  keyStats: Record<string, KeyStat>;
  recentSessions: SessionRecord[];
  dynamicSessionsCompleted: number;
  onStartDynamic: (config: DynamicExerciseConfig) => void;
  onGoToCourse: () => void;
}

const FOCUS_COUNTS = [2, 4, 6, 8];
const LENGTH_OPTIONS: Array<{ value: DynamicExerciseConfig["length"]; label: string }> = [
  { value: "short", label: "Short" },
  { value: "medium", label: "Medium" },
  { value: "long", label: "Long" },
];

function getStatusClasses(status: KeyWeaknessReport["status"], isSelected: boolean): string {
  const ring = isSelected ? "ring-2 ring-primary ring-offset-1 ring-offset-background" : "";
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
      return cn(
        "bg-muted/40 border-border text-muted-foreground",
        ring
      );
  }
}

export function DynamicPracticeView({
  keyStats,
  recentSessions,
  dynamicSessionsCompleted,
  onStartDynamic,
  onGoToCourse,
}: DynamicPracticeViewProps) {
  const [focusCount, setFocusCount] = useState(4);
  const [length, setLength] = useState<DynamicExerciseConfig["length"]>("medium");
  const [customKeys, setCustomKeys] = useState<string[]>([]);

  const allReports = useMemo(() => getAllKeyReports(keyStats), [keyStats]);
  const rankedWeak = useMemo(() => getRankedWeakKeys(keyStats), [keyStats]);
  const reportByKey = useMemo(
    () => new Map(allReports.map((r) => [r.key, r])),
    [allReports]
  );

  const hasEnoughData = rankedWeak.length >= 2;
  const autoTargetKeys = rankedWeak.slice(0, focusCount).map((r) => r.key);
  const activeTargetKeys = customKeys.length > 0 ? customKeys : autoTargetKeys;

  const toggleCustomKey = (key: string) => {
    setCustomKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleLaunch = () => {
    onStartDynamic({
      focusCount,
      length,
      customKeys: customKeys.length > 0 ? customKeys : undefined,
      seed: Date.now(),
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Main Adaptive Drill Launcher */}
      <Card className="py-6 gap-5">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-primary" />
              <CardTitle className="text-lg sm:text-xl">
                Dynamic Weakness Coach
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                {rankedWeak.length} / 26 keys assessed
              </Badge>
              {dynamicSessionsCompleted > 0 && (
                <Badge variant="outline">
                  {dynamicSessionsCompleted} drills completed
                </Badge>
              )}
            </div>
          </div>
          <CardDescription>
            Every keystroke in Course lessons and Dynamic drills updates your per-key
            accuracy and reaction-time profile. Exercises automatically emphasize the
            keys you miss most or hesitate on.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-5">
          {!hasEnoughData && customKeys.length === 0 ? (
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
                <Button onClick={handleLaunch}>
                  <Activity className="size-4" />
                  Run Baseline Drill
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* Target keys preview */}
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

              {/* Drill Configuration Controls */}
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

                <Button size="lg" onClick={handleLaunch}>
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
                className={cn("flex flex-wrap sm:flex-nowrap gap-1.5 sm:gap-2", indent)}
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

      {/* Bottom Grid: Ranked Weakest Keys + Recent Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="py-5 gap-4">
          <CardHeader className="pb-0">
            <div className="flex items-center gap-2">
              <Flame className="size-4 text-rose-500" />
              <CardTitle className="text-base">Priority Weaknesses</CardTitle>
            </div>
            <CardDescription className="text-xs">
              Ranked by combined recent miss rate, overall accuracy, and response speed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {rankedWeak.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4">
                No keys assessed yet. Complete an exercise (at least 3 hits per key) to
                populate your weakness ranking.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {rankedWeak.slice(0, 6).map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 text-sm"
                  >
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
                          {session.mode === "dynamic" ? "Dynamic" : "Course"}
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
