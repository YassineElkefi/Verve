
"use client";

import {
  BookOpen,
  Flame,
  Target,
  Zap,
  ArrowUpRight,
  Trophy,
  Clock3,
  Languages,
  Brain,
} from "lucide-react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import { useLocale } from "@/providers/locale-provider";
import { DashboardWelcome } from "@/components/dashboard/dashboard-welcome";
import { StatCard } from "@/components/dashboard/stat-card";
import { LearningCard } from "@/components/dashboard/learning-card";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useAchievements } from "@/features/gamification/hooks/use-achievements";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { getWeeklyLessonCount } from "@/features/progress/lib/weekly-progress";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  getAllRegisteredVocabulary,
  getCurriculumLessons,
} from "@/features/learning/data/course-registry";
import type { LearningActivity } from "@/features/progress/types/progress";
import {
  calculateLearningStreak,
  getCourseProgress,
  getRecentActivities,
} from "@/features/progress/lib/progress-metrics";

const allRegisteredVocabulary = getAllRegisteredVocabulary();

export default function DashboardPage() {
  const shouldReduceMotion = useReducedMotion();
  const { t, locale } = useLocale();
  const { progress, isLoading } = useLearningProgress();
  const { preferences } = useUserPreferences();
  const { achievements } = useAchievements();
  const activeCourse = useActiveCourse();
  const course = activeCourse.course;
  const isDashboardLoading = isLoading || !activeCourse.hasLoaded;

  const {
    masteryStats,
    totalVocabulary,
    isLoading: isVocabularyLoading,
    currentTime,
  } = useVocabularyReview(activeCourse.activeCourseId);

  const totalLessons = course.units.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );

  const courseProgress = getCourseProgress(
    progress.completedLessons,
    course.id,
    totalLessons,
  );
  const completedCount = courseProgress.completedCount;
  const coursePercentage = courseProgress.percentage;

  const streak =
    isLoading || !currentTime
      ? 0
      : calculateLearningStreak(
          progress.activities.map((activity) => activity.occurredAt),
          new Date(currentTime),
        );

  const recentActivities = getRecentActivities(
    progress.activities.filter((activity) =>
      activity.type === "lesson_completed"
        ? activity.courseId === course.id
        : activity.vocabularyId.startsWith(`${course.id}-`),
    ),
    3,
  );
  const weeklyLessons = getWeeklyLessonCount(
    progress.completedLessons,
    new Date(currentTime),
  );
  const unlockedAchievements = achievements.filter(
    (achievement) => achievement.unlockedAt,
  ).length;

  const masteredPercentage =
    totalVocabulary > 0
      ? Math.round((masteryStats.mastered / totalVocabulary) * 100)
      : 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1250px] space-y-8">
        <DashboardWelcome
          course={course}
          isCourseLoading={!activeCourse.hasLoaded}
        />

        <ActiveCourseSwitcher
          activeCourseId={activeCourse.activeCourseId}
          isLoading={activeCourse.isLoading}
          hasLoaded={activeCourse.hasLoaded}
          isSaving={activeCourse.isSaving}
          error={activeCourse.error}
          onChange={(courseId) => void activeCourse.selectCourse(courseId)}
        />

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold">{t("dashboard.overview")}</h2>
            <span className="text-xs text-muted">{t("dashboard.allTime")}</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label={t("dashboard.totalExperience")}
              value={isLoading ? "—" : t("common.xp", { count: progress.totalXp })}
              description={t("dashboard.earnedThroughLessons")}
              icon={Zap}
              iconColor="#D99B25"
              iconBackground="#F5B94220"
            />

            <StatCard
              label={t("dashboard.learningStreak")}
              value={isLoading ? "—" : t("dashboard.streakDays", { count: streak })}
              description={
                streak > 0
                  ? t("dashboard.keepMomentum")
                  : t("dashboard.startStreak")
              }
              icon={Flame}
              iconColor="#E87942"
              iconBackground="#E8794220"
            />

            <StatCard
              label={t("dashboard.lessonsCompleted")}
              value={isDashboardLoading ? "—" : String(completedCount)}
              description={
                !activeCourse.hasLoaded
                  ? t("dashboard.loadingCourse")
                  : t("dashboard.courseLessonCount", {
                      count: totalLessons,
                      language: course.language,
                      level: course.level,
                    })
              }
              icon={BookOpen}
              iconColor="#398CE5"
              iconBackground="#398CE520"
            />

            <StatCard
              label={t("dashboard.courseProgress")}
              value={isDashboardLoading ? "—" : `${coursePercentage}%`}
              description={
                !activeCourse.hasLoaded
                  ? t("dashboard.loadingCourse")
                  : t("dashboard.courseLabel", {
                      language: course.language,
                      level: course.level,
                    })
              }
              icon={Target}
              iconColor="#10B981"
              iconBackground="#10B98120"
            />
          </div>
        </motion.section>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
          className="verve-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          aria-labelledby="weekly-goal-heading"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="weekly-goal-heading" className="font-bold">
                {t("dashboard.weeklyGoal")}
              </h2>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold capitalize text-primary">
                {t("dashboard.focus", {
                  focus: t(
                    preferences.learningFocus === "balanced"
                      ? "settings.focusBalanced"
                      : preferences.learningFocus === "lessons"
                        ? "settings.focusLessons"
                        : "settings.focusVocabulary",
                  ),
                })}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              {isLoading
                ? t("common.loading")
                : t("dashboard.weeklyLessons", {
                    completed: weeklyLessons,
                    goal: preferences.weeklyLessonGoal,
                  })}
            </p>
          </div>
          <div className="w-full sm:max-w-xs">
            <div
              className="h-3 overflow-hidden rounded-full bg-background"
              role="progressbar"
              aria-label={t("dashboard.weeklyGoalAria")}
              aria-valuemin={0}
              aria-valuemax={preferences.weeklyLessonGoal}
              aria-valuenow={
                isLoading
                  ? 0
                  : Math.min(weeklyLessons, preferences.weeklyLessonGoal)
              }
            >
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-500"
                style={{
                  width: `${
                    isLoading
                      ? 0
                      : Math.min(
                          100,
                          (weeklyLessons / preferences.weeklyLessonGoal) * 100,
                        )
                  }%`,
                }}
              />
            </div>
          </div>
        </motion.section>

        {activeCourse.hasLoaded && <LearningCard course={course} />}

        {activeCourse.hasLoaded && (
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
            className="verve-card space-y-6 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Languages size={19} className="text-primary" />
                  <h2 className="font-bold">{t("dashboard.yourVocabulary")}</h2>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {t("dashboard.trackVocabulary", { language: course.language })}
                </p>
              </div>

              <Link
                href="/vocabulary"
                className="flex items-center gap-1 text-sm font-semibold text-primary transition-opacity hover:opacity-75"
              >
                {t("dashboard.viewVocabulary")}
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {isVocabularyLoading ? (
              <p className="text-sm text-muted">
                {t("dashboard.loadingVocabulary")}
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <VocabularyStat
                    label={t("dashboard.unlocked")}
                    value={totalVocabulary}
                    description={t("dashboard.availableExpressions")}
                  />

                  <VocabularyStat
                    label={t("dashboard.new")}
                    value={masteryStats.new}
                    description={t("dashboard.notReviewed")}
                  />

                  <VocabularyStat
                    label={t("dashboard.learning")}
                    value={masteryStats.learning}
                    description={t("dashboard.stillPracticing")}
                  />

                  <VocabularyStat
                    label={t("dashboard.mastered")}
                    value={masteryStats.mastered}
                    description={t("dashboard.strongRecall")}
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Brain size={17} className="text-primary" />
                      {t("dashboard.vocabularyMastery")}
                    </div>

                    <span className="text-sm font-bold">
                      {masteredPercentage}%
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-background">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-500"
                      style={{ width: `${masteredPercentage}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-muted">
                    {t("dashboard.masteredOf", {
                      mastered: masteryStats.mastered,
                      total: totalVocabulary,
                    })}
                  </p>
                </div>
              </>
            )}
          </motion.section>
        )}

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
          className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]"
        >
          <div className="verve-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">{t("dashboard.recentLearning")}</h3>
                <p className="mt-1 text-xs text-muted">
                  {t("dashboard.recentLearningBody")}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock3 size={20} />
              </div>
            </div>

            {isDashboardLoading ? (
              <p className="mt-6 text-sm text-muted">
                {t("dashboard.loadingActivity")}
              </p>
            ) : recentActivities.length > 0 ? (
              <div className="mt-5 divide-y divide-border">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.25,
                      delay: shouldReduceMotion ? 0 : index * 0.05,
                    }}
                    className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <BookOpen size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {formatActivityTitle(activity, t)}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {formatCompletionDate(activity.occurredAt, locale)}
                      </p>
                    </div>

                    {activity.type === "lesson_completed" ? (
                      <div className="text-end">
                        <p className="text-sm font-bold text-primary">
                          +{t("common.xp", { count: activity.xpEarned })}
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {t("placement.correctOf", {
                            correct: activity.score,
                            total: activity.totalQuestions,
                          })}
                        </p>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-muted">
                        {t("dashboard.reviewedVocabulary")}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center">
                <BookOpen size={28} className="mx-auto text-muted" />
                <p className="mt-3 text-sm font-semibold">
                  {t("dashboard.journeyStartsHere")}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {t("dashboard.firstLessonPrompt")}
                </p>
                <Link
                  href={`/learn/${course.id}/lesson-1`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-90"
                >
                  {t("dashboard.startFirstLesson")}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <div className="verve-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">{t("dashboard.yourCourseProgress")}</h3>
                <p className="mt-1 text-xs text-muted">
                  {!activeCourse.hasLoaded
                    ? t("dashboard.loadingActiveCourse")
                    : `${course.language} · CEFR ${course.level}`}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target size={20} />
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold">
                  {isDashboardLoading ? "—" : `${coursePercentage}%`}
                </span>
                <span className="text-xs text-muted">
                  {isDashboardLoading
                    ? `— / ${t("common.lessons", { count: totalLessons })}`
                    : `${completedCount} / ${t("common.lessons", { count: totalLessons })}`}
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{
                    width: `${isDashboardLoading ? 0 : coursePercentage}%`,
                  }}
                />
              </div>

              <p className="mt-4 text-xs leading-5 text-muted">
                {isDashboardLoading
                  ? t("dashboard.loadingCourseProgress")
                  : completedCount === 0
                ? t("dashboard.startBuilding", { language: course.language })
                  : completedCount === totalLessons
                    ? t("dashboard.courseDone")
                    : t("dashboard.oneStepCloser")}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-xl bg-primary/5 p-4">
              <Trophy size={19} className="shrink-0 text-primary" />
              <p className="text-xs leading-5 text-muted">
                {t("dashboard.earnedSoFar", {
                  xp: t("common.xp", { count: progress.totalXp }),
                })}
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className="verve-card flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <Trophy size={24} />
            </div>

            <div>
              <h3 className="font-bold">{t("dashboard.yourAchievements")}</h3>
              <p className="mt-1 text-xs text-muted">
                {t("dashboard.milestonesEarned", {
                  unlocked: unlockedAchievements,
                  total: achievements.length,
                })}
              </p>
            </div>
          </div>

          <Link
            href="/achievements"
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
          >
            {t("dashboard.viewAchievements")}
            <ArrowUpRight size={17} />
          </Link>
        </motion.section>

        <p className="pb-4 text-center text-xs text-muted">
          {t("dashboard.footer")}
        </p>
      </div>
    </AppShell>
  );
}

function VocabularyStat({
  label,
  value,
  description,
}: {
  label: string;
  value: number;
  description: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      className="rounded-xl border border-border bg-background p-4"
    >
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted">{description}</p>
    </motion.div>
  );
}

function formatLessonTitle(courseId: string, lessonId: string): string {
  const lesson = getCurriculumLessons(courseId).find(
    (item) => item.id === lessonId,
  );
  return lesson?.title ?? lessonId.replaceAll("-", " ");
}

function formatActivityTitle(
  activity: LearningActivity,
  t: (key: "dashboard.reviewedTerm" | "dashboard.reviewedVocabulary", params?: { term: string }) => string,
): string {
  if (activity.type === "lesson_completed") {
    return formatLessonTitle(activity.courseId, activity.lessonId);
  }

  const vocabulary = allRegisteredVocabulary.find(
    (item) => item.id === activity.vocabularyId,
  );

  return vocabulary
    ? t("dashboard.reviewedTerm", { term: vocabulary.term })
    : t("dashboard.reviewedVocabulary");
}

function formatCompletionDate(date: string, locale: string): string {
  return new Date(date).toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}