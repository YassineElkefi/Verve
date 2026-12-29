"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Clock3, Play } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/providers/locale-provider";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { getCourseProgress } from "@/features/progress/lib/progress-metrics";
import {
  localizeCourseTitle,
  localizeLanguageName,
} from "@/features/learning/lib/localize-content";
import type { CourseCurriculum } from "@/features/learning/types/course";

export function LearningCard({ course }: { course: CourseCurriculum }) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLocale();
  const { progress, isLoading, isLessonCompleted } = useLearningProgress();

  const totalLessons = course.units.reduce(
    (total, unit) => total + unit.lessons.length,
    0,
  );

  const courseProgressMetric = getCourseProgress(
    progress.completedLessons,
    course.id,
    totalLessons,
  );
  const completedLessons = courseProgressMetric.completedCount;
  const courseProgress = courseProgressMetric.percentage;

  const lessons = course.units.flatMap((unit) => unit.lessons);
  const nextLesson = lessons.find((lesson, index) =>
    !isLessonCompleted(course.id, lesson.id) &&
    lessons
      .slice(0, index)
      .every((previous) => isLessonCompleted(course.id, previous.id)),
  );
  const latestCompletedLesson = [...lessons]
    .reverse()
    .find((lesson) => isLessonCompleted(course.id, lesson.id));
  const featuredLesson = nextLesson ?? latestCompletedLesson ?? lessons[0];
  const lessonHref = `/learn/${course.id}/${featuredLesson.id}`;
  const buttonLabel = nextLesson
    ? completedLessons > 0
      ? t("courses.continueLearning")
      : t("courses.startLearning")
    : t("courses.reviewLatest");

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
      className="relative overflow-hidden rounded-3xl bg-[#173F32] p-6 text-white sm:p-8"
    >
      <div className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.05]" />
      <div className="pointer-events-none absolute -bottom-28 end-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-emerald-100">
            {t("learningCard.continue")}
          </span>

          <div className="flex items-center gap-1.5 text-xs text-emerald-100">
            <Clock3 size={14} />
            {t("learningCard.approx")}
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-lg">
            <div className="mb-3 flex items-center gap-2 text-sm text-emerald-200">
              <BookOpen size={16} />
              {localizeLanguageName(t, course.language)} · {course.level}
            </div>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {localizeCourseTitle(t, course)}
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-emerald-100/80">
              {featuredLesson.description}
            </p>

            <Link
              href={lessonHref}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#173F32] transition hover:bg-emerald-50"
            >
              <Play size={16} fill="currentColor" />
              {buttonLabel}
              <ArrowRight size={16} className="rtl-flip" />
            </Link>
          </div>

          <div className="w-full rounded-2xl border border-white/10 bg-white/[0.08] p-4 sm:w-52">
            <div className="flex items-center justify-between text-xs">
              <span className="text-emerald-100">
                {t("learningCard.courseProgress")}
              </span>
              <span className="font-bold">
                {isLoading ? "—" : `${courseProgress}%`}
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={shouldReduceMotion ? false : { width: 0 }}
                animate={{ width: `${isLoading ? 0 : courseProgress}%` }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.65 }}
                className="h-full rounded-full bg-emerald-300"
              />
            </div>

            <p className="mt-3 text-xs text-emerald-100/70">
              {isLoading
                ? t("common.loading")
                : t("common.of", {
                    current: completedLessons,
                    total: totalLessons,
                  })}
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}