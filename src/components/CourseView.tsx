import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Layers } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  COURSES,
  type CourseLesson,
} from "@/lib/curriculum";
import type { LessonProgress } from "@/lib/storage";
import { cn } from "@/lib/utils";

const COLLAPSED_COURSES_STORAGE_KEY = "keycoach_collapsed_courses_v1";
const COLLAPSED_UNITS_STORAGE_KEY = "keycoach_collapsed_units_v1";

function loadCollapsedMap(storageKey: string): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === "object"
      ? (parsed as Record<string, boolean>)
      : {};
  } catch {
    return {};
  }
}

function saveCollapsedMap(storageKey: string, next: Record<string, boolean>): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

interface CourseViewProps {
  lessonProgress: Record<string, LessonProgress>;
  onSelectLesson: (lesson: CourseLesson) => void;
}

export function CourseView({ lessonProgress, onSelectLesson }: CourseViewProps) {
  const [collapsedCourses, setCollapsedCourses] = useState<Record<string, boolean>>(
    () => loadCollapsedMap(COLLAPSED_COURSES_STORAGE_KEY)
  );
  const [collapsedUnits, setCollapsedUnits] = useState<Record<string, boolean>>(() =>
    loadCollapsedMap(COLLAPSED_UNITS_STORAGE_KEY)
  );

  const toggleCourse = (courseId: string) => {
    setCollapsedCourses((prev) => {
      const next = { ...prev, [courseId]: !prev[courseId] };
      saveCollapsedMap(COLLAPSED_COURSES_STORAGE_KEY, next);
      return next;
    });
  };

  const toggleUnit = (unitKey: string) => {
    setCollapsedUnits((prev) => {
      const next = { ...prev, [unitKey]: !prev[unitKey] };
      saveCollapsedMap(COLLAPSED_UNITS_STORAGE_KEY, next);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-8">
      {COURSES.map((course) => {
        const isCourseCollapsed = Boolean(collapsedCourses[course.id]);
        const courseLessons = course.sections.flatMap((section) => section.lessons);
        const recommendedLesson =
          courseLessons.find((l) => !(lessonProgress[l.id]?.completions > 0)) ??
          courseLessons[0];

        return (
          <div key={course.id} className="flex flex-col gap-4">
            {/* Foldable Course Title */}
            <button
              type="button"
              onClick={() => toggleCourse(course.id)}
              aria-expanded={!isCourseCollapsed}
              aria-controls={`course-units-${course.id}`}
              data-course-toggle={course.id}
              className="group w-fit flex items-center gap-2 rounded-lg -ml-1.5 px-1.5 py-1 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <ChevronDown
                className={cn(
                  "size-5 text-muted-foreground transition-transform duration-150 group-hover:text-foreground",
                  isCourseCollapsed && "-rotate-90"
                )}
              />
              <h2 className="text-2xl font-semibold tracking-tight">
                {course.title}
              </h2>
            </button>

            {/* Foldable Units */}
            {!isCourseCollapsed && (
              <div
                id={`course-units-${course.id}`}
                className="flex flex-col gap-5"
              >
                {course.sections.map((section, sectionIdx) => {
                  const unitKey = `${course.id}:${section.id}`;
                  const sectionCompleted = section.lessons.filter(
                    (l) => (lessonProgress[l.id]?.completions ?? 0) > 0
                  ).length;
                  const allUnitDone = sectionCompleted === section.lessons.length;
                  const isCollapsed = Boolean(collapsedUnits[unitKey]);

                  return (
                    <section
                      key={section.id}
                      className="flex flex-col gap-4 rounded-xl border bg-card/40 p-4 sm:p-5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleUnit(unitKey)}
                        aria-expanded={!isCollapsed}
                        aria-controls={`unit-lessons-${unitKey}`}
                        data-unit-toggle={section.id}
                        className="w-full text-left flex flex-wrap items-center justify-between gap-3 rounded-lg -m-1.5 p-1.5 transition-colors hover:bg-muted/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground">
                            <ChevronDown
                              className={cn(
                                "size-4 transition-transform duration-150",
                                isCollapsed && "-rotate-90"
                              )}
                            />
                          </span>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Unit {sectionIdx + 1}
                              </span>
                              <Badge
                                variant="outline"
                                className={cn(
                                  "text-xs font-normal",
                                  allUnitDone &&
                                    "border-emerald-500/40 text-emerald-700 dark:text-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30"
                                )}
                              >
                                {allUnitDone && <CheckCircle2 className="size-3" />}
                                {sectionCompleted} / {section.lessons.length} done
                              </Badge>
                            </div>
                            <h3 className="text-xl font-semibold tracking-tight mt-0.5">
                              {section.title}
                            </h3>
                            {!isCollapsed && (
                              <p className="text-sm text-muted-foreground">
                                {section.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 pl-8 sm:pl-0">
                          {section.rowKeys.map((k) => (
                            <span
                              key={k}
                              className="inline-flex size-6 items-center justify-center rounded border bg-muted/50 font-mono text-xs font-medium uppercase text-muted-foreground"
                            >
                              {k}
                            </span>
                          ))}
                        </div>
                      </button>

                      {!isCollapsed && (
                        <div
                          id={`unit-lessons-${unitKey}`}
                          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
                        >
                          {section.lessons.map((lesson) => {
                            const stats = lessonProgress[lesson.id];
                            const isDone = (stats?.completions ?? 0) > 0;
                            const isRecommended = recommendedLesson?.id === lesson.id;

                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => onSelectLesson(lesson)}
                                className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl cursor-pointer"
                              >
                                <Card
                                  className={cn(
                                    "h-full py-4 gap-3 transition-all duration-150 group-hover:border-foreground/30 group-hover:shadow-sm",
                                    lesson.isRowReview && "border-dashed bg-muted/20",
                                    isRecommended &&
                                      "border-primary/60 ring-1 ring-primary/20"
                                  )}
                                >
                                  <CardHeader className="px-4 gap-1.5">
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-xs font-medium text-muted-foreground">
                                        Lesson {lesson.order}
                                      </span>
                                      <div className="flex items-center gap-1.5">
                                        {lesson.isRowReview && (
                                          <Badge
                                            variant="secondary"
                                            className="text-[11px]"
                                          >
                                            <Layers className="size-3" />
                                            Row Review
                                          </Badge>
                                        )}
                                        {isDone && (
                                          <Badge
                                            variant="outline"
                                            className="text-[11px] border-emerald-500/40 text-emerald-700 dark:text-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30"
                                          >
                                            <CheckCircle2 className="size-3" />
                                            Done
                                          </Badge>
                                        )}
                                        {!isDone && isRecommended && (
                                          <Badge className="text-[11px]">Up Next</Badge>
                                        )}
                                      </div>
                                    </div>

                                    <CardTitle className="text-base flex items-center justify-between gap-2">
                                      <span>{lesson.title}</span>
                                    </CardTitle>
                                    <CardDescription className="text-xs">
                                      {lesson.subtitle}
                                    </CardDescription>
                                  </CardHeader>

                                  <CardContent className="px-4 flex flex-col gap-3 mt-auto">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      {lesson.focusKeys.map((key) => (
                                        <span
                                          key={key}
                                          className={cn(
                                            "inline-flex items-center justify-center rounded-md border font-mono font-semibold uppercase",
                                            lesson.isRowReview
                                              ? "size-6 text-xs bg-background"
                                              : "size-8 text-sm bg-muted/60 text-foreground"
                                          )}
                                        >
                                          {key}
                                        </span>
                                      ))}
                                      {lesson.anchorKey && (
                                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground ml-1">
                                          +
                                          <span className="inline-flex size-7 items-center justify-center rounded-md border border-dashed font-mono text-xs uppercase">
                                            {lesson.anchorKey}
                                          </span>
                                        </span>
                                      )}
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                                      {isDone ? (
                                        <>
                                          <span className="tabular-nums">
                                            Best:{" "}
                                            <strong className="text-foreground">
                                              {stats.bestWpm} WPM
                                            </strong>{" "}
                                            · {stats.bestAccuracy}%
                                          </span>
                                          <span className="tabular-nums">
                                            {stats.completions}x
                                          </span>
                                        </>
                                      ) : (
                                        <>
                                          <span>Not practiced yet</span>
                                          <span className="text-foreground font-medium inline-flex items-center gap-1 opacity-75 group-hover:opacity-100">
                                            Start <ArrowRight className="size-3" />
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  </CardContent>
                                </Card>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
