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
  COURSE_LESSONS,
  COURSES,
  type CourseLesson,
} from "@/lib/curriculum";
import type { LessonProgress } from "@/lib/storage";
import { cn } from "@/lib/utils";

const COLLAPSED_COURSES_STORAGE_KEY = "keycoach_collapsed_courses_v2";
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

function formatKeycapLabel(key: string, uppercaseLetters: boolean): string {
  if (uppercaseLetters && key.length === 1 && key >= "a" && key <= "z") {
    return key.toUpperCase();
  }
  return key;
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

  const globalNextLesson =
    COURSE_LESSONS.find((l) => !(lessonProgress[l.id]?.completions > 0)) ??
    COURSE_LESSONS[0];

  const defaultExpandedCourseId =
    COURSES.find((course) =>
      course.sections.some((section) =>
        section.lessons.some((l) => !(lessonProgress[l.id]?.completions > 0))
      )
    )?.id ?? COURSES[0].id;

  const isCourseCollapsedById = (courseId: string): boolean => {
    if (Object.prototype.hasOwnProperty.call(collapsedCourses, courseId)) {
      return Boolean(collapsedCourses[courseId]);
    }
    return courseId !== defaultExpandedCourseId;
  };

  const toggleCourse = (courseId: string) => {
    setCollapsedCourses((prev) => {
      const currentCollapsed = Object.prototype.hasOwnProperty.call(prev, courseId)
        ? Boolean(prev[courseId])
        : courseId !== defaultExpandedCourseId;
      const next = { ...prev, [courseId]: !currentCollapsed };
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
    <div className="flex flex-col gap-6">
      {COURSES.map((course, courseIdx) => {
        const isCourseCollapsed = isCourseCollapsedById(course.id);
        const courseLessons = course.sections.flatMap((section) => section.lessons);
        const courseCompleted = courseLessons.filter(
          (l) => (lessonProgress[l.id]?.completions ?? 0) > 0
        ).length;
        const allCourseDone = courseCompleted === courseLessons.length;

        return (
          <div
            key={course.id}
            className={cn(
              "flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 transition-colors",
              isCourseCollapsed ? "bg-card/40" : "bg-card/20"
            )}
          >
            {/* Foldable Course Header */}
            <button
              type="button"
              onClick={() => toggleCourse(course.id)}
              aria-expanded={!isCourseCollapsed}
              aria-controls={`course-units-${course.id}`}
              data-course-toggle={course.id}
              className="group w-full flex flex-wrap items-start justify-between gap-3 rounded-lg -m-1.5 p-1.5 text-left transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
              <div className="flex items-start gap-2.5">
                <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-md border bg-background text-muted-foreground group-hover:text-foreground">
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-150",
                      isCourseCollapsed && "-rotate-90"
                    )}
                  />
                </span>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Course {courseIdx + 1}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-xs font-normal",
                        allCourseDone &&
                          "border-emerald-500/40 text-emerald-700 dark:text-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30"
                      )}
                    >
                      {allCourseDone && <CheckCircle2 className="size-3" />}
                      {courseCompleted} / {courseLessons.length} done
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      · {course.sections.length} {course.sections.length === 1 ? "unit" : "units"}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mt-0.5">
                    {course.title}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {course.description}
                  </p>
                </div>
              </div>
            </button>

            {/* Foldable Units */}
            {!isCourseCollapsed && (
              <div
                id={`course-units-${course.id}`}
                className="flex flex-col gap-5 pt-1"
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
                      className="flex flex-col gap-4 rounded-xl border bg-card/50 p-4 sm:p-5"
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
                            <h3 className="text-lg sm:text-xl font-semibold tracking-tight mt-0.5">
                              {section.title}
                            </h3>
                            {!isCollapsed && (
                              <p className="text-sm text-muted-foreground">
                                {section.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {section.rowKeys.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-1 pl-8 sm:pl-0">
                            {section.rowKeys.map((k) => (
                              <span
                                key={k}
                                className="inline-flex size-6 items-center justify-center rounded border bg-muted/50 font-mono text-xs font-medium text-muted-foreground"
                              >
                                {formatKeycapLabel(
                                  k,
                                  course.id === "touch-typing-fundamentals"
                                )}
                              </span>
                            ))}
                          </div>
                        ) : section.headerBadges && section.headerBadges.length > 0 ? (
                          <div className="flex flex-wrap items-center gap-1.5 pl-8 sm:pl-0">
                            {section.headerBadges.map((label) => (
                              <Badge
                                key={label}
                                variant="secondary"
                                className="text-xs font-normal"
                              >
                                {label}
                              </Badge>
                            ))}
                          </div>
                        ) : null}
                      </button>

                      {!isCollapsed && (
                        <div
                          id={`unit-lessons-${unitKey}`}
                          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5"
                        >
                          {section.lessons.map((lesson) => {
                            const stats = lessonProgress[lesson.id];
                            const isDone = (stats?.completions ?? 0) > 0;
                            const isRecommended = globalNextLesson?.id === lesson.id;
                            const compactCaps =
                              lesson.isRowReview || lesson.focusKeys.length > 4;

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
                                            {lesson.reviewLabel ?? "Row Review"}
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
                                            "inline-flex items-center justify-center rounded-md border font-mono font-semibold",
                                            compactCaps
                                              ? "size-6 text-xs bg-background"
                                              : "size-8 text-sm bg-muted/60 text-foreground"
                                          )}
                                        >
                                          {formatKeycapLabel(
                                            key,
                                            lesson.kind === "key-drill"
                                          )}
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
                                      {lesson.displayTags?.map((tag) => (
                                        <Badge
                                          key={tag}
                                          variant="secondary"
                                          className="text-[11px] font-normal"
                                        >
                                          {tag}
                                        </Badge>
                                      ))}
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
