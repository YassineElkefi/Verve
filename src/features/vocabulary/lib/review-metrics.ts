import type {
  VocabularyMastery,
  VocabularyReview,
} from "../types/review";
import type { VocabularyItem } from "../types/vocabulary";
import type { LessonContent } from "@/features/learning/types/lesson-content";

export interface VocabularyMasteryStats {
  new: number;
  learning: number;
  mastered: number;
}

export function getCanonicalVocabulary(
  lessons: readonly LessonContent[],
): VocabularyItem[] {
  return lessons.flatMap((lesson) =>
    lesson.vocabulary.filter((item) => item.lessonId === lesson.id),
  );
}

export function getVocabularyMastery(
  review: VocabularyReview | undefined,
): VocabularyMastery {
  if (!review) {
    return "new";
  }

  return review.repetitions >= 3 && review.intervalDays >= 7
    ? "mastered"
    : "learning";
}

export function getVocabularyMasteryStats(
  vocabulary: readonly VocabularyItem[],
  reviews: Record<string, VocabularyReview>,
): VocabularyMasteryStats {
  const stats: VocabularyMasteryStats = {
    new: 0,
    learning: 0,
    mastered: 0,
  };

  for (const item of vocabulary) {
    stats[getVocabularyMastery(reviews[item.id])] += 1;
  }

  return stats;
}

export function getUnlockedVocabulary(
  vocabulary: readonly VocabularyItem[],
  completedLessonIds: ReadonlySet<string>,
): VocabularyItem[] {
  const unlockedIds = new Set<string>();

  return vocabulary.filter((item) => {
    const lessonKey = `${item.courseId}:${item.lessonId}`;

    if (!completedLessonIds.has(lessonKey) || unlockedIds.has(item.id)) {
      return false;
    }

    unlockedIds.add(item.id);
    return true;
  });
}
