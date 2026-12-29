import { germanA1Course } from "../german-a1.ts";
import type { LessonContent } from "@/features/learning/types/lesson-content";
import type { VocabularyItem } from "@/features/vocabulary/types/vocabulary";

export function validateGermanA1Lessons(
  lessons: Record<string, LessonContent>,
): string[] {
  const errors: string[] = [];
  const curriculumLessons = germanA1Course.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({ ...lesson, unitTitle: unit.title })),
  );
  const curriculumIds = new Set<string>();
  const vocabularyOwners = new Map<
    string,
    { lessonId: string; item: VocabularyItem }
  >();

  for (const [lessonIndex, curriculumLesson] of curriculumLessons.entries()) {
    if (curriculumIds.has(curriculumLesson.id)) {
      errors.push(`Duplicate curriculum lesson id: ${curriculumLesson.id}`);
    }
    curriculumIds.add(curriculumLesson.id);

    const content = lessons[curriculumLesson.id];
    if (!content) {
      errors.push(`Missing content for ${curriculumLesson.id}`);
      continue;
    }

    if (content.id !== curriculumLesson.id) {
      errors.push(
        `${curriculumLesson.id} has mismatched content id ${content.id}`,
      );
    }
    if (content.courseId !== germanA1Course.id) {
      errors.push(`${curriculumLesson.id} has an unexpected course id`);
    }
    if (content.unitTitle !== curriculumLesson.unitTitle) {
      errors.push(`${curriculumLesson.id} has an unexpected unit title`);
    }
    if (content.vocabulary.length === 0) {
      errors.push(`${curriculumLesson.id} has no vocabulary`);
    }
    if (content.explanations.length === 0) {
      errors.push(`${curriculumLesson.id} has no explanations`);
    }
    if (content.questions.length === 0) {
      errors.push(`${curriculumLesson.id} has no questions`);
    }
    if (!content.speakingExercise.prompt.trim()) {
      errors.push(`${curriculumLesson.id} has no speaking prompt`);
    }
    if (!content.speakingExercise.instruction.trim()) {
      errors.push(`${curriculumLesson.id} has no speaking instruction`);
    }
    if (
      content.speakingExercise.expectedAnswers.length < 2 ||
      content.speakingExercise.expectedAnswers.some((answer) => !answer.trim())
    ) {
      errors.push(
        `${curriculumLesson.id} must have at least two valid speaking answers`,
      );
    }
    if (!content.completionMessage.trim()) {
      errors.push(`${curriculumLesson.id} has no completion message`);
    }

    if (
      curriculumLesson.type === "review" &&
      content.questions.length !== 10
    ) {
      errors.push(`${curriculumLesson.id} must have 10 review questions`);
    }

    content.questions.forEach((question, questionIndex) => {
      const format = question.format ?? "multiple-choice";
      if (format === "multiple-choice") {
        if (
          !Number.isInteger(question.correct) ||
          question.correct < 0 ||
          question.correct >= question.options.length
        ) {
          errors.push(
            `${curriculumLesson.id} question ${questionIndex + 1} has an invalid correct answer index`,
          );
        }
      } else if (format === "typing") {
        if (!question.acceptedAnswers?.length) {
          errors.push(
            `${curriculumLesson.id} question ${questionIndex + 1} has no accepted typing answers`,
          );
        }
      } else if (format === "dictation") {
        if (!question.audioText?.trim() || !question.acceptedAnswers?.length) {
          errors.push(
            `${curriculumLesson.id} question ${questionIndex + 1} is missing dictation audio or answers`,
          );
        }
      } else if (format === "word-bank") {
        if (!question.wordBankTokens || question.wordBankTokens.length < 2) {
          errors.push(
            `${curriculumLesson.id} question ${questionIndex + 1} has invalid word-bank tokens`,
          );
        }
      } else if (format === "matching") {
        if (!question.pairs || question.pairs.length < 3) {
          errors.push(
            `${curriculumLesson.id} question ${questionIndex + 1} has invalid matching pairs`,
          );
        }
      }
      if (question.audioText !== undefined && !question.audioText.trim()) {
        errors.push(
          `${curriculumLesson.id} question ${questionIndex + 1} has empty listening audio`,
        );
      }
    });

    for (const item of content.vocabulary) {
      if (item.lessonId === content.id) {
        if (vocabularyOwners.has(item.id)) {
          errors.push(`Duplicate vocabulary id: ${item.id}`);
        } else {
          vocabularyOwners.set(item.id, {
            lessonId: content.id,
            item,
          });
        }
      } else if (curriculumLesson.type !== "review") {
        errors.push(
          `${item.id} belongs to ${item.lessonId}, not ${content.id}`,
        );
      } else {
        const ownerIndex = curriculumLessons.findIndex(
          (candidate) => candidate.id === item.lessonId,
        );
        const owner = vocabularyOwners.get(item.id);

        if (ownerIndex < 0 || ownerIndex >= lessonIndex) {
          errors.push(
            `${curriculumLesson.id} references vocabulary that is not owned by an earlier lesson: ${item.id}`,
          );
        } else if (!owner || owner.lessonId !== item.lessonId || owner.item !== item) {
          errors.push(
            `${curriculumLesson.id} must reference the original vocabulary item ${item.id}`,
          );
        }
      }

      if (item.courseId !== germanA1Course.id) {
        errors.push(`${item.id} has an unexpected course id`);
      }
    }
  }

  for (const lessonId of Object.keys(lessons)) {
    if (!curriculumIds.has(lessonId)) {
      errors.push(`Lesson content ${lessonId} is not in the curriculum`);
    }
  }

  const alphabet = new Set(
    lessons["lesson-3"]?.vocabulary.map((item) => item.term) ?? [],
  );
  for (const letter of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
    if (!alphabet.has(letter)) {
      errors.push(`Lesson 3 is missing the letter ${letter}`);
    }
  }
  for (const character of ["Ä", "Ö", "Ü", "ß"]) {
    if (!alphabet.has(character)) {
      errors.push(`Lesson 3 is missing ${character}`);
    }
  }

  const numbers = new Set(
    lessons["lesson-4"]?.vocabulary.map((item) => item.term) ?? [],
  );
  const expectedNumbers = [
    "null", "eins", "zwei", "drei", "vier", "fünf", "sechs",
    "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn",
    "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn",
    "neunzehn", "zwanzig",
  ];
  for (const number of expectedNumbers) {
    if (!numbers.has(number)) {
      errors.push(`Lesson 4 is missing the number ${number}`);
    }
  }

  return errors;
}
