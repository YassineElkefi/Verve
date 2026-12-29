
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Play,
  Sparkles,
  Lock,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { useCefrLevelName, useLocale } from "@/providers/locale-provider";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import { getRegisteredLesson } from "@/features/learning/data/course-registry";
import { countries } from "@/features/learning/data/countries";
import {
  localizeCourseTitle,
  localizeLanguageName,
} from "@/features/learning/lib/localize-content";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { getCourseProgress } from "@/features/progress/lib/progress-metrics";

export default function CoursesPage() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLocale();
  const levelName = useCefrLevelName();
  const activeCourse = useActiveCourse();
  const { progress, isLoading, isLessonCompleted } =
    useLearningProgress();

  const course = activeCourse.course;
  const allLessons = course.units.flatMap((unit) => unit.lessons);

  const totalLessons = allLessons.length;

  const courseProgressMetric = getCourseProgress(
    progress.completedLessons,
    course.id,
    totalLessons,
  );
  const completedLessons = courseProgressMetric.completedCount;
  const courseProgress = courseProgressMetric.percentage;

  const nextAvailableLesson = allLessons.find((lesson, index) => {
    if (!getRegisteredLesson(course.id, lesson.id)) return false;
    if (isLessonCompleted(course.id, lesson.id)) return false;

    return allLessons
      .slice(0, index)
      .every((previousLesson) =>
        isLessonCompleted(course.id, previousLesson.id),
      );
  });

  const latestCompletedLesson = [...allLessons]
    .reverse()
    .find((lesson) => isLessonCompleted(course.id, lesson.id));

  const featuredLesson = nextAvailableLesson ?? latestCompletedLesson;
  const featuredLessonHref = featuredLesson
    ? `/learn/${course.id}/${featuredLesson.id}`
    : `/learn/${course.id}/lesson-1`;

  const featuredLessonLabel = nextAvailableLesson
    ? t("courses.continueLearning")
    : latestCompletedLesson
      ? t("courses.reviewLatest")
      : t("courses.startLearning");

  return (
    <AppShell>
      <div className="mx-auto max-w-[1150px] space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
              <GraduationCap size={16} />
              {t("courses.yourCourses")}
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {!activeCourse.hasLoaded
                ? activeCourse.isLoading
                  ? t("courses.loadingSaved")
                  : t("courses.loadError")
                : completedLessons === 0
                  ? t("courses.adventureStarts", {
                      language: course.language,
                    })
                  : t("courses.pickUp")}
            </h1>

            <p className="mt-2 text-sm text-muted">
              {t("courses.intro")}
            </p>
          </motion.div>
          <div className="flex flex-wrap items-end gap-3">
            <ActiveCourseSwitcher
              activeCourseId={activeCourse.activeCourseId}
              isLoading={activeCourse.isLoading}
              hasLoaded={activeCourse.hasLoaded}
              isSaving={activeCourse.isSaving}
              error={activeCourse.error}
              onChange={(courseId) => void activeCourse.selectCourse(courseId)}
            />
            <Link
              href="/placement-test"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary/20 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/5"
            >
              {t("courses.findMyLevel")}
              <ArrowRight size={14} className="rtl-flip" />
            </Link>
          </div>
        </div>

        {activeCourse.hasLoaded && (
          <section
            className="space-y-4"
            aria-label={t("courses.chooseCountryLevel")}
          >
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-widest text-muted">
                {t("courses.byCountry")}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                {countries.map((option) => {
                  const isCurrent = option.id === activeCourse.country.id;
                  const placed = activeCourse.placedLevels[option.languageSlug];
                  return (
                    <button
                      key={option.id}
                      type="button"
                      disabled={activeCourse.isSaving}
                      aria-pressed={isCurrent}
                      onClick={() =>
                        void activeCourse.selectCountry(option.languageSlug)
                      }
                      className={`flex min-h-16 items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-start transition disabled:opacity-60 ${
                        isCurrent
                          ? "border-primary/40 bg-primary/10 shadow-sm"
                          : "border-border bg-surface hover:border-primary/30 hover:bg-background"
                      }`}
                    >
                      <span className="text-2xl" aria-hidden="true">
                        {option.flag}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-bold">
                          {option.language}
                        </span>
                        <span className="block truncate text-[11px] text-muted">
                          {placed
                            ? t("courses.placed", { level: placed })
                            : "CEFR A1–C2"}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[10px] font-bold tracking-widest text-muted">
                {t("courses.cefrTiers", {
                  language: activeCourse.country.language,
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                {activeCourse.visibleLevels.map((level) => {
                  const isCurrent = course.level === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      disabled={activeCourse.isSaving}
                      aria-pressed={isCurrent}
                      onClick={() => void activeCourse.selectLevel(level)}
                      className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition disabled:opacity-60 ${
                        isCurrent
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      <span>{level}</span>
                      <span className="font-medium opacity-80">
                        {levelName(level)}
                      </span>
                    </button>
                  );
                })}
              </div>
              {activeCourse.placedLevel && (
                <p className="mt-2 text-xs text-muted">
                  {t("courses.placementNotice", {
                    level: activeCourse.placedLevel,
                    language: activeCourse.country.language,
                  })}{" "}
                  <Link
                    href="/placement-test"
                    className="font-semibold text-primary underline"
                  >
                    {t("courses.retakePlacement")}
                  </Link>
                </p>
              )}
            </div>
          </section>
        )}

        {!activeCourse.hasLoaded ? (
          <div className="verve-card p-8 text-center text-sm text-muted" role="status">
            {activeCourse.isLoading
              ? t("courses.loadingProgress")
              : t("courses.loadErrorHint")}
          </div>
        ) : (
          <>
        <section className="overflow-hidden rounded-3xl border border-border bg-surface">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
            className="relative overflow-hidden bg-[#173F32] p-6 text-white sm:p-9"
          >
            <div className="pointer-events-none absolute -end-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/[0.05]" />
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute end-10 top-8 hidden text-amber-300/80 sm:block"
            >
              <Sparkles size={25} />
            </motion.div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-4xl">{course.flag}</span>

                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-emerald-100">
                  CEFR {course.level}
                </span>

                <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-200">
                  {t("courses.activeCourse")}
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                {localizeCourseTitle(t, course)}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/80">
                {course.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-5 text-xs text-emerald-100">
                <span className="flex items-center gap-2">
                  <BookOpen size={15} />
                  {t("common.lessons", { count: totalLessons })}
                </span>

                <span className="flex items-center gap-2">
                  <GraduationCap size={15} />
                  {t("common.units", { count: course.units.length })}
                </span>

                <span className="flex items-center gap-2">
                  <Sparkles size={15} />
                  {localizeLanguageName(t, course.language)} · CEFR {course.level} {levelName(course.level ?? "A1")}
                </span>
              </div>

              {isLoading ? (
                <span className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white/20 px-5 py-3 text-sm font-bold text-white">
                  {t("courses.loadingNextLesson")}
                </span>
              ) : (
                <Link
                  href={featuredLessonHref}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#173F32] transition hover:bg-emerald-50"
                >
                  <Play size={16} fill="currentColor" />
                  {featuredLessonLabel}
                  <ArrowRight size={16} className="rtl-flip" />
                </Link>
              )}

              <div className="mt-7 max-w-md">
                <div className="flex items-center justify-between text-xs text-emerald-100">
                  <span>{t("courses.overallProgress")}</span>
                  <span className="font-bold">
                    {isLoading ? "—" : `${courseProgress}%`}
                  </span>
                </div>

                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"
                  role="progressbar"
                  aria-label={t("courses.courseProgressAria", {
                    language: course.language,
                    level: course.level,
                  })}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={isLoading ? 0 : courseProgress}
                >
                  <motion.div
                    initial={shouldReduceMotion ? false : { width: 0 }}
                    animate={{ width: `${isLoading ? 0 : courseProgress}%` }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.7 }}
                    className="h-full rounded-full bg-emerald-300"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 divide-x divide-border sm:grid-cols-4">
            <CourseMetric
              label={t("courses.courseLevel")}
              value={`${course.level} ${levelName(course.level ?? "A1")}`}
            />
            <CourseMetric
              label={t("courses.units")}
              value={String(course.units.length)}
            />
            <CourseMetric
              label={t("courses.lessonsCompleted")}
              value={
                isLoading ? "—" : `${completedLessons}/${totalLessons}`
              }
            />
            <CourseMetric
              label={t("courses.learningMode")}
              value={t("courses.selfPaced")}
            />
          </div>
        </section>

        <section className="space-y-5">
          <div>
            <h2 className="text-lg font-bold">
              {t("courses.learningPath", {
                language: course.language,
                level: course.level,
              })}
            </h2>
            <p className="mt-1 text-sm text-muted">
              {t("courses.completeToUnlock")}
            </p>
          </div>

          <div className="space-y-4">
            {course.units.map((unit, index) => {
              const unitCompleted = unit.lessons.filter((lesson) =>
                isLessonCompleted(course.id, lesson.id),
              ).length;

              return (
                <motion.section
                  key={unit.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    delay: shouldReduceMotion ? 0 : index * 0.07,
                  }}
                  className="verve-card overflow-hidden"
                >
                  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <span className="text-base font-bold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold tracking-widest text-primary">
                        {t("courses.unit", { number: index + 1 })}
                      </p>

                      <h3 className="mt-1 font-bold">{unit.title}</h3>

                      <p className="mt-1 text-xs text-muted">
                        {unit.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-muted">
                      {unitCompleted === unit.lessons.length &&
                      unit.lessons.length > 0 ? (
                        <CheckCircle2 size={15} className="text-primary" />
                      ) : (
                        <BookOpen size={15} />
                      )}

                      {isLoading
                        ? t("common.lessons", { count: unit.lessons.length })
                        : t("courses.unitCompleted", {
                            completed: unitCompleted,
                            total: unit.lessons.length,
                          })}
                    </div>
                  </div>

                  <div className="border-t border-border">
                    {unit.lessons.map((lesson) => {
                      const isCompleted = isLessonCompleted(
                        course.id,
                        lesson.id,
                      );

                      const isImplemented = Boolean(
                        getRegisteredLesson(course.id, lesson.id),
                      );

                      const globalIndex = allLessons.findIndex(
                        (item) => item.id === lesson.id,
                      );

                      const prerequisitesCompleted = allLessons
                        .slice(0, globalIndex)
                        .every((previousLesson) =>
                          isLessonCompleted(
                            course.id,
                            previousLesson.id,
                          ),
                        );

                      const isAvailable =
                        isImplemented && prerequisitesCompleted;

                      const isLocked = isImplemented && !isAvailable;

                      const LessonIcon = isCompleted
                        ? CheckCircle2
                        : isLocked
                          ? Lock
                          : lesson.type === "review"
                            ? Sparkles
                            : BookOpen;

                      return (
                        <motion.div
                          key={lesson.id}
                          whileHover={
                            shouldReduceMotion || (!isAvailable && !isCompleted)
                              ? undefined
                              : { x: 3 }
                          }
                          className="flex items-center gap-3 border-b border-border px-5 py-4 transition-colors hover:bg-primary/[0.035] last:border-b-0 sm:px-6"
                        >
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                              isCompleted
                                ? "bg-primary/10 text-primary"
                                : isAvailable
                                  ? "bg-primary/10 text-primary"
                                  : "bg-background text-muted"
                            }`}
                          >
                            <LessonIcon size={17} />
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                              {lesson.title}
                            </p>

                            <p className="mt-1 truncate text-xs text-muted">
                              {lesson.description}
                            </p>
                          </div>

                          <div className="hidden items-center gap-1.5 text-xs text-muted sm:flex">
                            <Clock3 size={13} />
                            {t("common.minutes", { count: lesson.duration })}
                          </div>

                          {isLoading ? (
                            <span className="shrink-0 rounded-lg bg-background px-3 py-2 text-[10px] font-semibold text-muted">
                              {t("common.loading")}
                            </span>
                          ) : isCompleted ? (
                            <Link
                              href={`/learn/${course.id}/${lesson.id}`}
                              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/20"
                            >
                              {t("common.review")}
                              <ArrowRight size={14} className="rtl-flip" />
                            </Link>
                          ) : isAvailable ? (
                            <Link
                              href={`/learn/${course.id}/${lesson.id}`}
                              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white transition hover:bg-primary/90"
                            >
                              {t("common.start")}
                              <ArrowRight size={14} className="rtl-flip" />
                            </Link>
                          ) : isLocked ? (
                            <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-background px-3 py-2 text-[10px] font-semibold text-muted">
                              <Lock size={12} />
                              {t("courses.locked")}
                            </span>
                          ) : (
                            <span className="shrink-0 rounded-lg bg-background px-3 py-2 text-[10px] font-semibold text-muted">
                              {t("courses.availableSoon")}
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </section>

        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          className="rounded-2xl border border-primary/15 bg-gradient-to-r from-primary/5 via-surface to-accent/10 p-5 text-center"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <CheckCircle2 size={22} className="mx-auto text-primary" />
          </motion.div>

          <p className="mt-3 text-sm font-semibold">
            {t("courses.dailyProgress")}
          </p>

          <p className="mt-1 text-xs text-muted">
            {completedLessons > 0
              ? t("courses.completedCount", { count: completedLessons })
              : t("courses.journeyBegins", { language: course.language })}
          </p>
        </motion.div>
          </>
        )}
      </div>
    </AppShell>
  );
}

function CourseMetric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      className="px-4 py-5 text-center"
    >
      <p className="text-sm font-bold">{value}</p>
      <p className="mt-1 text-[11px] text-muted">{label}</p>
    </motion.div>
  );
}
