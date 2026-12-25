import type { VocabularyReviewMap } from "../types/review";

const STORAGE_KEY = "verve-vocabulary-reviews";

export const reviewRepository = {
  getReviews(): VocabularyReviewMap {
    if (typeof window === "undefined") {
      return {};
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (!stored) {
        return {};
      }

      return JSON.parse(stored) as VocabularyReviewMap;
    } catch {
      return {};
    }
  },

  saveReviews(reviews: VocabularyReviewMap): void {
    if (typeof window === "undefined") {
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  },
};