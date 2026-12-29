
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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

import {
  localizeCourseTitle,
  localizeLanguageName,
} from "@/features/learning/lib/localize-content";
import { AppShell } from "@/components/layout/app-shell";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  getAllRegisteredVocabulary,
  getCurriculumLessons,
} from "@/features/learning/data/course-registry";
import { useCefrLevelName, useLocale } from "@/providers/locale-provider";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import type { LearningActivity } from "@/features/progress/types/progress";
import {
  calculateLearningStreak,
  getCourseCompletions,
  getCourseProgress,
  getRecentActivities,
} from "@/features/progress/lib/progress-metrics";

const allRegisteredVocabulary = getAllRegisteredVocabulary();

export default function ProgressPage() {
  const { t, locale } = useLocale();
  const levelName = useCefrLevelName();
  const shouldReduceMotion = useReducedMotion();
  const { progress, isLoading } = useLearningProgress();
  const activeCourse = useActiveCourse();
  const course = activeCourse.course;

  const {
    totalVocabulary,
    masteryStats,
    isLoading: isVocabularyLoading,
    currentTime,
  } = useVocabularyReview(activeCourse.activeCourseId);

  const isPageLoading =
    isLoading ||
    !activeCourse.hasLoaded ||
    isVocabularyLoading;

  const vocabularyMasteryPercentage =
    totalVocabulary > 0
      ? Math.round((masteryStats.mastered / totalVocabulary) * 100)
      : 0;

  const totalLessons = course.units.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );

  const courseCompletions = getCourseCompletions(
    progress.completedLessons,
    course.id,
  );
  const courseProgress = getCourseProgress(
    progress.completedLessons,
    course.id,
    totalLessons,
  );
  const completedCount = courseProgress.completedCount;
  const coursePercentage = courseProgress.percentage;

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

  const recentActivities = getRecentActivities(
    progress.activities.filter((activity) =>
      activity.type === "lesson_completed"
        ? activity.courseId === course.id
        : activity.vocabularyId.startsWith(`${course.id}-`),
    ),
    10,
  );

  const streak =
    isLoading || !currentTime
      ? 0
      : calculateLearningStreak(
          progress.activities.map((activity) => activity.occurredAt),
          new Date(currentTime),
        );

  return (
    <AppShell>
      <div className="mx-auto max-w-[1150px] space-y-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <GraduationCap size={16} />
            {t("progress.tag")}
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {completedCount > 0
              ? t("progress.lookHowFar")
              : t("progress.everyStepCounts")}
          </h1>

          <p className="mt-2 text-sm text-muted">
            {completedCount > 0
              ? t("progress.addingUp")
              : t("progress.startBuildingStreak")}
          </p>
        </motion.div>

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
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <ProgressStat
            label={t("progress.totalExperience")}
            value={isLoading ? "—" : `${progress.totalXp} XP`}
            description={t("progress.earnedFromLessons")}
            icon={Zap}
            color="text-amber-500"
            background="bg-amber-500/10"
          />

          <ProgressStat
            label={t("progress.lessonsCompleted")}
            value={isLoading ? "—" : String(progress.completedLessons.length)}
            description={t("progress.acrossAllCourses")}
            icon={BookOpen}
            color="text-blue-500"
            background="bg-blue-500/10"
          />

          <ProgressStat
            label={t("progress.learningStreak")}
            value={isLoading ? "—" : t("progress.days", { count: streak })}
            description={t("progress.consecutiveDays")}
            icon={Flame}
            color="text-orange-500"
            background="bg-orange-500/10"
          />

          <ProgressStat
            label={t("progress.averageScore")}
            value={isPageLoading ? "—" : `${averageScore}%`}
            description={
              !activeCourse.hasLoaded
                ? t("progress.loadingActiveCourse")
                : t("progress.acrossCompletedLessons", {
                    language: course.language,
                    level: course.level,
                  })
            }
            icon={Trophy}
            color="text-primary"
            background="bg-primary/10"
          />
        </motion.section>

        {!activeCourse.hasLoaded ? (
          <div className="verve-card p-8 text-center text-sm text-muted" role="status">
            {activeCourse.isLoading
              ? t("progress.loadingSaved")
              : t("progress.loadError")}
          </div>
        ) : (
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
          className="verve-card p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <GraduationCap size={16} />
                {t("progress.activeCourse")}
              </div>

              <h2 className="mt-3 text-lg font-bold">
                {course.flag} {localizeCourseTitle(t, course)}
              </h2>

              <p className="mt-1 text-sm text-muted">
                {t("progress.courseLanguageLevel", {
                  language: localizeLanguageName(t, course.language),
                  level: course.level,
                  name: levelName(course.level),
                })}
              </p>
            </div>

            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/20"
            >
              {t("progress.viewCourse")}
              <ArrowRight size={14} className="rtl-flip" />
            </Link>
          </div>

          <div className="mt-7">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-3xl font-bold">
                  {isLoading ? "—" : `${coursePercentage}%`}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {t("progress.courseCompletion")}
                </p>
              </div>

              <p className="text-xs text-muted">
                {isLoading
                  ? t("common.loading")
                  : t("common.of", {
                      current: completedCount,
                      total: t("common.lessons", { count: totalLessons }),
                    })}
              </p>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-background">
              <motion.div
                initial={shouldReduceMotion ? false : { width: 0 }}
                animate={{ width: `${isLoading ? 0 : coursePercentage}%` }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
                className="h-full rounded-full bg-primary"
              />
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {course.units.map((unit, index) => {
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
                <motion.div
                  key={unit.id}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  className="rounded-xl bg-background p-3"
                >
                  <p className="text-[10px] font-bold tracking-wide text-muted">
                    {t("progress.unit", { number: index + 1 })}
                  </p>

                  <p className="mt-2 truncate text-xs font-semibold">
                    {unit.title}
                  </p>

                  <p className="mt-2 text-sm font-bold text-primary">
                    {isLoading ? "—" : `${percentage}%`}
                  </p>

                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                    <motion.div
                      initial={shouldReduceMotion ? false : { width: 0 }}
                      animate={{ width: `${isLoading ? 0 : percentage}%` }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-muted">
                    {isLoading
                      ? t("common.loading")
                      : t("common.lessons", {
                          count: `${completed}/${unit.lessons.length}`,
                        })}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>
        )}

        {activeCourse.hasLoaded && (
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
          className="verve-card p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <Brain size={16} />
                {t("progress.vocabularyMastery")}
              </div>

              <h2 className="mt-3 text-lg font-bold">
                {t("progress.buildVocabulary")}
              </h2>

              <p className="mt-1 text-sm text-muted">
                {t("progress.trackWords", { language: course.language })}
              </p>
            </div>

            <Link
              href="/vocabulary"
              className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/20"
            >
              {t("progress.viewVocabulary")}
              <ArrowRight size={14} className="rtl-flip" />
            </Link>
          </div>

          <div className="mt-7">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-3xl font-bold">
                  {isPageLoading ? "—" : `${vocabularyMasteryPercentage}%`}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {t("progress.vocabularyMastered")}
                </p>
              </div>

              <p className="text-xs text-muted">
                {isPageLoading
                  ? t("common.loading")
                  : t("progress.wordsMastered", {
                      mastered: masteryStats.mastered,
                      total: totalVocabulary,
                    })}
              </p>
            </div>

            <div className="mt-4 h-3 overflow-hidden rounded-full bg-background">
              <motion.div
                initial={shouldReduceMotion ? false : { width: 0 }}
                animate={{
                  width: `${isPageLoading ? 0 : vocabularyMasteryPercentage}%`,
                }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
                className="h-full rounded-full bg-primary"
              />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <VocabularyStat
              label={t("vocabulary.new")}
              value={masteryStats.new}
              description={t("progress.notReviewedYet")}
              icon={Languages}
              color="text-blue-500"
              background="bg-blue-500/10"
              loading={isPageLoading}
            />

            <VocabularyStat
              label={t("vocabulary.learning")}
              value={masteryStats.learning}
              description={t("progress.stillBeingPracticed")}
              icon={Brain}
              color="text-amber-500"
              background="bg-amber-500/10"
              loading={isPageLoading}
            />

            <VocabularyStat
              label={t("vocabulary.mastered")}
              value={masteryStats.mastered}
              description={t("progress.strongRecall")}
              icon={CheckCircle2}
              color="text-emerald-500"
              background="bg-emerald-500/10"
              loading={isPageLoading}
            />
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-background px-4 py-3">
            <span className="text-xs font-medium text-muted">
              {t("progress.totalUnlocked")}
            </span>

            <span className="text-sm font-bold">
              {isPageLoading ? "—" : totalVocabulary}
            </span>
          </div>
        </motion.section>
        )}

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
          className="verve-card p-5 sm:p-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CalendarDays size={20} />
            </div>

            <div>
              <h2 className="font-bold">{t("progress.learningActivity")}</h2>
              <p className="mt-1 text-xs text-muted">
                {!activeCourse.hasLoaded
                  ? t("progress.recentActivityGeneric")
                  : course.id === "german-a1"
                    ? t("progress.activityRecent")
                    : t("progress.activityLanguage", {
                        language: course.language,
                      })}
              </p>
            </div>
          </div>

          {isLoading || !activeCourse.hasLoaded ? (
            <p className="mt-6 text-sm text-muted">
              {t("progress.loadingYourActivity")}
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
                    delay: shouldReduceMotion ? 0 : index * 0.04,
                  }}
                  className="flex items-center gap-3 py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <CheckCircle2 size={19} />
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
                        +{activity.xpEarned} XP
                      </p>

                      <p className="mt-1 text-xs text-muted">
                        {t("progress.correctOf", {
                          score: activity.score,
                          total: activity.totalQuestions,
                        })}
                      </p>
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-muted">
                      {t("progress.vocabularyReview")}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center">
              <BookOpen size={28} className="mx-auto text-muted" />

              <p className="mt-3 text-sm font-semibold">
                {t("progress.activityEmpty")}
              </p>

              <p className="mt-1 text-xs text-muted">
                {t("progress.startTrackingHint")}
              </p>

              <Link
                href={`/learn/${course.id}/lesson-1`}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
              >
                {t("progress.startFirstLesson")}
                <ArrowRight size={14} className="rtl-flip" />
              </Link>
            </div>
          )}
        </motion.section>

        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className="rounded-2xl border border-primary/15 bg-gradient-to-r from-primary/5 via-surface to-accent/10 p-5 text-center"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Trophy size={23} className="mx-auto text-primary" />
          </motion.div>

          <p className="mt-3 text-sm font-semibold">
            {t("progress.keepBuilding")}
          </p>

          <p className="mt-1 text-xs text-muted">
            {t("progress.consistencyHint")}
          </p>
        </motion.div>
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
      className="verve-card p-5"
    >
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${background} ${color}`}
      >
        <Icon size={20} />
      </div>

      <p className="mt-5 text-xs font-medium text-muted">{label}</p>

      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>

      <p className="mt-1 text-[11px] text-muted">{description}</p>
    </motion.div>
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
      className="rounded-xl bg-background p-4"
    >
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
  t: ReturnType<typeof useLocale>["t"],
): string {
  if (activity.type === "lesson_completed") {
    return formatLessonTitle(activity.courseId, activity.lessonId);
  }

  const vocabulary = allRegisteredVocabulary.find(
    (item) => item.id === activity.vocabularyId,
  );

  return vocabulary
    ? t("progress.reviewedTerm", { term: vocabulary.term })
    : t("progress.reviewedVocabulary");
}

function formatCompletionDate(date: string, locale: string): string {
  return new Date(date).toLocaleDateString(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
