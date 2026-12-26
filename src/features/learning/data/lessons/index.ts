import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Unit1 } from "./unit-1";
import { germanA1Unit2 } from "./unit-2";
import { germanA1Unit3 } from "./unit-3";
import { germanA1Unit4 } from "./unit-4";
import { validateGermanA1Lessons } from "./validate-german-a1-lessons";

export const germanA1Lessons: Record<string, LessonContent> = Object.fromEntries(
  [...germanA1Unit1, ...germanA1Unit2, ...germanA1Unit3, ...germanA1Unit4].map(
    (lesson) => [lesson.id, lesson],
  ),
);

const validationErrors = validateGermanA1Lessons(germanA1Lessons);
if (validationErrors.length > 0) {
  throw new Error(
    "Invalid German A1 lesson data:\n- " + validationErrors.join("\n- "),
  );
}
