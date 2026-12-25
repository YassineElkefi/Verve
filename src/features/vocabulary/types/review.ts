export type ReviewRating = "again" | "hard" | "good" | "easy";

export interface VocabularyReview {
  vocabularyId: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: string;
  lastReviewedAt: string | null;
}

export type VocabularyReviewMap = Record<string, VocabularyReview>;