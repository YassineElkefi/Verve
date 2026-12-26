"use client";

import { useCallback, useSyncExternalStore } from "react";
import { progressRepository } from "../lib/progress-repository";
import { getCourseProgress as getCourseProgressMetric } from "../lib/progress-metrics";

export function useLearningProgress() {
  const { progress, isLoading, error } = useSyncExternalStore(
    progressRepository.subscribe,
    progressRepository.getSnapshot,
    progressRepository.getServerSnapshot,
  );

  const completeLesson = useCallback(
    (input: Parameters<typeof progressRepository.completeLesson>[0]) =>
      progressRepository.completeLesson(input),
    [],
  );

  const isLessonCompleted = useCallback(
    (courseId: string, lessonId: string) =>
      progress.completedLessons.some(
        (lesson) =>
          lesson.courseId === courseId &&
          lesson.lessonId === lessonId,
      ),
    [progress.completedLessons],
  );

  const getCourseProgress = useCallback(
    (courseId: string, totalLessons: number) =>
      getCourseProgressMetric(
        progress.completedLessons,
        courseId,
        totalLessons,
      ),
    [progress.completedLessons],
  );

  return {
    progress,
    isLoading,
    error,
    completeLesson,
    isLessonCompleted,
    getCourseProgress,
  };
}
