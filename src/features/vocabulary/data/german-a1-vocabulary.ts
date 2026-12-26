import { germanA1Lessons } from "@/features/learning/data/lessons";

export const germanA1Vocabulary = Object.values(germanA1Lessons).flatMap(
  (lesson) =>
    lesson.vocabulary.filter((item) => item.lessonId === lesson.id),
);
