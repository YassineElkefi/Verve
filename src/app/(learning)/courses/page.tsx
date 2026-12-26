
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
import { germanA1Course } from "@/features/learning/data/german-a1";
import { courseCatalog } from "@/features/learning/data/course-catalog";
import {
  getRegisteredLesson,
  registeredCourses,
} from "@/features/learning/data/course-registry";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { getCourseProgress } from "@/features/progress/lib/progress-metrics";

export default function CoursesPage() {
  const shouldReduceMotion = useReducedMotion();
  const { progress, isLoading, isLessonCompleted } =
    useLearningProgress();

  const allLessons = germanA1Course.units.flatMap((unit) => unit.lessons);

  const totalLessons = allLessons.length;

  const courseProgressMetric = getCourseProgress(
    progress.completedLessons,
    germanA1Course.id,
    totalLessons,
  );
  const completedLessons = courseProgressMetric.completedCount;
  const courseProgress = courseProgressMetric.percentage;

  const nextAvailableLesson = allLessons.find((lesson, index) => {
    if (!getRegisteredLesson(germanA1Course.id, lesson.id)) return false;
    if (isLessonCompleted(germanA1Course.id, lesson.id)) return false;

    return allLessons
      .slice(0, index)
      .every((previousLesson) =>
        isLessonCompleted(germanA1Course.id, previousLesson.id),
      );
  });

  const latestCompletedLesson = [...allLessons]
    .reverse()
    .find((lesson) => isLessonCompleted(germanA1Course.id, lesson.id));

  const featuredLesson = nextAvailableLesson ?? latestCompletedLesson;
  const featuredLessonHref = featuredLesson
    ? `/learn/${germanA1Course.id}/${featuredLesson.id}`
    : `/learn/${germanA1Course.id}/lesson-1`;

  const featuredLessonLabel = nextAvailableLesson
    ? "Continue learning"
    : latestCompletedLesson
      ? "Review latest lesson"
      : "Start learning";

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
            YOUR COURSES
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {completedLessons === 0
              ? "Your German adventure starts here"
              : "Pick up where you left off"}
          </h1>

          <p className="mt-2 text-sm text-muted">
            Explore your learning path and continue building your skills.
          </p>
        </motion.div>

        <section className="overflow-hidden rounded-3xl border border-border bg-surface">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
            className="relative overflow-hidden bg-[#173F32] p-6 text-white sm:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[40px] border-white/[0.05]" />
            <motion.div
              aria-hidden="true"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute right-10 top-8 hidden text-amber-300/80 sm:block"
            >
              <Sparkles size={25} />
            </motion.div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-4xl">{germanA1Course.flag}</span>

                <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-bold text-emerald-100">
                  CEFR {germanA1Course.level}
                </span>

                <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-200">
                  YOUR ACTIVE COURSE
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-bold sm:text-3xl">
                {germanA1Course.title}
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100/80">
                {germanA1Course.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-5 text-xs text-emerald-100">
                <span className="flex items-center gap-2">
                  <BookOpen size={15} />
                  {totalLessons} lessons
                </span>

                <span className="flex items-center gap-2">
                  <GraduationCap size={15} />
                  {germanA1Course.units.length} units
                </span>

                <span className="flex items-center gap-2">
                  <Sparkles size={15} />
                  Beginner friendly
                </span>
              </div>

              {isLoading ? (
                <span className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white/20 px-5 py-3 text-sm font-bold text-white">
                  Loading your next lesson...
                </span>
              ) : (
                <Link
                  href={featuredLessonHref}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#173F32] transition hover:bg-emerald-50"
                >
                  <Play size={16} fill="currentColor" />
                  {featuredLessonLabel}
                  <ArrowRight size={16} />
                </Link>
              )}

              <div className="mt-7 max-w-md">
                <div className="flex items-center justify-between text-xs text-emerald-100">
                  <span>Overall course progress</span>
                  <span className="font-bold">
                    {isLoading ? "—" : `${courseProgress}%`}
                  </span>
                </div>

                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"
                  role="progressbar"
                  aria-label="German A1 course progress"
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
            <CourseMetric label="Course level" value="A1 Beginner" />
            <CourseMetric
              label="Units"
              value={String(germanA1Course.units.length)}
            />
            <CourseMetric
              label="Lessons completed"
              value={
                isLoading ? "—" : `${completedLessons}/${totalLessons}`
              }
            />
            <CourseMetric label="Learning mode" value="Self-paced" />
          </div>
        </section>

        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Explore more courses</h2>
              <p className="mt-1 text-sm text-muted">
                Move from A1 to C2 or begin another language.
              </p>
            </div>
            <Link
              href="/placement-test"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/20 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/5"
            >
              Find my level
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {courseCatalog.map((course) => {
              const registeredCourse = registeredCourses[course.id];
              const registeredLessons =
                registeredCourse?.curriculum.units.flatMap((unit) => unit.lessons) ?? [];
              const isCourseActive = Boolean(registeredCourse);
              const courseHref = registeredLessons[0]
                ? `/learn/${course.id}/${registeredLessons[0].id}`
                : "/courses";

              return (
              <motion.article
                key={course.id}
                id={course.id}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="verve-card overflow-hidden"
              >
                <div
                  className="h-1.5"
                  style={{ backgroundColor: course.accent }}
                />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-3xl" aria-label={course.language}>
                      {course.flag}
                    </div>
                    <div className="flex items-center gap-2">
                      {isCourseActive && (
                        <span className="rounded-full bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                          ACTIVE
                        </span>
                      )}
                      <span className="rounded-full bg-background px-2 py-1 text-[10px] font-bold">
                        CEFR {course.level}
                      </span>
                    </div>
                  </div>
                  <p className="mt-5 text-[10px] font-bold tracking-widest text-muted">
                    {course.language.toUpperCase()}
                  </p>
                  <h3 className="mt-1 font-bold">{course.title}</h3>
                  <p className="mt-2 min-h-10 text-xs leading-5 text-muted">
                    {course.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs text-muted">
                      {registeredCourse ? registeredLessons.length : course.lessonCount} lessons
                    </span>
                    {isCourseActive ? (
                      <Link
                        href={courseHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white"
                      >
                        Continue
                        <ArrowRight size={13} />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-background px-3 py-2 text-[10px] font-bold text-muted">
                        <Lock size={12} />
                        Coming soon
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
              );
            })}
          </div>
        </section>

        <section className="space-y-5">
          <div>
            <h2 className="text-lg font-bold">Your learning path</h2>
            <p className="mt-1 text-sm text-muted">
              Complete each lesson to unlock the next one.
            </p>
          </div>

          <div className="space-y-4">
            {germanA1Course.units.map((unit, index) => {
              const unitCompleted = unit.lessons.filter((lesson) =>
                isLessonCompleted(germanA1Course.id, lesson.id),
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
                        UNIT {index + 1}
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
                        ? `${unit.lessons.length} lessons`
                        : `${unitCompleted}/${unit.lessons.length} completed`}
                    </div>
                  </div>

                  <div className="border-t border-border">
                    {unit.lessons.map((lesson) => {
                      const isCompleted = isLessonCompleted(
                        germanA1Course.id,
                        lesson.id,
                      );

                      const isImplemented = Boolean(
                        getRegisteredLesson(germanA1Course.id, lesson.id),
                      );

                      const globalIndex = allLessons.findIndex(
                        (item) => item.id === lesson.id,
                      );

                      const prerequisitesCompleted = allLessons
                        .slice(0, globalIndex)
                        .every((previousLesson) =>
                          isLessonCompleted(
                            germanA1Course.id,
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
                            {lesson.duration} min
                          </div>

                          {isLoading ? (
                            <span className="shrink-0 rounded-lg bg-background px-3 py-2 text-[10px] font-semibold text-muted">
                              Loading...
                            </span>
                          ) : isCompleted ? (
                            <Link
                              href={`/learn/${germanA1Course.id}/${lesson.id}`}
                              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/20"
                            >
                              Review
                              <ArrowRight size={14} />
                            </Link>
                          ) : isAvailable ? (
                            <Link
                              href={`/learn/${germanA1Course.id}/${lesson.id}`}
                              className="flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white transition hover:bg-primary/90"
                            >
                              Start
                              <ArrowRight size={14} />
                            </Link>
                          ) : isLocked ? (
                            <span className="flex shrink-0 items-center gap-1.5 rounded-lg bg-background px-3 py-2 text-[10px] font-semibold text-muted">
                              <Lock size={12} />
                              Locked
                            </span>
                          ) : (
                            <span className="shrink-0 rounded-lg bg-background px-3 py-2 text-[10px] font-semibold text-muted">
                              Available soon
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
            A little progress every day adds up.
          </p>

          <p className="mt-1 text-xs text-muted">
            {completedLessons > 0
              ? `You've completed ${completedLessons} lesson${completedLessons === 1 ? "" : "s"}. Keep it up!`
              : "Your German learning journey starts with the first lesson."}
          </p>
        </motion.div>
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
