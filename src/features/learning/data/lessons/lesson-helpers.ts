import type { MessageKey } from "@/lib/i18n/dictionary";
import type {
  LessonContent,
  LessonExplanation,
  LessonQuestion,
  SpeakingExercise,
} from "@/features/learning/types/lesson-content";
import type {
  VocabularyCategory,
  VocabularyItem,
} from "@/features/vocabulary/types/vocabulary";
import { tokenizeForWordBank } from "../../lib/exercise-grading.ts";

export type LessonVocabularyTopic =
  | "alphabet"
  | "cafe"
  | "daily-life"
  | "directions"
  | "family"
  | "food"
  | "greetings"
  | "identity"
  | "introductions"
  | "languages"
  | "nationality"
  | "numbers"
  | "people"
  | "places"
  | "pronouns"
  | "routine"
  | "time"
  | "verbs";

const vocabularyCategoryByTopic: Record<
  LessonVocabularyTopic,
  VocabularyCategory
> = {
  alphabet: "alphabet",
  cafe: "food",
  "daily-life": "daily-life",
  directions: "travel",
  family: "family",
  food: "food",
  greetings: "greetings",
  identity: "introductions",
  introductions: "introductions",
  languages: "languages",
  nationality: "nationality",
  numbers: "numbers",
  people: "family",
  places: "travel",
  pronouns: "pronouns",
  routine: "daily-life",
  time: "daily-life",
  verbs: "daily-life",
};

export function vocab(
  lessonId: string,
  id: string,
  term: string,
  translation: string,
  pronunciation: string,
  example: string,
  exampleTranslation: string,
  topic: LessonVocabularyTopic,
): VocabularyItem {
  return {
    id: `german-a1-${id}`,
    courseId: "german-a1",
    lessonId,
    term,
    translation,
    languageCode: "de-DE",
    pronunciation,
    example,
    exampleTranslation,
    category: vocabularyCategoryByTopic[topic],
  };
}

function enrichGermanA1Questions(
  id: string,
  vocabulary: readonly VocabularyItem[],
  baseQuestions: readonly LessonQuestion[],
): LessonQuestion[] {
  const isReview =
    id === "lesson-5" ||
    id === "lesson-10" ||
    id === "lesson-15" ||
    id === "lesson-20";
  const extras: LessonQuestion[] = [];

  // 1. Matching pairs (4 pairs)
  const pairItems = vocabulary
    .filter(
      (item, index, list) =>
        list.findIndex((other) => other.term === item.term) === index &&
        list.findIndex((other) => other.translation === item.translation) === index,
    )
    .slice(0, 4);
  if (pairItems.length >= 3) {
    extras.push({
      format: "matching",
      prompt: "Match each German expression with its meaning.",
      promptKey: "lesson.q.matchPairs",
      promptParams: { language: "German" },
      options: [],
      correct: 0,
      pairs: pairItems.map((item) => ({
        left: item.term,
        right: item.translation,
      })),
      explanation: pairItems
        .map((item) => `“${item.term}” = ${item.translation}`)
        .join(" · "),
    });
  }

  // 2. Word bank from an example sentence with 3–10 words
  const exampleItem = vocabulary.find((item) => {
    const tokens = tokenizeForWordBank(item.example);
    return tokens.length >= 3 && tokens.length <= 10;
  });
  if (exampleItem) {
    const tokens = tokenizeForWordBank(exampleItem.example);
    const existing = new Set(tokens.map((t) => t.toLowerCase()));
    const distractors = vocabulary
      .flatMap((v) => tokenizeForWordBank(v.term))
      .filter((t) => t.length >= 2 && !existing.has(t.toLowerCase()))
      .filter((t, i, arr) => arr.indexOf(t) === i)
      .slice(0, 2);
    extras.push({
      format: "word-bank",
      prompt: `Build the German sentence for: “${exampleItem.exampleTranslation}”`,
      promptKey: "lesson.q.buildSentence",
      promptParams: {
        language: "German",
        translation: exampleItem.exampleTranslation,
      },
      options: [],
      correct: 0,
      wordBankTokens: tokens,
      wordBankDistractors: distractors,
      wordBankLanguageCode: "de-DE",
      explanation: `“${exampleItem.example}” means “${exampleItem.exampleTranslation}.”`,
      explanationKey: "lesson.q.explainRead",
      explanationParams: {
        example: exampleItem.example,
        translation: exampleItem.exampleTranslation,
      },
    });
  }

  // 3. Dictation
  const dictationItem =
    vocabulary.find((item) => !item.term.includes("...") && !item.term.includes("/")) ??
    vocabulary[0];
  if (dictationItem) {
    const cleanTerm = dictationItem.term.replace(/\s*\.\.\.\s*$/, "").trim();
    extras.push({
      format: "dictation",
      prompt: "Listen carefully and type what you hear in German.",
      promptKey: "lesson.q.dictation",
      promptParams: { language: "German" },
      audioText: cleanTerm,
      options: [],
      correct: 0,
      acceptedAnswers: [cleanTerm],
      typingLanguageCode: "de-DE",
      hint: dictationItem.pronunciation,
      explanation: `“${cleanTerm}” means “${dictationItem.translation}.”`,
      explanationKey: "lesson.q.explainMeans",
      explanationParams: {
        term: cleanTerm,
        translation: dictationItem.translation,
      },
    });
  }

  // 4. Typing
  const typingItem =
    vocabulary.find(
      (item) =>
        item.id !== dictationItem?.id &&
        !item.term.includes("...") &&
        !item.term.includes("/"),
    ) ?? vocabulary[1];
  if (typingItem) {
    const cleanTerm = typingItem.term.replace(/\s*\.\.\.\s*$/, "").trim();
    extras.push({
      format: "typing",
      prompt: `Type “${typingItem.translation}” in German.`,
      promptKey: "lesson.q.typeExpression",
      promptParams: { translation: typingItem.translation, language: "German" },
      options: [],
      correct: 0,
      acceptedAnswers: [cleanTerm],
      typingLanguageCode: "de-DE",
      hint: typingItem.pronunciation,
      explanation: `“${typingItem.translation}” is “${cleanTerm}” in German.`,
      explanationKey: "lesson.q.explainHowToSay",
      explanationParams: {
        translation: typingItem.translation,
        term: cleanTerm,
        language: "German",
      },
    });
  }

  const mcSlice = isReview
    ? baseQuestions.slice(0, Math.max(0, 10 - extras.length))
    : baseQuestions;
  const combined: LessonQuestion[] = [];
  const maxLen = Math.max(mcSlice.length, extras.length);
  for (let i = 0; i < maxLen; i++) {
    if (mcSlice[i]) combined.push(mcSlice[i]);
    if (extras[i]) combined.push(extras[i]);
  }
  return isReview ? combined.slice(0, 10) : combined;
}

export function lesson(
  id: string,
  title: string,
  unitTitle: string,
  introduction: string,
  vocabulary: VocabularyItem[],
  explanations: LessonExplanation[],
  questions: LessonQuestion[],
  reminder: string,
  completionMessage: string,
  speakingExercise: SpeakingExercise,
): LessonContent {
  return {
    id,
    courseId: "german-a1",
    title,
    unitTitle,
    introduction,
    vocabulary,
    explanations,
    questions: enrichGermanA1Questions(id, vocabulary, questions),
    speakingExercise: {
      ...speakingExercise,
      promptKey: `speaking.german-a1.${id}` as MessageKey,
    },
    reminder,
    completionMessage,
  };
}

export function selectVocabulary(
  lessons: readonly LessonContent[],
  vocabularyIds: readonly string[],
): VocabularyItem[] {
  const uniqueIds = new Set(vocabularyIds);
  if (uniqueIds.size !== vocabularyIds.length) {
    throw new Error("Review vocabulary IDs must be unique.");
  }

  const vocabulary = lessons.flatMap((lesson) =>
    lesson.vocabulary.filter((item) => item.lessonId === lesson.id),
  );
  const selected = vocabulary.filter((item) => uniqueIds.has(item.id));
  const selectedIds = new Set(selected.map((item) => item.id));
  if (selected.length !== selectedIds.size) {
    throw new Error("Review vocabulary sources contain duplicate IDs.");
  }
  if (selectedIds.size !== vocabularyIds.length) {
    const missingIds = vocabularyIds.filter((id) => !selectedIds.has(id));
    throw new Error(`Review vocabulary not found: ${missingIds.join(", ")}`);
  }

  return selected;
}
