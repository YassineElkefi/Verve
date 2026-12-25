
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Flame,
  GraduationCap,
  Trophy,
  Zap,
  Languages,
  Brain,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { germanA1Course } from "@/features/learning/data/german-a1";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";

export default function ProgressPage() {
  const { progress, isLoading } = useLearningProgress();

  const {
    totalVocabulary,
    masteryStats,
    isLoading: isVocabularyLoading,
  } = useVocabularyReview();

  const isPageLoading = isLoading || isVocabularyLoading;

  const vocabularyMasteryPercentage =
    totalVocabulary > 0
      ? Math.round((masteryStats.mastered / totalVocabulary) * 100)
      : 0;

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

  const averageScore =
    courseCompletions.length > 0
      ? Math.round(
          courseCompletions.reduce(
            (total, lesson) =>
              total +
              (lesson.totalQuestions > 0
                ? (lesson.score / lesson.totalQuestions) * 100
                : 0),
            0,
          ) / courseCompletions.length,
        )
      : 0;

  const recentLessons = [...progress.completedLessons]
    .sort(
      (a, b) =>
        new Date(b.completedAt).getTime() -
        new Date(a.completedAt).getTime(),
    )
    .slice(0, 10);

  const streak = calculateLearningStreak(
    progress.completedLessons.map((lesson) => lesson.completedAt),
  );

  return (
    <AppShell>
      <div className="mx-auto max-w-[1150px] space-y-8">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-primary">
            <GraduationCap size={16} />
            YOUR JOURNEY
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Your progress
          </h1>

          <p className="mt-2 text-sm text-muted">
            Every lesson completed is another step towards fluency.
          </p>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <ProgressStat
            label="Total experience"
            value={isLoading ? "—" : `${progress.totalXp} XP`}
            description="Earned from your lessons"
            icon={Zap}
            color="text-amber-500"
            background="bg-amber-500/10"
          />

          <ProgressStat
            label="Lessons completed"
            value={isLoading ? "—" : String(progress.completedLessons.length)}
            description="Across all courses"
            icon={BookOpen}
            color="text-blue-500"
            background="bg-blue-500/10"
          />

          <ProgressStat
            label="Learning streak"
            value={isLoading ? "—" : `${streak} days`}
            description="Consecutive learning days"
            icon={Flame}
            color="text-orange-500"
            background="bg-orange-500/10"
          />

          <ProgressStat
            label="Average score"
            value={isLoading ? "—" : `${averageScore}%`}
            description="Across completed German A1 lessons"
            icon={Trophy}
            color="text-primary"
            background="bg-primary/10"
          />
        </section>

        <section className="verve-card p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <GraduationCap size={16} />
                ACTIVE COURSE
              </div>

              <h2 className="mt-3 text-lg font-bold">
                {germanA1Course.flag} {germanA1Course.title}
              </h2>

              <p className="mt-1 text-sm text-muted">
                German · CEFR {germanA1Course.level} · Beginner
              </p>
            </div>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/20"
            >
              View course
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-7">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-3xl font-bold">
                  {isLoading ? "—" : `${coursePercentage}%`}
                </p>
                <p className="mt-1 text-xs text-muted">Course completion</p>
              </div>

              <p className="text-xs text-muted">
                {isLoading
                  ? "Loading..."
                  : `${completedCount} of ${totalLessons} lessons`}
              </p>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-background">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{
                  width: `${isLoading ? 0 : coursePercentage}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {germanA1Course.units.map((unit, index) => {
              const completed = courseCompletions.filter((lesson) =>
                unit.lessons.some(
                  (courseLesson) => courseLesson.id === lesson.lessonId,
                ),
              ).length;

              const percentage =
                unit.lessons.length > 0
                  ? Math.round((completed / unit.lessons.length) * 100)
                  : 0;

              return (
                <div
                  key={unit.id}
                  className="rounded-xl bg-background p-3"
                >
                  <p className="text-[10px] font-bold tracking-wide text-muted">
                    UNIT {index + 1}
                  </p>

                  <p className="mt-2 truncate text-xs font-semibold">
                    {unit.title}
                  </p>

                  <p className="mt-2 text-sm font-bold text-primary">
                    {isLoading ? "—" : `${percentage}%`}
                  </p>

                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{
                        width: `${isLoading ? 0 : percentage}%`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-muted">
                    {isLoading
                      ? "Loading..."
                      : `${completed}/${unit.lessons.length} lessons`}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="verve-card p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Brain size={16} />
                VOCABULARY MASTERY
              </div>

              <h2 className="mt-3 text-lg font-bold">
                Build your vocabulary
              </h2>

              <p className="mt-1 text-sm text-muted">
                Track the words you've unlocked and how well you remember them.
              </p>
            </div>

            <Link
              href="/vocabulary"
              className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/20"
            >
              View vocabulary
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-7">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-3xl font-bold">
                  {isPageLoading ? "—" : `${vocabularyMasteryPercentage}%`}
                </p>
                <p className="mt-1 text-xs text-muted">
                  Vocabulary mastered
                </p>
              </div>

              <p className="text-xs text-muted">
                {isPageLoading
                  ? "Loading..."
                  : `${masteryStats.mastered} of ${totalVocabulary} words mastered`}
              </p>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-background">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{
                  width: `${isPageLoading ? 0 : vocabularyMasteryPercentage}%`,
                }}
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <VocabularyStat
              label="New"
              value={masteryStats.new}
              description="Not reviewed yet"
              icon={Languages}
              color="text-blue-500"
              background="bg-blue-500/10"
              loading={isPageLoading}
            />

            <VocabularyStat
              label="Learning"
              value={masteryStats.learning}
              description="Still being practiced"
              icon={Brain}
              color="text-amber-500"
              background="bg-amber-500/10"
              loading={isPageLoading}
            />

            <VocabularyStat
              label="Mastered"
              value={masteryStats.mastered}
              description="Strong recall"
              icon={CheckCircle2}
              color="text-emerald-500"
              background="bg-emerald-500/10"
              loading={isPageLoading}
            />
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-background px-4 py-3">
            <span className="text-xs font-medium text-muted">
              Total vocabulary unlocked
            </span>

            <span className="text-sm font-bold">
              {isPageLoading ? "—" : totalVocabulary}
            </span>
          </div>
        </section>

        <section className="verve-card p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CalendarDays size={20} />
            </div>

            <div>
              <h2 className="font-bold">Learning activity</h2>
              <p className="mt-1 text-xs text-muted">
                Your recently completed lessons.
              </p>
            </div>
          </div>

          {isLoading ? (
            <p className="mt-6 text-sm text-muted">
              Loading your activity...
            </p>
          ) : recentLessons.length > 0 ? (
            <div className="mt-5 divide-y divide-border">
              {recentLessons.map((lesson) => (
                <div
                  key={`${lesson.courseId}-${lesson.lessonId}`}
                  className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CheckCircle2 size={19} />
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
                Your activity will appear here
              </p>

              <p className="mt-1 text-xs text-muted">
                Complete your first lesson to start tracking your progress.
              </p>

              <Link
                href="/learn/german-a1/lesson-1"
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
              >
                Start your first lesson
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </section>

        <div className="rounded-2xl border border-dashed border-border p-5 text-center">
          <Trophy size={23} className="mx-auto text-primary" />

          <p className="mt-3 text-sm font-semibold">
            Keep building your skills.
          </p>

          <p className="mt-1 text-xs text-muted">
            Consistency matters more than speed. Every completed lesson counts.
          </p>
        </div>
      </div>
    </AppShell>
  );
}

function ProgressStat({
  label,
  value,
  description,
  icon: Icon,
  color,
  background,
}: {
  label: string;
  value: string;
  description: string;
  icon: React.ElementType;
  color: string;
  background: string;
}) {
  return (
    <div className="verve-card p-5">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${background} ${color}`}
      >
        <Icon size={20} />
      </div>

      <p className="mt-5 text-xs font-medium text-muted">{label}</p>

      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>

      <p className="mt-1 text-[11px] text-muted">{description}</p>
    </div>
  );
}

function VocabularyStat({
  label,
  value,
  description,
  icon: Icon,
  color,
  background,
  loading,
}: {
  label: string;
  value: number;
  description: string;
  icon: React.ElementType;
  color: string;
  background: string;
  loading: boolean;
}) {
  return (
    <div className="rounded-xl bg-background p-4">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-lg ${background} ${color}`}
      >
        <Icon size={18} />
      </div>

      <p className="mt-4 text-xs font-medium text-muted">{label}</p>

      <p className="mt-1 text-2xl font-bold">
        {loading ? "—" : value}
      </p>

      <p className="mt-1 text-[11px] text-muted">{description}</p>
    </div>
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

  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  const todayKey = [
    cursor.getFullYear(),
    cursor.getMonth(),
    cursor.getDate(),
  ].join("-");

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
