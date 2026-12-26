import { requestJson } from "@/lib/api-client";
import type {
  ReviewRating,
  VocabularyReview,
  VocabularyReviewMap,
} from "../types/review";
import type { LearningActivity } from "@/features/progress/types/progress";
import { getReviewDayRange, type ReviewDayRange } from "./review-day";

export { getReviewDayRange } from "./review-day";

function getRangeQuery(range: ReviewDayRange): string {
  const query = new URLSearchParams({
    start: range.start,
    end: range.end,
  });
  return query.toString();
}

export const reviewRepository = {
  load(courseId: string, nowMs = Date.now()): Promise<{
    reviews: VocabularyReviewMap;
    reviewedToday: number;
  }> {
    const range = getReviewDayRange(nowMs);
    const query = new URLSearchParams(getRangeQuery(range));
    query.set("courseId", courseId);
    return requestJson(
      `/api/user/vocabulary?${query.toString()}`,
    );
  },

  saveReview(
    vocabularyId: string,
    rating: ReviewRating,
    nowMs = Date.now(),
  ): Promise<{
    review: VocabularyReview;
    activity: LearningActivity;
    reviewedToday: number;
  }> {
    const range = getReviewDayRange(nowMs);
    return requestJson(`/api/user/vocabulary?${getRangeQuery(range)}`, {
      method: "POST",
      body: JSON.stringify({
        vocabularyId,
        rating,
        eventId: crypto.randomUUID(),
      }),
    });
  },
};
