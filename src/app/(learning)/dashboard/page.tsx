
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

  const streak = isLoading
    ? 0
    : calculateLearningStreak(
        progress.activities.map((activity) => activity.occurredAt),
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
            <h2 className="text-sm font-bold">Your overview</h2>
            <span className="text-xs text-muted">All time</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total experience"
              value={isLoading ? "—" : `${progress.totalXp} XP`}
              description="Earned through completed lessons"
              icon={Zap}
              iconColor="#D99B25"
              iconBackground="#F5B94220"
            />

            <StatCard
              label="Learning streak"
              value={isLoading ? "—" : `${streak} days`}
              description={
                streak > 0
                  ? "Keep your learning momentum!"
                  : "Complete a lesson to start your streak"
              }
              icon={Flame}
              iconColor="#E87942"
              iconBackground="#E8794220"
            />

            <StatCard
              label="Lessons completed"
              value={isDashboardLoading ? "—" : String(completedCount)}
              description={
                !activeCourse.hasLoaded
                  ? "Loading your active course..."
                  : `${totalLessons} lessons in ${course.language} ${course.level}`
              }
              icon={BookOpen}
              iconColor="#398CE5"
              iconBackground="#398CE520"
            />

            <StatCard
              label="Course progress"
              value={isDashboardLoading ? "—" : `${coursePercentage}%`}
              description={
                !activeCourse.hasLoaded
                  ? "Loading your active course..."
                  : `${course.language} ${course.level} course`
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
                Your weekly goal
              </h2>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold capitalize text-primary">
                Focus: {preferences.learningFocus}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              {isLoading
                ? "Loading your progress..."
                : `${weeklyLessons} of ${preferences.weeklyLessonGoal} lessons completed this week`}
            </p>
          </div>
          <div className="w-full sm:max-w-xs">
            <div
              className="h-3 overflow-hidden rounded-full bg-background"
              role="progressbar"
              aria-label="Weekly lesson goal"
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
                  <h2 className="font-bold">Your vocabulary</h2>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Track how well you&apos;re remembering {course.language} vocabulary.
                </p>
              </div>

              <Link
                href="/vocabulary"
                className="flex items-center gap-1 text-sm font-semibold text-primary transition-opacity hover:opacity-75"
              >
                View vocabulary
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {isVocabularyLoading ? (
              <p className="text-sm text-muted">
                Loading vocabulary statistics...
              </p>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <VocabularyStat
                    label="Unlocked"
                    value={totalVocabulary}
                    description="Available expressions"
                  />

                  <VocabularyStat
                    label="New"
                    value={masteryStats.new}
                    description="Not reviewed yet"
                  />

                  <VocabularyStat
                    label="Learning"
                    value={masteryStats.learning}
                    description="Still practicing"
                  />

                  <VocabularyStat
                    label="Mastered"
                    value={masteryStats.mastered}
                    description="Strong recall"
                  />
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <Brain size={17} className="text-primary" />
                      Vocabulary mastery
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
                    {masteryStats.mastered} of {totalVocabulary} unlocked
                    expressions mastered.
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
                <h3 className="font-bold">Recent learning</h3>
                <p className="mt-1 text-xs text-muted">
                  Your latest lessons and vocabulary reviews.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Clock3 size={20} />
              </div>
            </div>

            {isDashboardLoading ? (
              <p className="mt-6 text-sm text-muted">
                Loading your learning activity...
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
                        {formatActivityTitle(activity)}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {formatCompletionDate(activity.occurredAt)}
                      </p>
                    </div>

                    {activity.type === "lesson_completed" ? (
                      <div className="text-right">
                        <p className="text-sm font-bold text-primary">
                          +{activity.xpEarned} XP
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          {activity.score}/{activity.totalQuestions} correct
                        </p>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-muted">
                        Vocabulary review
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center">
                <BookOpen size={28} className="mx-auto text-muted" />
                <p className="mt-3 text-sm font-semibold">
                  Your journey starts here
                </p>
                <p className="mt-1 text-xs text-muted">
                  Complete your first lesson to see your activity.
                </p>
                <Link
                  href={`/learn/${course.id}/lesson-1`}
                  className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-90"
                >
                  Start your first lesson
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <div className="verve-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Your course progress</h3>
                <p className="mt-1 text-xs text-muted">
                  {!activeCourse.hasLoaded
                    ? "Loading active course..."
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
                    ? `— / ${totalLessons} lessons`
                    : `${completedCount} / ${totalLessons} lessons`}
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
                  ? "Loading your course progress..."
                  : completedCount === 0
                ? `Start your first lesson and begin building your ${course.language} skills.`
                  : completedCount === totalLessons
                    ? "Congratulations! You've completed this course."
                    : "Every lesson brings you one step closer to your goal."}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-xl bg-primary/5 p-4">
              <Trophy size={19} className="shrink-0 text-primary" />
              <p className="text-xs leading-5 text-muted">
                You&apos;ve earned{" "}
                <strong className="text-foreground">
                  {progress.totalXp} XP
                </strong>{" "}
                so far. Keep learning!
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
              <h3 className="font-bold">Your achievements</h3>
              <p className="mt-1 text-xs text-muted">
                {unlockedAchievements} of {achievements.length} milestones earned. Keep collecting them.
              </p>
            </div>
          </div>

          <Link
            href="/achievements"
            className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
          >
            View achievements
            <ArrowUpRight size={17} />
          </Link>
        </motion.section>

        <p className="pb-4 text-center text-xs text-muted">
          Keep going. Fluency is built one day at a time.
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

function formatActivityTitle(activity: LearningActivity): string {
  if (activity.type === "lesson_completed") {
    return formatLessonTitle(activity.courseId, activity.lessonId);
  }

  const vocabulary = allRegisteredVocabulary.find(
    (item) => item.id === activity.vocabularyId,
  );

  return vocabulary ? `Reviewed ${vocabulary.term}` : "Reviewed vocabulary";
}

function formatCompletionDate(date: string): string {
  return new Date(date).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}