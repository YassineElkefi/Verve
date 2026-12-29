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
    questions,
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
