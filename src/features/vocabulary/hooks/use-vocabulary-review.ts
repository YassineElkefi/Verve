"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { germanA1Vocabulary } from "../data/german-a1-vocabulary";
import { reviewRepository } from "../lib/review-repository";
import type {
  ReviewRating,
  VocabularyReview,
  VocabularyReviewMap,
} from "../types/review";

function calculateNextReview(
  current: VocabularyReview | undefined,
  rating: ReviewRating,
  vocabularyId: string,
  nowMs: number
): VocabularyReview {
  const repetitions = current?.repetitions ?? 0;
  const previousInterval = current?.intervalDays ?? 0;
  const easeFactor = current?.easeFactor ?? 2.5;

  let nextRepetitions = repetitions;
  let nextInterval = previousInterval;
  let nextEaseFactor = easeFactor;

  switch (rating) {
    case "again":
      nextRepetitions = 0;
      nextInterval = 0;
      break;

    case "hard":
      nextInterval = Math.max(
        1,
        Math.round(previousInterval === 0 ? 1 : previousInterval * 1.2)
      );
      nextEaseFactor = Math.max(1.3, easeFactor - 0.15);
      break;

    case "good":
      nextRepetitions = repetitions + 1;

      if (repetitions === 0) {
        nextInterval = 1;
      } else if (repetitions === 1) {
        nextInterval = 3;
      } else {
        nextInterval = Math.max(1, Math.round(previousInterval * easeFactor));
      }
      break;

    case "easy":
      nextRepetitions = repetitions + 1;
      nextInterval = Math.max(
        4,
        Math.round((previousInterval || 3) * easeFactor * 1.3)
      );
      nextEaseFactor = easeFactor + 0.15;
      break;
  }

  const now = new Date(nowMs);
  const dueAt = new Date(nowMs);

  if (rating === "again") {
    dueAt.setMinutes(dueAt.getMinutes() + 10);
  } else {
    dueAt.setDate(dueAt.getDate() + nextInterval);
  }

  return {
    vocabularyId,
    repetitions: nextRepetitions,
    intervalDays: nextInterval,
    easeFactor: nextEaseFactor,
    dueAt: dueAt.toISOString(),
    lastReviewedAt: now.toISOString(),
  };
}

export function useVocabularyReview() {
  const [reviews, setReviews] = useState<VocabularyReviewMap>({});
  const [now, setNow] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setNow(Date.now());
    setReviews(reviewRepository.getReviews());
    setIsLoading(false);
  }, []);

  const dueVocabulary = useMemo(() => {
    if (now === null) return [];

    return germanA1Vocabulary.filter((item) => {
      const review = reviews[item.id];

      return !review || new Date(review.dueAt).getTime() <= now;
    });
  }, [reviews, now]);

  const reviewVocabulary = useCallback(
    (vocabularyId: string, rating: ReviewRating) => {
      const currentNow = Date.now();
      setNow(currentNow);

      setReviews((currentReviews) => {
        const nextReview = calculateNextReview(
          currentReviews[vocabularyId],
          rating,
          vocabularyId,
          currentNow
        );

        const updatedReviews = {
          ...currentReviews,
          [vocabularyId]: nextReview,
        };

        reviewRepository.saveReviews(updatedReviews);

        return updatedReviews;
      });
    },
    []
  );

  const getReview = useCallback(
    (vocabularyId: string) => reviews[vocabularyId],
    [reviews]
  );

  return {
    reviews,
    dueVocabulary,
    isLoading: isLoading || now === null,
    reviewVocabulary,
    getReview,
    totalVocabulary: germanA1Vocabulary.length,
    reviewedVocabulary: Object.keys(reviews).length,
  };
}
