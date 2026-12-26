"use client";

import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { localProgressRepository } from "@/features/progress/lib/local-progress-repository";

import { germanA1Vocabulary } from "../data/german-a1-vocabulary";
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

export function useVocabularyReview() {
  const [reviews, setReviews] = useState<VocabularyReviewMap>(() =>
    reviewRepository.getReviews(),
  );
  const reviewsRef = useRef<VocabularyReviewMap>(reviews);
  const now = useSyncExternalStore(
    subscribeToClientTime,
    getClientTime,
    getServerTime,
  );
  const [reviewedToday, setReviewedToday] = useState(() =>
    reviewRepository.getReviewedToday(),
  );

  const { progress, isLoading: isProgressLoading } =
    useLearningProgress();

  const unlockedVocabulary = useMemo(() => {
    const completedLessonIds = new Set(
      progress.completedLessons.map(
        (completion) => `${completion.courseId}:${completion.lessonId}`
      )
    );

    return getUnlockedVocabulary(germanA1Vocabulary, completedLessonIds);
  }, [progress.completedLessons]);

  const dueVocabulary = useMemo(() => {
    return unlockedVocabulary.filter((item) => {
      const review = reviews[item.id];

      return !review || new Date(review.dueAt).getTime() <= now;
    });
  }, [reviews, unlockedVocabulary, now]);

  const reviewVocabulary = useCallback(
    (vocabularyId: string, rating: ReviewRating) => {
      const currentNow = Date.now();
      const nextReview = calculateNextReview(
        reviewsRef.current[vocabularyId],
        rating,
        vocabularyId,
        currentNow,
      );
      const updatedReviews = {
        ...reviewsRef.current,
        [vocabularyId]: nextReview,
      };

      reviewRepository.saveReviews(updatedReviews);
      reviewsRef.current = updatedReviews;
      clientTime = currentNow;
      setReviews(updatedReviews);
      setReviewedToday(reviewRepository.recordReview(currentNow));
      localProgressRepository.recordActivity({
        type: "vocabulary_reviewed",
        vocabularyId,
        occurredAt: new Date(currentNow).toISOString(),
      });
    },
    []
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
    unlockedVocabulary,
    dueVocabulary,
    isLoading: isProgressLoading,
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
