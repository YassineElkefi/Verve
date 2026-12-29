
import type {
  MessageKey,
  TranslationParams,
} from "@/lib/i18n/dictionary";
import type { VocabularyItem } from "@/features/vocabulary/types/vocabulary";

export type AuthenticMaterialKind =
  | "article-excerpt"
  | "editorial"
  | "formal-letter"
  | "policy-brief"
  | "literary-excerpt"
  | "dialogue-transcript";

export interface AuthenticMaterial {
  kind: AuthenticMaterialKind;
  sourceLabel: string;
  title: string;
  body: string;
  translation: string;
  registerNote?: string;
}

export type ExerciseType =
  | "comprehension"
  | "register-shift"
  | "nuance"
  | "syntax"
  | "collocation"
  | "idiom";

export interface LessonExplanation {
  title: string;
  titleKey?: MessageKey;
  titleParams?: TranslationParams;
  subtitle: string;
  subtitleKey?: MessageKey;
  subtitleParams?: TranslationParams;
  description: string;
  descriptionKey?: MessageKey;
  descriptionParams?: TranslationParams;
  example: string;
}

export interface LessonQuestion {
  prompt: string;
  promptKey?: MessageKey;
  promptParams?: TranslationParams;
  options: string[];
  correct: number;
  explanation: string;
  explanationKey?: MessageKey;
  explanationParams?: TranslationParams;
  audioText?: string;
  exerciseType?: ExerciseType;
}

export interface SpeakingExercise {
  prompt: string;
  instruction: string;
  /** Locale-independent key resolved with the active app locale. */
  promptKey?: MessageKey;
  promptParams?: TranslationParams;
  expectedAnswers: string[];
}

export interface LessonContent {
  id: string;
  courseId: string;
  title: string;
  unitTitle: string;
  introduction: string;
  vocabulary: VocabularyItem[];
  explanations: LessonExplanation[];
  authenticMaterial?: AuthenticMaterial;
  questions: LessonQuestion[];
  speakingExercise: SpeakingExercise;
  completionMessage: string;
  completionMessageKey?: MessageKey;
  completionMessageParams?: TranslationParams;
  reminder: string;
}
