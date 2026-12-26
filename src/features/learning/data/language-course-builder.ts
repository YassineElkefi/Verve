import type {
  CourseCurriculum,
  CourseLesson,
  CourseUnit,
} from "@/features/learning/types/course";
import type { LessonContent, LessonQuestion } from "@/features/learning/types/lesson-content";
import type { VocabularyCategory, VocabularyItem } from "@/features/vocabulary/types/vocabulary";

export interface LanguageLessonSeed {
  title: string;
  description: string;
  focus: string;
  terms: [string, string, VocabularyCategory][];
  example: string;
  exampleTranslation: string;
  speakingPrompt: string;
}

export interface LanguageUnitSeed {
  title: string;
  description: string;
  lessons: LanguageLessonSeed[];
}

export interface LanguageCourseSeed {
  id: string;
  language: string;
  languageCode: string;
  flag: string;
  title: string;
  description: string;
  units: LanguageUnitSeed[];
}

export interface BuiltLanguageCourse {
  curriculum: CourseCurriculum;
  lessonContent: Record<string, LessonContent>;
}

export function buildLanguageCourse(seed: LanguageCourseSeed): BuiltLanguageCourse {
  if (seed.units.length !== 4 || seed.units.some((unit) => unit.lessons.length !== 5)) {
    throw new Error(`${seed.id} must contain four units with five lessons each.`);
  }
  if (
    seed.units.some((unit) =>
      unit.lessons.some(
        (lesson) =>
          !lesson.title.trim() ||
          !lesson.description.trim() ||
          !lesson.focus.trim() ||
          lesson.terms.length < 3 ||
          lesson.terms.some(
            ([term, translation]) => !term.trim() || !translation.trim(),
          ) ||
          !lesson.example.trim() ||
          !lesson.exampleTranslation.trim() ||
          !lesson.speakingPrompt.trim(),
      ),
    )
  ) {
    throw new Error(`${seed.id} contains incomplete lesson data.`);
  }

  const meanings = [
    ...new Set(seed.units.flatMap((unit) => unit.lessons.flatMap((lesson) =>
      lesson.terms.map(([, translation]) => translation),
    ))),
  ];
  if (meanings.length < 4) {
    throw new Error(`${seed.id} needs at least four distinct vocabulary meanings.`);
  }

  const lessonContent: Record<string, LessonContent> = {};
  let questionNumber = 0;
  const units: CourseUnit[] = seed.units.map((unit, unitIndex) => ({
    id: `unit-${unitIndex + 1}`,
    title: unit.title,
    description: unit.description,
    lessons: unit.lessons.map((lessonSeed, lessonIndex) => {
      const lessonNumber = unitIndex * 5 + lessonIndex + 1;
      const id = `lesson-${lessonNumber}`;
      const type = lessonIndex === 4 ? "review" : "lesson";
      const lesson: CourseLesson = {
        id,
        title: lessonSeed.title,
        description: lessonSeed.description,
        duration: type === "review" ? 10 : 12,
        type,
        status: "available",
      };
      const vocabulary: VocabularyItem[] = lessonSeed.terms.map(
        ([term, translation, category], termIndex) => ({
          id: `${seed.id}-${id}-word-${termIndex + 1}`,
          courseId: seed.id,
          lessonId: id,
          term,
          translation,
          languageCode: seed.languageCode,
          example: lessonSeed.example,
          exampleTranslation: lessonSeed.exampleTranslation,
          category,
        }),
      );
      const questions = buildQuestions(
        vocabulary,
        meanings,
        type === "review" ? 10 : vocabulary.length,
        () => questionNumber++,
        lessonSeed.example,
      );

      lessonContent[id] = {
        id,
        courseId: seed.id,
        title: lesson.title,
        unitTitle: unit.title,
        introduction: lessonSeed.description,
        vocabulary,
        explanations: [
          {
            title: lessonSeed.focus,
            subtitle: `A1 · ${seed.language}`,
            description: lessonSeed.description,
            example: lessonSeed.example,
          },
        ],
        questions,
        speakingExercise: {
          prompt: lessonSeed.speakingPrompt,
          instruction: `Say this naturally in ${seed.language}.`,
          expectedAnswers: [lessonSeed.example],
        },
        completionMessage: `You practised ${lesson.title.toLocaleLowerCase()}. Try using it in a real conversation.`,
        reminder: lessonSeed.focus,
      };

      return lesson;
    }),
  }));

  return {
    curriculum: {
      id: seed.id,
      language: seed.language,
      languageCode: seed.languageCode,
      flag: seed.flag,
      level: "A1",
      title: seed.title,
      description: seed.description,
      units,
    },
    lessonContent,
  };
}

function buildQuestions(
  vocabulary: VocabularyItem[],
  meanings: string[],
  count: number,
  nextQuestionNumber: () => number,
  audioText: string,
): LessonQuestion[] {
  return Array.from({ length: count }, (_, index) => {
    const item = vocabulary[index % vocabulary.length];
    const distractors = meanings.filter(
      (meaning) => meaning !== item.translation,
    );
    const offset = nextQuestionNumber() % distractors.length;
    const options = Array.from({ length: 3 }, (_, distractorIndex) =>
      distractors[(offset + distractorIndex) % distractors.length],
    );
    const correct = (index + Math.floor(index / vocabulary.length)) % 4;
    options.splice(correct, 0, item.translation);

    return {
      prompt:
        index === 0
          ? "Listen to the phrase. What does it mean?"
          : `What does “${item.term}” mean?`,
      options,
      correct,
      explanation: `“${item.term}” means “${item.translation}.”`,
      ...(index === 0 ? { audioText } : {}),
    };
  });
}

