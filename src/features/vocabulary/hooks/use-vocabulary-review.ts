"use client";

import {
  useEffect,
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { translate } from "@/lib/i18n/dictionary";
import { getActiveAppLocale } from "@/lib/i18n/locales";
import { progressRepository } from "@/features/progress/lib/progress-repository";

import { getRegisteredVocabulary } from "@/features/learning/data/course-registry";
import { reviewRepository } from "../lib/review-repository";
import {
  getUnlockedVocabulary,
  getVocabularyMastery,
  getVocabularyMasteryStats,
} from "../lib/review-metrics";
import { calculateNextReview } from "../lib/review-scheduling";
import type {
  ReviewRating,
  VocabularyMastery,
  VocabularyReviewMap,
} from "../types/review";

let clientTime = 0;

function subscribeToClientTime(onChange: () => void) {
  clientTime = Date.now();
  onChange();

  return () => {};
}

function getClientTime() {
  return clientTime;
}

function getServerTime() {
  return 0;
}

export function useVocabularyReview(courseId = "german-a1") {
  const [reviews, setReviews] = useState<VocabularyReviewMap>({});
  const reviewsRef = useRef<VocabularyReviewMap>(reviews);
  const now = useSyncExternalStore(
    subscribeToClientTime,
    getClientTime,
    getServerTime,
  );
  const [reviewedToday, setReviewedToday] = useState(0);
  const [isReviewsLoading, setIsReviewsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!now) return;
    let cancelled = false;
    Promise.resolve()
      .then(() => {
        setIsReviewsLoading(true);
        setError(null);
        return reviewRepository.load(courseId, now);
      })
      .then((result) => {
        if (cancelled) return;
        reviewsRef.current = result.reviews;
        setReviews(result.reviews);
        setReviewedToday(result.reviewedToday);
        setError(null);
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setError(
          reason instanceof Error
            ? reason.message
            : translate(getActiveAppLocale(), "api.error.loadFailed"),
        );
      })
      .finally(() => {
        if (!cancelled) setIsReviewsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [courseId, now]);

  const { progress, isLoading: isProgressLoading } =
    useLearningProgress();
  const courseVocabulary = useMemo(
    () => getRegisteredVocabulary(courseId),
    [courseId],
  );

  const unlockedVocabulary = useMemo(() => {
    const completedLessonIds = new Set(
      progress.completedLessons.map(
        (completion) => `${completion.courseId}:${completion.lessonId}`
      )
    );

    return getUnlockedVocabulary(courseVocabulary, completedLessonIds);
  }, [courseVocabulary, progress.completedLessons]);

  const dueVocabulary = useMemo(() => {
    return unlockedVocabulary.filter((item) => {
      const review = reviews[item.id];

      return !review || new Date(review.dueAt).getTime() <= now;
    });
  }, [reviews, unlockedVocabulary, now]);

  const reviewVocabulary = useCallback(
    (vocabularyId: string, rating: ReviewRating) => {
      const currentNow = Date.now();
      const accountGeneration = progressRepository.getAccountGeneration();
      const previousReviews = reviewsRef.current;
      const previousReviewedCount = reviewedToday;
      const nextReview = calculateNextReview(
        previousReviews[vocabularyId],
        rating,
        vocabularyId,
        currentNow,
      );
      const updatedReviews = {
        ...previousReviews,
        [vocabularyId]: nextReview,
      };

      reviewsRef.current = updatedReviews;
      clientTime = currentNow;
      setReviews(updatedReviews);
      setReviewedToday((count) => count + 1);
      setError(null);
      void reviewRepository
        .saveReview(vocabularyId, rating, currentNow)
        .then(({ review, activity, reviewedToday: savedCount }) => {
          if (
            accountGeneration !== progressRepository.getAccountGeneration()
          ) {
            return;
          }
          const savedReviews = { ...reviewsRef.current, [vocabularyId]: review };
          reviewsRef.current = savedReviews;
          setReviews(savedReviews);
          setReviewedToday(savedCount);
          progressRepository.acceptActivity(activity, accountGeneration);
        })
        .catch((reason: unknown) => {
          if (
            accountGeneration !== progressRepository.getAccountGeneration()
          ) {
            return;
          }
          reviewsRef.current = previousReviews;
          setReviews(previousReviews);
          setReviewedToday(previousReviewedCount);
          setError(
            reason instanceof Error
              ? reason.message
              : translate(getActiveAppLocale(), "api.error.saveFailed"),
          );
        });
    },
    [reviewedToday]
  );

  const getReview = useCallback(
    (vocabularyId: string) => reviews[vocabularyId],
    [reviews]
  );

  const getMasteryStatus = useCallback(
    (vocabularyId: string): VocabularyMastery =>
      getVocabularyMastery(reviews[vocabularyId]),
    [reviews]
  );

  const masteryStats = useMemo(
    () => getVocabularyMasteryStats(unlockedVocabulary, reviews),
    [unlockedVocabulary, reviews],
  );

  const reviewedVocabulary = useMemo(
    () => unlockedVocabulary.filter((item) => reviews[item.id]).length,
    [unlockedVocabulary, reviews]
  );

  return {
    reviews,
    courseVocabulary,
    unlockedVocabulary,
    dueVocabulary,
    isLoading: isProgressLoading || isReviewsLoading,
    error,
    reviewVocabulary,
    getReview,
    getMasteryStatus,
    masteryStats,
    totalVocabulary: unlockedVocabulary.length,
    reviewedVocabulary,
    reviewedToday,
    currentTime: now,
  };
}
