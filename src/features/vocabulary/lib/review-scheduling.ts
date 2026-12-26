import type {
  ReviewRating,
  VocabularyReview,
} from "../types/review";

export function calculateNextReview(
  current: VocabularyReview | undefined,
  rating: ReviewRating,
  vocabularyId: string,
  nowMs: number,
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
      nextEaseFactor = Math.max(1.3, easeFactor - 0.2);
      break;

    case "hard":
      nextRepetitions += 1;
      nextInterval = Math.max(
        1,
        Math.ceil(previousInterval === 0 ? 1 : previousInterval * 1.2),
      );
      nextEaseFactor = Math.max(1.3, easeFactor - 0.15);
      break;

    case "good":
      nextRepetitions += 1;

      if (repetitions === 0) {
        nextInterval = 1;
      } else if (repetitions === 1) {
        nextInterval = 3;
      } else {
        nextInterval = Math.max(1, Math.round(previousInterval * easeFactor));
      }
      break;

    case "easy":
      nextRepetitions += 1;
      nextInterval = Math.max(
        4,
        Math.round((previousInterval || 3) * easeFactor * 1.3),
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
