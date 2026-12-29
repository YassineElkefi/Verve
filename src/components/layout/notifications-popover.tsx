"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  BookOpen,
  CheckCheck,
  ClipboardCheck,
  Flame,
  PenLine,
  Target,
  Trophy,
} from "lucide-react";

import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { calculateLearningStreak } from "@/features/progress/lib/progress-metrics";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import {
  getCountryForCourse,
  getCourseLanguageSlug,
} from "@/features/learning/data/countries";

interface ReminderItem {
  id: string;
  title: string;
  body: string;
  href: string;
  icon: typeof Bell;
  tone: "primary" | "amber" | "blue" | "emerald";
}

const READ_STORAGE_KEY = "verve-read-notifications";

function getLocalDayKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function getStartOfWeekTimestamp(now: Date): number {
  const start = new Date(now);
  const day = start.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + diff);
  start.setHours(0, 0, 0, 0);
  return start.getTime();
}

function loadReadIds(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? new Set(parsed.filter((item): item is string => typeof item === "string"))
      : new Set();
  } catch {
    return new Set();
  }
}

function persistReadIds(ids: Set<string>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify([...ids].slice(-50)));
  } catch {
    // Ignore storage quota errors.
  }
}

const toneClasses: Record<ReminderItem["tone"], string> = {
  primary: "bg-primary/10 text-primary",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-300",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
};

export function NotificationsPopover() {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const shouldReduceMotion = useReducedMotion();
  const { preferences } = useUserPreferences();
  const { progress } = useLearningProgress();
  const { dueVocabulary, currentTime } = useVocabularyReview(
    preferences.activeCourseId,
  );

  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(() => loadReadIds());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const reminders = useMemo<ReminderItem[]>(() => {
    if (!currentTime) return [];
    const items: ReminderItem[] = [];
    const now = new Date(currentTime);
    const todayKey = getLocalDayKey(now);
    const activeCountry = getCountryForCourse(preferences.activeCourseId);
    const activeSlug = getCourseLanguageSlug(preferences.activeCourseId);

    // 1. Vocabulary due for spaced-repetition review
    if (dueVocabulary.length > 0) {
      items.push({
        id: `due-vocab-${todayKey}-${dueVocabulary.length}`,
        title: t("notifications.vocabDueTitle", { count: dueVocabulary.length }),
        body: t("notifications.vocabDueBody"),
        href: "/revision",
        icon: BookOpen,
        tone: "blue",
      });
    }

    // 2. Daily streak status
    const activityDates = progress.activities.map((item) => item.occurredAt);
    const streak = calculateLearningStreak(activityDates, now);
    const practicedToday = activityDates.some((dateStr) => {
      const d = new Date(dateStr);
      return Number.isFinite(d.getTime()) && getLocalDayKey(d) === todayKey;
    });
    if (streak > 0 && !practicedToday) {
      items.push({
        id: `streak-keep-${todayKey}`,
        title: t("notifications.streakKeepTitle", { count: streak }),
        body: t("notifications.streakKeepBody"),
        href: "/courses",
        icon: Flame,
        tone: "amber",
      });
    } else if (streak === 0) {
      items.push({
        id: `streak-start-${todayKey}`,
        title: t("notifications.streakStartTitle"),
        body: t("notifications.streakStartBody"),
        href: "/courses",
        icon: Flame,
        tone: "amber",
      });
    }

    // 3. Weekly lesson goal progress
    const weekStart = getStartOfWeekTimestamp(now);
    const weeklyLessons = progress.completedLessons.filter(
      (lesson) => new Date(lesson.completedAt).getTime() >= weekStart,
    ).length;
    const goal = preferences.weeklyLessonGoal;
    if (weeklyLessons >= goal) {
      items.push({
        id: `weekly-goal-hit-${weekStart}`,
        title: t("notifications.goalReachedTitle"),
        body: t("notifications.goalReachedBody", { count: weeklyLessons, goal }),
        href: "/progress",
        icon: Trophy,
        tone: "emerald",
      });
    } else {
      const remaining = goal - weeklyLessons;
      items.push({
        id: `weekly-goal-${weekStart}-${remaining}`,
        title: t("notifications.goalProgressTitle", { count: remaining }),
        body: t("notifications.goalProgressBody", {
          completed: weeklyLessons,
          goal,
        }),
        href: "/courses",
        icon: Target,
        tone: "primary",
      });
    }

    // 4. Placement test suggestion for active language
    if (activeSlug && !preferences.placedLevels[activeSlug]) {
      items.push({
        id: `placement-${activeSlug}`,
        title: t("notifications.placementTitle", {
          language: activeCountry?.language ?? "your language",
        }),
        body: t("notifications.placementBody"),
        href: "/placement-test",
        icon: ClipboardCheck,
        tone: "primary",
      });
    }

    // 5. Verbs & tenses drill reminder
    items.push({
      id: `verbs-drill-${todayKey}`,
      title: t("notifications.verbsTitle"),
      body: t("notifications.verbsBody", {
        language: activeCountry?.language ?? "your language",
      }),
      href: "/verbs",
      icon: PenLine,
      tone: "emerald",
    });

    return items;
  }, [
    currentTime,
    dueVocabulary.length,
    preferences.activeCourseId,
    preferences.placedLevels,
    preferences.weeklyLessonGoal,
    progress.activities,
    progress.completedLessons,
    t,
  ]);

  const unreadCount = reminders.filter((item) => !readIds.has(item.id)).length;

  function markAllRead() {
    play("tap");
    const next = new Set(readIds);
    for (const item of reminders) next.add(item.id);
    setReadIds(next);
    persistReadIds(next);
  }

  function markOneRead(id: string) {
    if (readIds.has(id)) return;
    const next = new Set(readIds);
    next.add(id);
    setReadIds(next);
    persistReadIds(next);
  }

  return (
    <div ref={containerRef} className="relative">
      <motion.button
        type="button"
        onClick={() => {
          play("tap");
          setOpen((prev) => !prev);
        }}
        aria-label={t("nav.notifications")}
        aria-expanded={open}
        aria-haspopup="dialog"
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition ${
          open
            ? "border-primary bg-primary/10 text-primary"
            : "border-border text-muted hover:bg-background hover:text-foreground"
        }`}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute end-1.5 top-1.5 flex h-2.5 w-2.5 rounded-full border-2 border-surface bg-primary"
          />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t("notifications.title")}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            className="absolute end-0 top-12 z-50 w-80 overflow-hidden rounded-2xl border border-border bg-surface shadow-xl sm:w-96"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold">{t("notifications.title")}</h3>
                {unreadCount > 0 && (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                    {unreadCount}
                  </span>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-primary transition hover:bg-primary/10"
                >
                  <CheckCheck size={13} />
                  {t("notifications.markAllRead")}
                </button>
              )}
            </div>

            <div className="max-h-96 divide-y divide-border overflow-y-auto">
              {reminders.map((item) => {
                const Icon = item.icon;
                const isUnread = !readIds.has(item.id);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      play("nav");
                      markOneRead(item.id);
                      setOpen(false);
                    }}
                    className={`flex items-start gap-3 px-4 py-3.5 transition hover:bg-background ${
                      isUnread ? "bg-primary/[0.03]" : ""
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${toneClasses[item.tone]}`}
                    >
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-xs font-bold text-foreground">
                          {item.title}
                        </p>
                        {isUnread && (
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-4 text-muted">
                        {item.body}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
