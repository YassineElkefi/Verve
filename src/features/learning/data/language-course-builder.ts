import type {
  CefrLevel,
  CourseCurriculum,
  CourseLesson,
  CourseUnit,
} from "@/features/learning/types/course";
import type {
  AuthenticMaterial,
  ExerciseType,
  LessonContent,
  LessonExplanation,
  LessonQuestion,
} from "@/features/learning/types/lesson-content";
import type {
  VocabularyCategory,
  VocabularyItem,
} from "@/features/vocabulary/types/vocabulary";

export interface LanguageLessonSeed {
  title: string;
  description: string;
  focus: string;
  terms: [string, string, VocabularyCategory][];
  example: string;
  exampleTranslation: string;
  speakingPrompt: string;
  authenticMaterial?: AuthenticMaterial;
  bespokeQuestions?: GrammarQuestionSeed[];
}

/** [prompt, four options, index of the correct option, explanation, exerciseType?] */
export type GrammarQuestionSeed = [
  string,
  [string, string, string, string],
  number,
  string,
  ExerciseType?,
];

export interface LanguageUnitSeed {
  title: string;
  description: string;
  canDo?: string;
  lessons: LanguageLessonSeed[];
  grammarChecks?: GrammarQuestionSeed[];
}

export interface LanguageCourseSeed {
  id: string;
  language: string;
  languageCode: string;
  flag: string;
  title: string;
  description: string;
  level?: CefrLevel;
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

  const level: CefrLevel = seed.level ?? "A1";
  const allLessons = seed.units.flatMap((unit) => unit.lessons);
  const meanings = [
    ...new Set(allLessons.flatMap((lesson) => lesson.terms.map(([, translation]) => translation))),
  ];
  const terms = [
    ...new Set(allLessons.flatMap((lesson) => lesson.terms.map(([term]) => term))),
  ];
  const translations = [
    ...new Set(allLessons.map((lesson) => lesson.exampleTranslation)),
  ];
  if (meanings.length < 6 || terms.length < 6 || translations.length < 4) {
    throw new Error(`${seed.id} needs a broader phrase and example collection.`);
  }

  const lessonContent: Record<string, LessonContent> = {};
  let questionNumber = 0;
  const units: CourseUnit[] = seed.units.map((unit, unitIndex) => {
    const unitVocabulary: VocabularyItem[] = [];
    const grammarChecks = unit.grammarChecks ?? [];

    const lessons: CourseLesson[] = unit.lessons.map((lessonSeed, lessonIndex) => {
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
      // Review lessons recycle canonical vocabulary from earlier lessons in the unit
      // so spaced-repetition cards are never duplicated.
      const vocabulary: VocabularyItem[] =
        type === "review"
          ? unitVocabulary.filter((_, index) => index % 2 === 0).slice(0, 8)
          : lessonSeed.terms.map(([term, translation, category], termIndex) => ({
              id: `${seed.id}-${id}-word-${termIndex + 1}`,
              courseId: seed.id,
              lessonId: id,
              term,
              translation,
              languageCode: seed.languageCode,
              example: lessonSeed.example,
              exampleTranslation: lessonSeed.exampleTranslation,
              category,
            }));

      const questions = buildQuestions({
        vocabulary,
        meanings,
        terms,
        translations,
        count: type === "review" ? 10 : 6,
        nextQuestionNumber: () => questionNumber++,
        example: lessonSeed.example,
        exampleTranslation: lessonSeed.exampleTranslation,
        grammarChecks,
        bespokeQuestions: lessonSeed.bespokeQuestions ?? [],
        language: seed.language,
      });

      lessonContent[id] = {
        id,
        courseId: seed.id,
        title: lesson.title,
        unitTitle: unit.title,
        introduction: lessonSeed.description,
        vocabulary,
        explanations: buildExplanations(lessonSeed, unit, level, seed.language),
        ...(lessonSeed.authenticMaterial
          ? { authenticMaterial: lessonSeed.authenticMaterial }
          : {}),
        questions,
        speakingExercise: {
          prompt: lessonSeed.speakingPrompt,
          instruction: `Say this naturally in ${seed.language}.`,
          promptKey: "lesson.speakingGenericPrompt",
          promptParams: { focus: lessonSeed.focus, language: seed.language },
          expectedAnswers: [lessonSeed.example],
        },
        completionMessage: `You practised ${lesson.title.toLocaleLowerCase()}. Try using it in a real conversation.`,
        completionMessageKey: "lesson.completionPractised",
        completionMessageParams: { title: lesson.title.toLocaleLowerCase() },
        reminder: lessonSeed.focus,
      };

      if (type !== "review") unitVocabulary.push(...vocabulary);
      return lesson;
    });

    return {
      id: `unit-${unitIndex + 1}`,
      title: unit.title,
      description: unit.description,
      lessons,
    };
  });

  return {
    curriculum: {
      id: seed.id,
      language: seed.language,
      languageCode: seed.languageCode,
      flag: seed.flag,
      level,
      title: seed.title,
      titleKey: level === "A1" ? "course.title.a1" : "course.title.level",
      titleParams:
        level === "A1"
          ? { language: seed.language }
          : { language: seed.language, level, levelName: level },
      description: seed.description,
      units,
    },
    lessonContent,
  };
}

function buildExplanations(
  lessonSeed: LanguageLessonSeed,
  unit: LanguageUnitSeed,
  level: CefrLevel,
  language: string,
): LessonExplanation[] {
  return [
    {
      title: lessonSeed.focus,
      subtitle: `CEFR ${level} · ${language}`,
      subtitleKey: "lesson.explain.cefrSubtitle",
      subtitleParams: { level, language },
      description: lessonSeed.description,
      example: lessonSeed.example,
    },
    {
      title: "How it works",
      titleKey: "lesson.explain.howItWorks",
      subtitle: "Grammar & usage",
      subtitleKey: "lesson.explain.grammarUsage",
      description:
        unit.canDo ??
        `Use this language in context to express yourself clearly at CEFR ${level} level.`,
      ...(unit.canDo
        ? {}
        : {
            descriptionKey: "lesson.explain.fallbackCanDo" as const,
            descriptionParams: { level },
          }),
      example: lessonSeed.example,
    },
    {
      title: "In conversation",
      titleKey: "lesson.explain.inConversation",
      subtitle: "Meaning in context",
      subtitleKey: "lesson.explain.meaningInContext",
      description: `“${lessonSeed.example}” means “${lessonSeed.exampleTranslation}”. Notice how the key expressions fit together naturally.`,
      descriptionKey: "lesson.explain.inConversationBody",
      descriptionParams: {
        example: lessonSeed.example,
        translation: lessonSeed.exampleTranslation,
      },
      example: lessonSeed.example,
    },
  ];
}

interface QuestionBuildInput {
  vocabulary: readonly VocabularyItem[];
  meanings: readonly string[];
  terms: readonly string[];
  translations: readonly string[];
  count: number;
  nextQuestionNumber: () => number;
  example: string;
  exampleTranslation: string;
  grammarChecks: readonly GrammarQuestionSeed[];
  bespokeQuestions: readonly GrammarQuestionSeed[];
  language: string;
}

function buildQuestions(input: QuestionBuildInput): LessonQuestion[] {
  const {
    vocabulary,
    meanings,
    terms,
    translations,
    count,
    nextQuestionNumber,
    example,
    exampleTranslation,
    grammarChecks,
    bespokeQuestions,
    language,
  } = input;

  const questions: LessonQuestion[] = [];
  const usedPrompts = new Set<string>();

  function addUnique(question: LessonQuestion) {
    if (usedPrompts.has(question.prompt)) return;
    usedPrompts.add(question.prompt);
    questions.push(question);
  }

  function pickDistractors(
    pool: readonly string[],
    correct: string,
    offset: number,
    amount = 3,
  ): string[] {
    const candidates = pool.filter((value) => value !== correct);
    const chosen: string[] = [];
    for (let index = 0; index < candidates.length && chosen.length < amount; index++) {
      const candidate = candidates[(offset + index) % candidates.length];
      if (!chosen.includes(candidate)) chosen.push(candidate);
    }
    return chosen;
  }

  function withCorrect(
    correct: string,
    distractors: readonly string[],
    offset: number,
  ): { options: string[]; correct: number } {
    const position = offset % 4;
    const options = [...distractors.slice(0, 3)];
    options.splice(position, 0, correct);
    return { options, correct: position };
  }

  // 1. Listening comprehension
  const first = vocabulary[0];
  if (first) {
    const { options, correct } = withCorrect(
      first.translation,
      pickDistractors(meanings, first.translation, nextQuestionNumber()),
      nextQuestionNumber(),
    );
    addUnique({
      prompt: "Listen to the phrase. What does it mean?",
      promptKey: "lesson.q.listenMeaning",
      audioText: example,
      options,
      correct,
      explanation: `“${first.term}” means “${first.translation}.”`,
      explanationKey: "lesson.q.explainMeans",
      explanationParams: { term: first.term, translation: first.translation },
    });
  }

  // 2. Prioritise authored bespoke exercises (used heavily in B2–C2 courses)
  for (let index = 0; index < bespokeQuestions.length && questions.length < count - 1; index++) {
    const [prompt, options, correct, explanation, exerciseType] = bespokeQuestions[index];
    addUnique({
      prompt,
      options: [...options],
      correct,
      explanation,
      ...(exerciseType ? { exerciseType } : {}),
    });
  }

  // 3. Authored grammar / usage checks
  for (let index = 0; index < grammarChecks.length && questions.length < count - 1; index++) {
    const [prompt, options, correct, explanation, exerciseType] = grammarChecks[index];
    addUnique({
      prompt,
      options: [...options],
      correct,
      explanation,
      ...(exerciseType ? { exerciseType } : {}),
    });
  }

  // 4. Vocabulary, translation and sentence completion
  for (let index = 0; index < vocabulary.length && questions.length < count; index++) {
    const item = vocabulary[index];
    const rotation = nextQuestionNumber();

    const meaningOptions = withCorrect(
      item.translation,
      pickDistractors(meanings, item.translation, rotation),
      rotation + index,
    );
    addUnique({
      prompt: `What does “${item.term}” mean?`,
      promptKey: "lesson.q.whatMeans",
      promptParams: { term: item.term },
      options: meaningOptions.options,
      correct: meaningOptions.correct,
      explanation: `“${item.term}” means “${item.translation}.”`,
      explanationKey: "lesson.q.explainMeans",
      explanationParams: { term: item.term, translation: item.translation },
    });

    if (questions.length >= count) break;

    const termOptions = withCorrect(
      item.term,
      pickDistractors(terms, item.term, rotation + 1),
      rotation + index + 1,
    );
    addUnique({
      prompt: `How do you say “${item.translation}” in ${language}?`,
      promptKey: "lesson.q.howToSay",
      promptParams: { translation: item.translation, language },
      options: termOptions.options,
      correct: termOptions.correct,
      explanation: `“${item.translation}” is “${item.term}” in ${language}.`,
      explanationKey: "lesson.q.explainHowToSay",
      explanationParams: { translation: item.translation, term: item.term, language },
    });

    if (questions.length >= count) break;

    const hasTerm = example
      .toLocaleLowerCase()
      .includes(item.term.toLocaleLowerCase());
    const maskedSentence = hasTerm
      ? example.replace(new RegExp(escapeRegExp(item.term), "i"), "______")
      : "";
    const gapPrompt = hasTerm
      ? `Complete the sentence: “${maskedSentence}”`
      : `Which expression belongs to “${example}”?`;
    const gapOptions = withCorrect(
      item.term,
      pickDistractors(terms, item.term, rotation + 2),
      rotation + index + 2,
    );
    addUnique({
      prompt: gapPrompt,
      promptKey: hasTerm ? "lesson.q.completeSentence" : "lesson.q.whichBelongs",
      promptParams: hasTerm ? { sentence: maskedSentence } : { example },
      options: gapOptions.options,
      correct: gapOptions.correct,
      explanation: `“${example}” means “${exampleTranslation}” and uses “${item.term}.”`,
      explanationKey: "lesson.q.explainComplete",
      explanationParams: {
        example,
        translation: exampleTranslation,
        term: item.term,
      },
    });
  }

  // 5. Reading comprehension
  if (questions.length < count) {
    const readingOptions = withCorrect(
      exampleTranslation,
      pickDistractors(translations, exampleTranslation, nextQuestionNumber()),
      nextQuestionNumber(),
    );
    addUnique({
      prompt: `Read carefully: “${example}” — what does it mean?`,
      promptKey: "lesson.q.readCarefully",
      promptParams: { example },
      options: readingOptions.options,
      correct: readingOptions.correct,
      explanation: `“${example}” translates as “${exampleTranslation}.”`,
      explanationKey: "lesson.q.explainRead",
      explanationParams: { example, translation: exampleTranslation },
    });
  }

  // Fill remaining review slots with cycling vocabulary checks.
  let cycle = 0;
  while (questions.length < count && vocabulary.length > 0) {
    const item = vocabulary[cycle % vocabulary.length];
    const rotation = nextQuestionNumber();
    const options = withCorrect(
      item.translation,
      pickDistractors(meanings, item.translation, rotation),
      rotation + cycle,
    );
    addUnique({
      prompt: `Review: what does “${item.term}” mean?`,
      promptKey: "lesson.q.reviewWhatMeans",
      promptParams: { term: item.term },
      options: options.options,
      correct: options.correct,
      explanation: `“${item.term}” means “${item.translation}.”`,
      explanationKey: "lesson.q.explainMeans",
      explanationParams: { term: item.term, translation: item.translation },
    });
    cycle += 1;
    if (cycle > vocabulary.length * 3) break;
  }

  return questions.slice(0, count);
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
