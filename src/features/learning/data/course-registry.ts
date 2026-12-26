import type { CourseCurriculum } from "@/features/learning/types/course";
import type { LessonContent } from "@/features/learning/types/lesson-content";
import { germanA1Course } from "./german-a1";
import { germanA1Lessons } from "./lessons";

export interface RegisteredCourse {
  curriculum: CourseCurriculum;
  lessonContent: Record<string, LessonContent>;
}

export const registeredCourses: Record<string, RegisteredCourse> = {
  [germanA1Course.id]: {
    curriculum: germanA1Course,
    lessonContent: germanA1Lessons,
  },
};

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
