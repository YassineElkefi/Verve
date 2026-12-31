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

import { getPronunciation } from "../lib/pronunciation.ts";
import {
  isNonLatinLanguage,
  tokenizeForWordBank,
} from "../lib/exercise-grading.ts";
import { a1UnitEnrichments } from "./a1-enrichments.ts";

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
    const unitEnrichment = a1UnitEnrichments[seed.id]?.[unitIndex];
    const grammarChecks = [
      ...(unit.grammarChecks ?? []),
      ...(unitEnrichment?.bespokeQuestions ?? []),
    ];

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
              pronunciation: getPronunciation(term, seed.languageCode),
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
        languageCode: seed.languageCode,
        isReview: type === "review",
      });

      const effectiveAuthenticMaterial =
        lessonSeed.authenticMaterial ??
        (lessonIndex === 0 || lessonIndex === 3
          ? unitEnrichment?.authenticMaterial
          : undefined);
      const explanations = buildExplanations(
        lessonSeed,
        unit,
        level,
        seed.language,
      );
      if (unitEnrichment?.cultureNote) {
        explanations.push(unitEnrichment.cultureNote);
      }

      lessonContent[id] = {
        id,
        courseId: seed.id,
        title: lesson.title,
        unitTitle: unit.title,
        introduction: lessonSeed.description,
        vocabulary,
        explanations,
        ...(effectiveAuthenticMaterial
          ? { authenticMaterial: effectiveAuthenticMaterial }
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
  languageCode: string;
  isReview: boolean;
}

function buildAcceptedVariants(
  term: string,
  pronunciation: string | undefined,
  languageCode: string,
): string[] {
  const variants = new Set<string>([term.trim()]);
  if (term.includes("/")) {
    for (const part of term.split("/")) {
      const cleaned = part.trim();
      if (cleaned) variants.add(cleaned);
    }
  }
  if (isNonLatinLanguage(languageCode) && pronunciation?.trim()) {
    variants.add(pronunciation.trim());
    if (pronunciation.includes("/")) {
      for (const part of pronunciation.split("/")) {
        const cleaned = part.trim();
        if (cleaned) variants.add(cleaned);
      }
    }
  }
  return [...variants];
}

function pickWordDistractors(
  pool: readonly string[],
  existingTokens: readonly string[],
  offset: number,
  amount = 2,
): string[] {
  const existing = new Set(existingTokens.map((t) => t.toLowerCase()));
  const candidates: string[] = [];
  for (const phrase of pool) {
    for (const token of tokenizeForWordBank(phrase)) {
      if (token.length >= 2 && !existing.has(token.toLowerCase())) {
        candidates.push(token);
      }
    }
  }
  const unique = [...new Set(candidates)];
  const chosen: string[] = [];
  for (let i = 0; i < unique.length && chosen.length < amount; i++) {
    const word = unique[(offset + i) % unique.length];
    if (!chosen.includes(word)) chosen.push(word);
  }
  return chosen;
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
    languageCode,
    isReview,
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

  // Reserve slots for the 4 rich interactive formats so every lesson feels varied.
  const interactiveFormats: LessonQuestion[] = [];

  // A. Matching (3–4 term ↔ meaning pairs)
  const uniquePairs = vocabulary
    .filter(
      (item, index, list) =>
        list.findIndex((other) => other.term === item.term) === index &&
        list.findIndex((other) => other.translation === item.translation) === index,
    )
    .slice(0, isReview ? 4 : Math.min(4, vocabulary.length));
  if (uniquePairs.length >= 3) {
    interactiveFormats.push({
      format: "matching",
      prompt: `Match each ${language} expression with its meaning.`,
      promptKey: "lesson.q.matchPairs",
      promptParams: { language },
      options: [],
      correct: 0,
      pairs: uniquePairs.map((item) => ({
        left: item.term,
        right: item.translation,
      })),
      explanation: uniquePairs
        .map((item) => `“${item.term}” = ${item.translation}`)
        .join(" · "),
    });
  }

  // B. Word bank (sentence assembly)
  const isJapanese = languageCode.toLowerCase().startsWith("ja");
  const targetTokens = isJapanese ? [] : tokenizeForWordBank(example);
  if (targetTokens.length >= 3 && targetTokens.length <= 10) {
    interactiveFormats.push({
      format: "word-bank",
      prompt: `Build the ${language} sentence for: “${exampleTranslation}”`,
      promptKey: "lesson.q.buildSentence",
      promptParams: { language, translation: exampleTranslation },
      options: [],
      correct: 0,
      wordBankTokens: targetTokens,
      wordBankDistractors: pickWordDistractors(
        terms,
        targetTokens,
        nextQuestionNumber(),
        2,
      ),
      wordBankLanguageCode: languageCode,
      explanation: `“${example}” means “${exampleTranslation}.”`,
      explanationKey: "lesson.q.explainRead",
      explanationParams: { example, translation: exampleTranslation },
    });
  } else {
    const translationTokens = tokenizeForWordBank(exampleTranslation);
    if (translationTokens.length >= 3 && translationTokens.length <= 10) {
      interactiveFormats.push({
        format: "word-bank",
        prompt: `Arrange the words to translate: “${example}”`,
        promptKey: "lesson.q.buildTranslation",
        promptParams: { example },
        options: [],
        correct: 0,
        wordBankTokens: translationTokens,
        wordBankDistractors: pickWordDistractors(
          meanings,
          translationTokens,
          nextQuestionNumber(),
          2,
        ),
        wordBankLanguageCode: "en-GB",
        explanation: `“${example}” translates as “${exampleTranslation}.”`,
        explanationKey: "lesson.q.explainRead",
        explanationParams: { example, translation: exampleTranslation },
      });
    }
  }

  // C. Dictation (listen & type what you hear)
  const dictationItem =
    vocabulary.find((item) => !item.term.includes("/")) ?? vocabulary[0];
  if (dictationItem) {
    interactiveFormats.push({
      format: "dictation",
      prompt: `Listen carefully and type what you hear in ${language}.`,
      promptKey: "lesson.q.dictation",
      promptParams: { language },
      audioText: dictationItem.term,
      options: [],
      correct: 0,
      acceptedAnswers: buildAcceptedVariants(
        dictationItem.term,
        dictationItem.pronunciation,
        languageCode,
      ),
      typingLanguageCode: languageCode,
      hint: dictationItem.pronunciation,
      explanation: `“${dictationItem.term}” means “${dictationItem.translation}.”`,
      explanationKey: "lesson.q.explainMeans",
      explanationParams: {
        term: dictationItem.term,
        translation: dictationItem.translation,
      },
    });
  }

  // D. Typing (active recall)
  const typingItem =
    vocabulary.find(
      (item) => item.term !== dictationItem?.term && !item.term.includes("/"),
    ) ??
    vocabulary[1] ??
    vocabulary[0];
  if (typingItem) {
    interactiveFormats.push({
      format: "typing",
      prompt: `Type “${typingItem.translation}” in ${language}.`,
      promptKey: "lesson.q.typeExpression",
      promptParams: { translation: typingItem.translation, language },
      options: [],
      correct: 0,
      acceptedAnswers: buildAcceptedVariants(
        typingItem.term,
        typingItem.pronunciation,
        languageCode,
      ),
      typingLanguageCode: languageCode,
      hint: typingItem.pronunciation,
      explanation: `“${typingItem.translation}” is “${typingItem.term}” in ${language}.`,
      explanationKey: "lesson.q.explainHowToSay",
      explanationParams: {
        translation: typingItem.translation,
        term: typingItem.term,
        language,
      },
    });
  }

  const mcBudget = Math.max(2, count - interactiveFormats.length);
  const mcQuestions: LessonQuestion[] = [];

  function addMc(question: LessonQuestion) {
    if (mcQuestions.length >= mcBudget) return;
    if (usedPrompts.has(question.prompt)) return;
    usedPrompts.add(question.prompt);
    mcQuestions.push(question);
  }

  // 1. Prioritise authored bespoke exercises (used heavily in B2–C2 courses)
  for (let index = 0; index < bespokeQuestions.length && mcQuestions.length < mcBudget; index++) {
    const [prompt, options, correct, explanation, exerciseType] = bespokeQuestions[index];
    addMc({
      format: "multiple-choice",
      prompt,
      options: [...options],
      correct,
      explanation,
      ...(exerciseType ? { exerciseType } : {}),
    });
  }

  // 2. Authored grammar / usage checks
  for (let index = 0; index < grammarChecks.length && mcQuestions.length < mcBudget; index++) {
    const [prompt, options, correct, explanation, exerciseType] = grammarChecks[index];
    addMc({
      format: "multiple-choice",
      prompt,
      options: [...options],
      correct,
      explanation,
      ...(exerciseType ? { exerciseType } : {}),
    });
  }

  // 3. Listening comprehension MC (when space remains)
  const first = vocabulary[0];
  if (first && mcQuestions.length < mcBudget) {
    const { options, correct } = withCorrect(
      first.translation,
      pickDistractors(meanings, first.translation, nextQuestionNumber()),
      nextQuestionNumber(),
    );
    addMc({
      format: "multiple-choice",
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

  // 4. Vocabulary, translation and sentence completion MC
  for (let index = 0; index < vocabulary.length && mcQuestions.length < mcBudget; index++) {
    const item = vocabulary[index];
    const rotation = nextQuestionNumber();

    const meaningOptions = withCorrect(
      item.translation,
      pickDistractors(meanings, item.translation, rotation),
      rotation + index,
    );
    addMc({
      format: "multiple-choice",
      prompt: `What does “${item.term}” mean?`,
      promptKey: "lesson.q.whatMeans",
      promptParams: { term: item.term },
      options: meaningOptions.options,
      correct: meaningOptions.correct,
      explanation: `“${item.term}” means “${item.translation}.”`,
      explanationKey: "lesson.q.explainMeans",
      explanationParams: { term: item.term, translation: item.translation },
    });

    if (mcQuestions.length >= mcBudget) break;

    const termOptions = withCorrect(
      item.term,
      pickDistractors(terms, item.term, rotation + 1),
      rotation + index + 1,
    );
    addMc({
      format: "multiple-choice",
      prompt: `How do you say “${item.translation}” in ${language}?`,
      promptKey: "lesson.q.howToSay",
      promptParams: { translation: item.translation, language },
      options: termOptions.options,
      correct: termOptions.correct,
      explanation: `“${item.translation}” is “${item.term}” in ${language}.`,
      explanationKey: "lesson.q.explainHowToSay",
      explanationParams: { translation: item.translation, term: item.term, language },
    });

    if (mcQuestions.length >= mcBudget) break;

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
    addMc({
      format: "multiple-choice",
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

  // 5. Reading comprehension MC
  if (mcQuestions.length < mcBudget) {
    const readingOptions = withCorrect(
      exampleTranslation,
      pickDistractors(translations, exampleTranslation, nextQuestionNumber()),
      nextQuestionNumber(),
    );
    addMc({
      format: "multiple-choice",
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

  // Interleave multiple-choice and interactive formats so consecutive questions vary in feel.
  // mcQuestions are already deduplicated in usedPrompts; interactiveFormats are checked against usedPrompts.
  const maxLen = Math.max(mcQuestions.length, interactiveFormats.length);
  for (let i = 0; i < maxLen; i++) {
    if (mcQuestions[i]) questions.push(mcQuestions[i]);
    if (interactiveFormats[i]) addUnique(interactiveFormats[i]);
  }

  // Fill any remaining review slots with cycling vocabulary checks.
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
      format: "multiple-choice",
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
