import type { LessonContent } from "@/features/learning/types/lesson-content";
import { getCanonicalVocabulary } from "../../vocabulary/lib/review-metrics.ts";
import { germanA1Course } from "./german-a1.ts";
import { germanA1Lessons } from "./lessons/index.ts";
import { arabicA1Course } from "./arabic-a1.ts";
import { englishA1Course } from "./english-a1.ts";
import { frenchA1Course } from "./french-a1.ts";
import { japaneseA1Course } from "./japanese-a1.ts";
import { russianA1Course } from "./russian-a1.ts";
import { spanishA1Course } from "./spanish-a1.ts";
import { italianA1Course } from "./italian-a1.ts";
import { turkishA1Course } from "./turkish-a1.ts";
import { generatedLevelCourses } from "./levels/index.ts";
import {
  validateRegistration,
  type RegisteredCourse,
} from "./validate-course-registration.ts";

export type { RegisteredCourse };

const courseRegistrations: RegisteredCourse[] = [
  {
    curriculum: germanA1Course,
    lessonContent: germanA1Lessons,
  },
  spanishA1Course,
  frenchA1Course,
  italianA1Course,
  englishA1Course,
  russianA1Course,
  arabicA1Course,
  japaneseA1Course,
  turkishA1Course,
  ...generatedLevelCourses,
];

export const registeredCourses: Record<string, RegisteredCourse> =
  Object.fromEntries(
    courseRegistrations.map((registration) => {
      validateRegistration(registration);
      return [registration.curriculum.id, registration];
    }),
  );

export function getRegisteredCourse(
  courseId: string,
): RegisteredCourse | undefined {
  return registeredCourses[courseId];
}

export function getRegisteredLesson(
  courseId: string,
  lessonId: string,
): LessonContent | undefined {
  return getRegisteredCourse(courseId)?.lessonContent[lessonId];
}

export function getCurriculumLessons(courseId: string) {
  return (
    getRegisteredCourse(courseId)?.curriculum.units.flatMap((unit) =>
      unit.lessons.map((lesson) => ({ ...lesson, unitTitle: unit.title })),
    ) ?? []
  );
}

export function getRegisteredVocabulary(courseId: string) {
  const course = getRegisteredCourse(courseId);
  return course
    ? getCanonicalVocabulary(Object.values(course.lessonContent))
    : [];
}

export function getAllRegisteredVocabulary() {
  return Object.keys(registeredCourses).flatMap(getRegisteredVocabulary);
}
