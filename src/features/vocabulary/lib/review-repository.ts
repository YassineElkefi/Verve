import type { VocabularyReviewMap } from "../types/review";

const STORAGE_KEY = "verve-vocabulary-reviews";
const ACTIVITY_STORAGE_KEY = "verve-vocabulary-review-activity";

interface ReviewActivity {
  date: string;
  reviewedCount: number;
}

function getLocalDateKey(timestamp: number): string {
  const date = new Date(timestamp);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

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

  getReviewedToday(nowMs?: number): number {
    if (typeof window === "undefined") {
      return 0;
    }

    try {
      const stored = localStorage.getItem(ACTIVITY_STORAGE_KEY);

      if (!stored) {
        return 0;
      }

      const activity = JSON.parse(stored) as ReviewActivity;
      const currentTime = nowMs ?? Date.now();

      return activity.date === getLocalDateKey(currentTime) &&
        Number.isInteger(activity.reviewedCount) &&
        activity.reviewedCount >= 0
        ? activity.reviewedCount
        : 0;
    } catch {
      return 0;
    }
  },

  recordReview(nowMs = Date.now()): number {
    if (typeof window === "undefined") {
      return 0;
    }

    const activity: ReviewActivity = {
      date: getLocalDateKey(nowMs),
      reviewedCount: this.getReviewedToday(nowMs) + 1,
    };

    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(activity));

    return activity.reviewedCount;
  },
};