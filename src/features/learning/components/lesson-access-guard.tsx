
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";

import { getCurriculumLessons } from "@/features/learning/data/course-registry";
import {
  getCourseLanguageSlug,
  getCourseLevel,
  getCountryForCourse,
  isLevelAtOrAbove,
} from "@/features/learning/data/countries";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { useLocale } from "@/providers/locale-provider";

interface LessonAccessGuardProps {
  courseId: string;
  lessonId: string;
  children: ReactNode;
}

export function LessonAccessGuard({
  courseId,
  lessonId,
  children,
}: LessonAccessGuardProps) {
  const { isLoading, isLessonCompleted } = useLearningProgress();
  const { preferences } = useUserPreferences();
  const { t } = useLocale();

  const languageSlug = getCourseLanguageSlug(courseId);
  const courseLevel = getCourseLevel(courseId);
  const placedLevel = languageSlug
    ? preferences.placedLevels?.[languageSlug]
    : undefined;
  const belowPlacement =
    Boolean(placedLevel && courseLevel && !isLevelAtOrAbove(courseLevel, placedLevel));
  const allLessons = getCurriculumLessons(courseId);

  const lessonIndex = allLessons.findIndex(
    (lesson) => lesson.id === lessonId,
  );

  const prerequisitesCompleted =
    lessonIndex >= 0 &&
    allLessons.slice(0, lessonIndex).every((lesson) =>
      isLessonCompleted(courseId, lesson.id),
    );

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (lessonIndex === -1) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
        <LockKeyhole size={32} className="text-muted" />

        <h1 className="mt-5 text-xl font-bold">
          {t("guard.unavailable")}
        </h1>

        <p className="mt-2 text-sm text-muted">
          {t("guard.unavailableBody")}
        </p>

        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <ArrowLeft size={16} className="rtl-flip" />
          {t("guard.backToCourses")}
        </Link>
      </div>
    );
  }

  if (belowPlacement) {
    const country = getCountryForCourse(courseId);
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LockKeyhole size={28} />
        </div>

        <h1 className="mt-5 text-xl font-bold">
          {t("guard.belowPlacement")}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          {t("guard.belowPlacementBody", {
            level: placedLevel ?? "",
            language: country?.language ?? "this language",
          })}
        </p>

        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <ArrowLeft size={16} className="rtl-flip" />
          {t("guard.goPlacedTier")}
        </Link>
      </div>
    );
  }

  if (!prerequisitesCompleted) {
    const previousLesson = allLessons[lessonIndex - 1];

    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <LockKeyhole size={28} />
        </div>

        <h1 className="mt-5 text-xl font-bold">
          {t("guard.locked")}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted">
          {t("guard.lockedBody")}{" "}
          <span className="font-semibold text-foreground">
            {previousLesson.title}
          </span>
        </p>

        <Link
          href="/courses"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <ArrowLeft size={16} className="rtl-flip" />
          {t("guard.backToCourses")}
        </Link>
      </div>
    );
  }

  return <>{children}</>;
}
