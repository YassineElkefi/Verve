import type { CourseCurriculum } from "@/features/learning/types/course";
import type { LessonContent } from "@/features/learning/types/lesson-content";

export interface RegisteredCourse {
  curriculum: CourseCurriculum;
  lessonContent: Record<string, LessonContent>;
}

export function validateRegistration({
  curriculum,
  lessonContent,
}: RegisteredCourse) {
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
      const format = question.format ?? "multiple-choice";
      if (format === "multiple-choice") {
        if (
          !Number.isInteger(question.correct) ||
          question.correct < 0 ||
          question.correct >= question.options.length
        ) {
          errors.push(`${lesson.id} has an invalid question answer.`);
        }
      } else if (format === "typing") {
        if (
          !question.acceptedAnswers ||
          question.acceptedAnswers.length === 0 ||
          question.acceptedAnswers.some((a) => !a.trim())
        ) {
          errors.push(`${lesson.id} has a typing question without accepted answers.`);
        }
      } else if (format === "dictation") {
        if (
          !question.audioText?.trim() ||
          !question.acceptedAnswers ||
          question.acceptedAnswers.length === 0 ||
          question.acceptedAnswers.some((a) => !a.trim())
        ) {
          errors.push(`${lesson.id} has an invalid dictation question.`);
        }
      } else if (format === "word-bank") {
        if (
          !question.wordBankTokens ||
          question.wordBankTokens.length < 2 ||
          question.wordBankTokens.some((t) => !t.trim())
        ) {
          errors.push(`${lesson.id} has an invalid word-bank question.`);
        }
      } else if (format === "matching") {
        if (
          !question.pairs ||
          question.pairs.length < 3 ||
          question.pairs.some((p) => !p.left.trim() || !p.right.trim())
        ) {
          errors.push(`${lesson.id} has an invalid matching question.`);
        }
      }
    }
    for (const item of content.vocabulary) {
      if (
        !item.id.startsWith(`${curriculum.id}-`) ||
        item.courseId !== curriculum.id ||
        (item.lessonId !== lesson.id && !lessonIds.has(item.lessonId)) ||
        item.languageCode !== curriculum.languageCode ||
        !item.term.trim() ||
        !item.translation.trim()
      ) {
        errors.push(`${lesson.id} has invalid vocabulary data.`);
      }
      if (item.lessonId === lesson.id && vocabularyIds.has(item.id)) {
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
