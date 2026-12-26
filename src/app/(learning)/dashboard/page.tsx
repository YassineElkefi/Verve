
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
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import { germanA1Course } from "@/features/learning/data/german-a1";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";
import type { LearningActivity } from "@/features/progress/types/progress";
import {
  calculateLearningStreak,
  getCourseProgress,
  getRecentActivities,
} from "@/features/progress/lib/progress-metrics";

export default function DashboardPage() {
  const shouldReduceMotion = useReducedMotion();
  const { progress, isLoading } = useLearningProgress();

  const {
    masteryStats,
    totalVocabulary,
    isLoading: isVocabularyLoading,
  } = useVocabularyReview();

  const totalLessons = germanA1Course.units.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );

  const courseProgress = getCourseProgress(
    progress.completedLessons,
    germanA1Course.id,
    totalLessons,
  );
  const completedCount = courseProgress.completedCount;
  const coursePercentage = courseProgress.percentage;

  const streak = isLoading
    ? 0
    : calculateLearningStreak(
        progress.activities.map((activity) => activity.occurredAt),
      );

  const recentActivities = getRecentActivities(progress.activities, 3);

  const masteredPercentage =
    totalVocabulary > 0
      ? Math.round((masteryStats.mastered / totalVocabulary) * 100)
      : 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1250px] space-y-8">
        <DashboardWelcome />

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
              value={isLoading ? "—" : String(completedCount)}
              description={`${totalLessons} lessons in German A1`}
              icon={BookOpen}
              iconColor="#398CE5"
              iconBackground="#398CE520"
            />

            <StatCard
              label="Course progress"
              value={isLoading ? "—" : `${coursePercentage}%`}
              description="German A1 course"
              icon={Target}
              iconColor="#10B981"
              iconBackground="#10B98120"
            />
          </div>
        </motion.section>

        <LearningCard />

        {/* Vocabulary mastery */}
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
                Track how well you&apos;re remembering German vocabulary.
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

            {isLoading ? (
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
              </div>
            )}
          </div>

          <div className="verve-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Your course progress</h3>
                <p className="mt-1 text-xs text-muted">
                  German A1 · Beginner
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target size={20} />
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-end justify-between">
                <span className="text-3xl font-bold">
                  {isLoading ? "—" : `${coursePercentage}%`}
                </span>
                <span className="text-xs text-muted">
                  {completedCount} / {totalLessons} lessons
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-primary transition-all duration-500"
                  style={{ width: `${coursePercentage}%` }}
                />
              </div>

              <p className="mt-4 text-xs leading-5 text-muted">
                {completedCount === 0
                  ? "Start your first lesson and begin building your German skills."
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
                Celebrate every milestone along your journey.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled
            className="flex cursor-not-allowed items-center gap-2 text-sm font-semibold text-muted"
          >
            Coming soon
            <ArrowUpRight size={17} />
          </button>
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

function formatLessonTitle(
  courseId: string,
  lessonId: string,
): string {
  if (courseId === germanA1Course.id) {
    for (const unit of germanA1Course.units) {
      const lesson = unit.lessons.find(
        (item) => item.id === lessonId,
      );

      if (lesson) return lesson.title;
    }
  }

  return lessonId.replaceAll("-", " ");
}

function formatActivityTitle(activity: LearningActivity): string {
  if (activity.type === "lesson_completed") {
    return formatLessonTitle(activity.courseId, activity.lessonId);
  }

  const vocabulary = germanA1Vocabulary.find(
    (item) => item.id === activity.vocabularyId,
  );

  return vocabulary ? `Reviewed ${vocabulary.german}` : "Reviewed vocabulary";
}

function formatCompletionDate(date: string): string {
  return new Date(date).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}