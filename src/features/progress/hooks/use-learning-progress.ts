"use client";

import { useCallback, useSyncExternalStore } from "react";
import { localProgressRepository } from "../lib/local-progress-repository";
import type {
  CompleteLessonInput,
  LearningProgress,
} from "../types/progress";
import {
  calculateTotalXp,
  getCourseProgress as getCourseProgressMetric,
  normalizeCompletions,
} from "../lib/progress-metrics";

export function useLearningProgress() {
  const { progress, isLoading } = useSyncExternalStore(
    localProgressRepository.subscribe,
    localProgressRepository.getSnapshot,
    localProgressRepository.getServerSnapshot,
  );

  const completeLesson = useCallback((input: CompleteLessonInput) => {
    const current = localProgressRepository.getSnapshot().progress;
    const completedAt = new Date().toISOString();
    const completedLessons = normalizeCompletions([
      ...current.completedLessons,
      { ...input, completedAt },
    ]);
    const activity = localProgressRepository.createActivity({
      type: "lesson_completed",
      courseId: input.courseId,
      lessonId: input.lessonId,
      score: input.score,
      totalQuestions: input.totalQuestions,
      xpEarned: input.xpEarned,
      occurredAt: completedAt,
    });
    const updatedProgress: LearningProgress = {
      completedLessons,
      activities: [...current.activities, activity],
      totalXp: calculateTotalXp(completedLessons),
      lastActivityAt: completedAt,
    };

    localProgressRepository.saveProgress(updatedProgress);
  }, []);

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
    completeLesson,
    isLessonCompleted,
    getCourseProgress,
  };
}
