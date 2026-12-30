import { useCallback, useEffect, useState } from "react";
import {
  BookOpen,
  Keyboard,
  Moon,
  Settings,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CourseView } from "@/components/CourseView";
import { DynamicPracticeView } from "@/components/DynamicPracticeView";
import {
  TypingStage,
  type SessionCompletionData,
} from "@/components/TypingStage";
import {
  generateLessonText,
  getCourseById,
  getLessonKeyboardFeatures,
  getNextLesson,
  type CourseLesson,
} from "@/lib/curriculum";
import {
  applySessionToProgress,
  clearProgress,
  loadProgress,
  saveProgress,
  type PersistedProgress,
} from "@/lib/storage";
import {
  generateDynamicExercise,
  type DynamicExercise,
  type DynamicExerciseConfig,
  type DynamicPracticeMode,
} from "@/lib/weakness";

type ActiveTab = "course" | "dynamic";

type ActiveSession =
  | {
      mode: "course";
      lesson: CourseLesson;
      variation: number;
      text: string;
    }
  | {
      mode: "dynamic";
      config: DynamicExerciseConfig;
      exercise: DynamicExercise;
    };

const THEME_STORAGE_KEY = "keycoach_theme";
const SETTINGS_STORAGE_KEY = "keycoach_settings_v1";

interface KeyboardSettings {
  showKeyboard: boolean;
  showFingerColors: boolean;
  enforceOppositeShift: boolean;
}

function loadKeyboardSettings(): KeyboardSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) {
      return {
        showKeyboard: true,
        showFingerColors: true,
        enforceOppositeShift: true,
      };
    }
    const parsed = JSON.parse(raw) as Partial<KeyboardSettings>;
    return {
      showKeyboard: parsed.showKeyboard ?? true,
      showFingerColors: parsed.showFingerColors ?? true,
      enforceOppositeShift: parsed.enforceOppositeShift ?? true,
    };
  } catch {
    return {
      showKeyboard: true,
      showFingerColors: true,
      enforceOppositeShift: true,
    };
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("course");
  const [dynamicMode, setDynamicMode] = useState<DynamicPracticeMode>("keys");
  const [progress, setProgress] = useState<PersistedProgress>(() => loadProgress());
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [keyboardSettings, setKeyboardSettings] = useState<KeyboardSettings>(() =>
    loadKeyboardSettings()
  );
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(keyboardSettings)
      );
    } catch {
      // Ignore storage errors
    }
  }, [keyboardSettings]);

  const activeSessionKey =
    activeSession === null
      ? "home"
      : activeSession.mode === "course"
        ? `course:${activeSession.lesson.id}:${activeSession.variation}`
        : `dynamic:${activeSession.exercise.id}`;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeSessionKey]);

  const startCourseLesson = useCallback((lesson: CourseLesson, variation = 0) => {
    setActiveTab("course");
    setActiveSession({
      mode: "course",
      lesson,
      variation,
      text: generateLessonText(lesson, variation),
    });
  }, []);

  const startDynamicDrill = useCallback(
    (
      config: DynamicExerciseConfig,
      currentKeyStats = progress.keyStats,
      currentBigramStats = progress.bigramStats,
      currentWordStats = progress.wordStats
    ) => {
      const exercise = generateDynamicExercise(
        currentKeyStats,
        config,
        currentBigramStats,
        currentWordStats
      );
      setActiveTab("dynamic");
      setDynamicMode(config.mode);
      setActiveSession({
        mode: "dynamic",
        config,
        exercise,
      });
    },
    [progress.keyStats, progress.bigramStats, progress.wordStats]
  );

  const handleSessionComplete = useCallback(
    (data: SessionCompletionData) => {
      if (!activeSession) return;

      setProgress((prev) => {
        const next = applySessionToProgress(prev, {
          mode: activeSession.mode,
          dynamicMode:
            activeSession.mode === "dynamic"
              ? activeSession.exercise.mode
              : undefined,
          label:
            activeSession.mode === "course"
              ? activeSession.lesson.title
              : activeSession.exercise.title,
          lessonId:
            activeSession.mode === "course" ? activeSession.lesson.id : undefined,
          wpm: data.wpm,
          accuracy: data.accuracy,
          charsTyped: data.charsTyped,
          errors: data.errors,
          durationMs: data.durationMs,
          samples: data.samples,
        });
        saveProgress(next);
        return next;
      });
    },
    [activeSession]
  );

  const handleRestartActive = useCallback(
    (newVariation = false) => {
      if (!activeSession) return;
      if (activeSession.mode === "course") {
        const nextVariation = newVariation
          ? activeSession.variation + 1
          : activeSession.variation;
        setActiveSession({
          mode: "course",
          lesson: activeSession.lesson,
          variation: nextVariation,
          text: generateLessonText(activeSession.lesson, nextVariation),
        });
      } else {
        if (!newVariation) return;
        const nextConfig = { ...activeSession.config, seed: Date.now() };
        const exercise = generateDynamicExercise(
          progress.keyStats,
          nextConfig,
          progress.bigramStats,
          progress.wordStats
        );
        setActiveSession({
          mode: "dynamic",
          config: nextConfig,
          exercise,
        });
      }
    },
    [activeSession, progress.keyStats, progress.bigramStats, progress.wordStats]
  );

  const handleResetAll = () => {
    const fresh = clearProgress();
    setProgress(fresh);
    setActiveSession(null);
    setResetDialogOpen(false);
  };

  const nextCourseLesson =
    activeSession?.mode === "course"
      ? getNextLesson(activeSession.lesson.id)
      : undefined;

  const activeCourse =
    activeSession?.mode === "course"
      ? getCourseById(activeSession.lesson.courseId)
      : undefined;

  const nextCourse =
    nextCourseLesson &&
    activeSession?.mode === "course" &&
    nextCourseLesson.courseId !== activeSession.lesson.courseId
      ? getCourseById(nextCourseLesson.courseId)
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveSession(null)}
            className="flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
              <Keyboard className="size-4" />
            </span>
            <span className="font-semibold tracking-tight text-base leading-none">
              KeyCoach
            </span>
          </button>

          <div className="flex items-center gap-1.5">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>

            <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Settings"
                  title="Settings"
                >
                  <Settings className="size-4 text-muted-foreground" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Settings</DialogTitle>
                  <DialogDescription>
                    Customize your typing display preferences.
                  </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-2">
                  <label
                    htmlFor="setting-show-keyboard"
                    className="flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">Show On-Screen Keyboard</span>
                      <span className="text-xs text-muted-foreground">
                        Display the visual keyboard guide beneath exercises.
                      </span>
                    </div>
                    <Switch
                      id="setting-show-keyboard"
                      checked={keyboardSettings.showKeyboard}
                      onCheckedChange={(checked) =>
                        setKeyboardSettings((prev) => ({
                          ...prev,
                          showKeyboard: checked,
                        }))
                      }
                    />
                  </label>

                  <label
                    htmlFor="setting-finger-colors"
                    className="flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">Finger Color Zones</span>
                      <span className="text-xs text-muted-foreground">
                        Color-code keys by their assigned touch-typing finger.
                      </span>
                    </div>
                    <Switch
                      id="setting-finger-colors"
                      checked={keyboardSettings.showFingerColors}
                      disabled={!keyboardSettings.showKeyboard}
                      onCheckedChange={(checked) =>
                        setKeyboardSettings((prev) => ({
                          ...prev,
                          showFingerColors: checked,
                        }))
                      }
                    />
                  </label>

                  <label
                    htmlFor="setting-opposite-shift"
                    className="flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        Require Opposite Shift
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Enforce Right Shift for left-hand keys and Left Shift for
                        right-hand keys.
                      </span>
                    </div>
                    <Switch
                      id="setting-opposite-shift"
                      checked={keyboardSettings.enforceOppositeShift}
                      onCheckedChange={(checked) =>
                        setKeyboardSettings((prev) => ({
                          ...prev,
                          enforceOppositeShift: checked,
                        }))
                      }
                    />
                  </label>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Reset progress"
                  title="Reset progress"
                >
                  <Trash2 className="size-4 text-muted-foreground" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Reset all progress?</DialogTitle>
                  <DialogDescription>
                    This clears all completed course lessons, session history, and
                    per-key, combination, and word weakness statistics stored in your
                    browser. This cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setResetDialogOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button variant="destructive" onClick={handleResetAll}>
                    Reset Progress
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {activeSession ? (
          activeSession.mode === "course" ? (
            <TypingStage
              mode="course"
              title={`Lesson ${activeSession.lesson.order}: ${activeSession.lesson.title}`}
              subtitle={activeSession.lesson.subtitle}
              badgeLabel={
                activeSession.lesson.isRowReview
                  ? activeSession.lesson.reviewLabel ?? "Row Review"
                  : activeCourse?.title ?? "Course Lesson"
              }
              focusKeys={activeSession.lesson.focusKeys}
              tip={activeSession.lesson.tip}
              text={activeSession.text}
              showKeyboard={keyboardSettings.showKeyboard}
              showFingerColors={keyboardSettings.showFingerColors}
              enforceOppositeShift={keyboardSettings.enforceOppositeShift}
              keyboardFeatures={getLessonKeyboardFeatures(
                activeSession.lesson,
                activeSession.text
              )}
              onComplete={handleSessionComplete}
              onBack={() => setActiveSession(null)}
              onRestart={handleRestartActive}
              nextActionLabel={
                nextCourseLesson
                  ? nextCourse
                    ? `Next Course: ${nextCourse.title}`
                    : `Next: ${nextCourseLesson.title}`
                  : "Explore Dynamic Practice"
              }
              onNextAction={() => {
                if (nextCourseLesson) {
                  startCourseLesson(nextCourseLesson, 0);
                } else {
                  setActiveSession(null);
                  setActiveTab("dynamic");
                }
              }}
            />
          ) : (
            <TypingStage
              mode="dynamic"
              title={activeSession.exercise.title}
              subtitle={
                activeSession.exercise.isBaseline
                  ? activeSession.exercise.subtitle
                  : undefined
              }
              badgeLabel={
                activeSession.exercise.isBaseline
                  ? activeSession.exercise.mode === "keys"
                    ? "Diagnostic"
                    : "Word Diagnostic"
                  : undefined
              }
              focusKeys={activeSession.exercise.targetKeys}
              targetBigrams={activeSession.exercise.targetBigrams}
              targetWords={activeSession.exercise.targetWords}
              tip={
                activeSession.exercise.mode === "bigrams"
                  ? "Highlighted pairs show your targeted 2-key transitions. Focus on smooth, accurate flow across each combination."
                  : activeSession.exercise.mode === "words"
                    ? "Type naturally and cleanly. Every completed word updates your per-word accuracy and WPM profile."
                    : "Focus on clean first-try accuracy. Every completion recalibrates your weakest keys."
              }
              text={activeSession.exercise.text}
              showKeyboard={keyboardSettings.showKeyboard}
              showFingerColors={keyboardSettings.showFingerColors}
              onComplete={handleSessionComplete}
              onBack={() => setActiveSession(null)}
              onRestart={handleRestartActive}
              nextActionLabel={
                activeSession.exercise.mode === "keys"
                  ? "Next Curated Key Drill"
                  : "Next Curated Word Drill"
              }
              onNextAction={() =>
                startDynamicDrill(
                  { ...activeSession.config, seed: Date.now() },
                  progress.keyStats,
                  progress.bigramStats,
                  progress.wordStats
                )
              }
            />
          )
        ) : (
          <Tabs
            value={activeTab}
            onValueChange={(val) => setActiveTab(val as ActiveTab)}
            className="gap-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <TabsList className="h-10">
                <TabsTrigger value="course" className="px-4">
                  <BookOpen className="size-4" />
                  Course
                </TabsTrigger>
                <TabsTrigger value="dynamic" className="px-4">
                  <Sparkles className="size-4" />
                  Dynamic Practice
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="course">
              <CourseView
                lessonProgress={progress.lessons}
                onSelectLesson={(lesson) => startCourseLesson(lesson, 0)}
              />
            </TabsContent>

            <TabsContent value="dynamic">
              <DynamicPracticeView
                activeMode={dynamicMode}
                onModeChange={setDynamicMode}
                keyStats={progress.keyStats}
                bigramStats={progress.bigramStats}
                wordStats={progress.wordStats}
                recentSessions={progress.recentSessions}
                dynamicSessionsCompleted={progress.dynamicSessionsCompleted}
                onStartDynamic={(cfg) => startDynamicDrill(cfg)}
                onGoToCourse={() => setActiveTab("course")}
              />
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
}

export default App;
