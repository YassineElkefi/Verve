import type { CourseCurriculum } from "@/features/learning/types/course";
import type { LessonContent } from "@/features/learning/types/lesson-content";
import { getCanonicalVocabulary } from "@/features/vocabulary/lib/review-metrics";
import { germanA1Course } from "./german-a1";
import { germanA1Lessons } from "./lessons";
import { englishA1Course } from "./english-a1";
import { frenchA1Course } from "./french-a1";
import { russianA1Course } from "./russian-a1";
import { spanishA1Course } from "./spanish-a1";
import { italianA1Course } from "./italian-a1";

export interface RegisteredCourse {
  curriculum: CourseCurriculum;
  lessonContent: Record<string, LessonContent>;
}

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

function validateRegistration({ curriculum, lessonContent }: RegisteredCourse) {
  const errors: string[] = [];
  const lessons = curriculum.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({ ...lesson, unitTitle: unit.title })),
  );
  const lessonIds = new Set<string>();
  const vocabularyIds = new Set<string>();

  for (const lesson of lessons) {
    if (lessonIds.has(lesson.id)) {
      errors.push(`Duplicate lesson ID ${lesson.id}.`);
    }
    lessonIds.add(lesson.id);
    const content = lessonContent[lesson.id];
    if (!content) {
      errors.push(`Missing content for ${lesson.id}.`);
      continue;
    }
    if (
      content.id !== lesson.id ||
      content.courseId !== curriculum.id ||
      content.unitTitle !== lesson.unitTitle
    ) {
      errors.push(`${lesson.id} content does not match its curriculum entry.`);
    }
    if (
      content.vocabulary.length === 0 ||
      content.explanations.length === 0 ||
      content.questions.length === 0 ||
      !content.speakingExercise.prompt.trim() ||
      content.speakingExercise.expectedAnswers.length === 0 ||
      content.speakingExercise.expectedAnswers.some((answer) => !answer.trim())
    ) {
      errors.push(`${lesson.id} is missing a playable lesson stage.`);
    }
    if (lesson.type === "review" && content.questions.length !== 10) {
      errors.push(`${lesson.id} must have 10 review questions.`);
    }

    for (const question of content.questions) {
      if (
        !Number.isInteger(question.correct) ||
        question.correct < 0 ||
        question.correct >= question.options.length
      ) {
        errors.push(`${lesson.id} has an invalid question answer.`);
      }
    }
    for (const item of content.vocabulary) {
      if (
        !item.id.startsWith(`${curriculum.id}-`) ||
        item.courseId !== curriculum.id ||
        item.lessonId !== lesson.id &&
          !lessonIds.has(item.lessonId) ||
        item.languageCode !== curriculum.languageCode ||
        !item.term.trim() ||
        !item.translation.trim()
      ) {
        errors.push(`${lesson.id} has invalid vocabulary data.`);
      }
      if (
        item.lessonId === lesson.id &&
        vocabularyIds.has(item.id)
      ) {
        errors.push(`Duplicate vocabulary ID ${item.id}.`);
      }
      if (item.lessonId === lesson.id) vocabularyIds.add(item.id);
    }
  }

  for (const lessonId of Object.keys(lessonContent)) {
    if (!lessonIds.has(lessonId)) {
      errors.push(`Lesson content ${lessonId} is not in the curriculum.`);
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `Invalid ${curriculum.id} course registration:\n- ${errors.join("\n- ")}`,
    );
  }
}
