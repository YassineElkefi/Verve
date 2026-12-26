import { germanA1Lessons } from "@/features/learning/data/lessons";
import { getCanonicalVocabulary } from "../lib/review-metrics";

export const germanA1Vocabulary = getCanonicalVocabulary(
  Object.values(germanA1Lessons),
);
