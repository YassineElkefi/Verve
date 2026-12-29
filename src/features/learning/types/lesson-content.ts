
import type {
  MessageKey,
  TranslationParams,
} from "@/lib/i18n/dictionary";
import type { VocabularyItem } from "@/features/vocabulary/types/vocabulary";

export interface LessonExplanation {
  title: string;
  subtitle: string;
  description: string;
  example: string;
}

export interface LessonQuestion {
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
  audioText?: string;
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
  questions: LessonQuestion[];
  speakingExercise: SpeakingExercise;
  completionMessage: string;
  reminder: string;
}
