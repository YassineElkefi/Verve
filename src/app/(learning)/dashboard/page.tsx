"use client";

import {
  BookOpen,
  Flame,
  Target,
  Zap,
  ArrowUpRight,
  Trophy,
  Clock3,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { DashboardWelcome } from "@/components/dashboard/dashboard-welcome";
import { StatCard } from "@/components/dashboard/stat-card";
import { LearningCard } from "@/components/dashboard/learning-card";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { germanA1Course } from "@/features/learning/data/german-a1";

export default function DashboardPage() {
  const { progress, isLoading } = useLearningProgress();

  const totalLessons = germanA1Course.units.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );

  const courseCompletions = progress.completedLessons.filter(
    (lesson) => lesson.courseId === germanA1Course.id,
  );

  const completedCount = courseCompletions.length;

  const coursePercentage =
    totalLessons > 0
      ? Math.round((completedCount / totalLessons) * 100)
      : 0;

  const streak = calculateLearningStreak(
    progress.completedLessons.map((lesson) => lesson.completedAt),
  );

  const recentLessons = [...progress.completedLessons]
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() -
        new Date(a.completedAt).getTime(),
    )
    .slice(0, 3);

  return (
    <AppShell>
      <div className="mx-auto max-w-[1250px] space-y-8">
        <DashboardWelcome />

        <section>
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
        </section>

        <LearningCard />

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
          <div className="verve-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Recent learning</h3>
                <p className="mt-1 text-xs text-muted">
                  Your latest completed lessons.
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
            ) : recentLessons.length > 0 ? (
              <div className="mt-5 divide-y divide-border">
                {recentLessons.map((lesson) => (
                  <div
                    key={`${lesson.courseId}-${lesson.lessonId}`}
                    className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <BookOpen size={18} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {formatLessonTitle(lesson.lessonId)}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {formatCompletionDate(lesson.completedAt)}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">
                        +{lesson.xpEarned} XP
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {lesson.score}/{lesson.totalQuestions} correct
                      </p>
                    </div>
                  </div>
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
                You've earned{" "}
                <strong className="text-foreground">
                  {progress.totalXp} XP
                </strong>{" "}
                so far. Keep learning!
              </p>
            </div>
          </div>
        </section>

        <section className="verve-card flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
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
        </section>

        <p className="pb-4 text-center text-xs text-muted">
          Keep going. Fluency is built one day at a time.
        </p>
      </div>
    </AppShell>
  );
}

function calculateLearningStreak(completionDates: string[]): number {
  if (completionDates.length === 0) return 0;

  const completedDays = new Set(
    completionDates.map((date) => {
      const parsed = new Date(date);

      return [
        parsed.getFullYear(),
        parsed.getMonth(),
        parsed.getDate(),
      ].join("-");
    }),
  );

  const today = new Date();
  const cursor = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );

  const todayKey = [
    cursor.getFullYear(),
    cursor.getMonth(),
    cursor.getDate(),
  ].join("-");

  // A streak remains active if the last lesson was completed yesterday.
  if (!completedDays.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;

  while (true) {
    const key = [
      cursor.getFullYear(),
      cursor.getMonth(),
      cursor.getDate(),
    ].join("-");

    if (!completedDays.has(key)) break;

    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function formatLessonTitle(lessonId: string): string {
  if (lessonId === "lesson-1") {
    return "Hallo! Greetings and introductions";
  }

  return lessonId.replaceAll("-", " ");
}

function formatCompletionDate(date: string): string {
  return new Date(date).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}