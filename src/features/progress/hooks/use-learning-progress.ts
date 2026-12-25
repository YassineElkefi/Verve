"use client";

import { useCallback, useEffect, useState } from "react";
import { localProgressRepository } from "../lib/local-progress-repository";
import type {
  CompleteLessonInput,
  LearningProgress,
} from "../types/progress";

const EMPTY_PROGRESS: LearningProgress = {
  completedLessons: [],
  totalXp: 0,
  lastActivityAt: null,
};

export function useLearningProgress() {
  const [progress, setProgress] =
    useState<LearningProgress>(EMPTY_PROGRESS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setProgress(localProgressRepository.getProgress());
    setIsLoading(false);
  }, []);

  const completeLesson = useCallback(
    (input: CompleteLessonInput) => {
      const completedAt = new Date().toISOString();

      setProgress((current) => {
        const existingIndex = current.completedLessons.findIndex(
          (lesson) =>
            lesson.courseId === input.courseId &&
            lesson.lessonId === input.lessonId
        );

        const previousCompletion =
          existingIndex >= 0
            ? current.completedLessons[existingIndex]
            : null;

        const completion = {
          ...input,
          completedAt,
        };

        const completedLessons = [...current.completedLessons];

        if (existingIndex >= 0) {
          completedLessons[existingIndex] = completion;
        } else {
          completedLessons.push(completion);
        }

        const totalXp =
          current.totalXp -
          (previousCompletion?.xpEarned ?? 0) +
          input.xpEarned;

        const updatedProgress: LearningProgress = {
          completedLessons,
          totalXp,
          lastActivityAt: completedAt,
        };

        localProgressRepository.saveProgress(updatedProgress);

        return updatedProgress;
      });
    },
    []
  );

  const isLessonCompleted = useCallback(
    (courseId: string, lessonId: string) =>
      progress.completedLessons.some(
        (lesson) =>
          lesson.courseId === courseId &&
          lesson.lessonId === lessonId
      ),
    [progress.completedLessons]
  );

  const getCourseProgress = useCallback(
    (courseId: string, totalLessons: number) => {
      const completedCount = progress.completedLessons.filter(
        (lesson) => lesson.courseId === courseId
      ).length;

      return {
        completedCount,
        totalLessons,
        percentage:
          totalLessons > 0
            ? Math.round((completedCount / totalLessons) * 100)
            : 0,
      };
    },
    [progress.completedLessons]
  );

  return {
    progress,
    isLoading,
    completeLesson,
    isLessonCompleted,
    getCourseProgress,
  };
}