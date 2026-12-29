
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

export type ExerciseFormat =
  | "multiple-choice"
  | "typing"
  | "word-bank"
  | "dictation"
  | "matching";

export interface MatchingPair {
  left: string;
  right: string;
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
  format?: ExerciseFormat;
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
  /** Accepted answers for typing and dictation exercises (first is canonical). */
  acceptedAnswers?: string[];
  /** Language code used for normalization, direction, and accent helper chips. */
  typingLanguageCode?: string;
  /** Optional hint (e.g. pronunciation reading) shown on demand. */
  hint?: string;
  /** Ordered target tokens for word-bank sentence assembly. */
  wordBankTokens?: string[];
  /** Extra distractor tokens mixed into the word bank. */
  wordBankDistractors?: string[];
  /** Language code of the word-bank tiles (for TTS and direction). */
  wordBankLanguageCode?: string;
  /** Term-to-translation pairs for matching exercises. */
  pairs?: MatchingPair[];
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
