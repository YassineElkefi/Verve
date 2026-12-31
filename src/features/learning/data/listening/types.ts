import type { CefrLevel } from "@/features/learning/types/course";

export interface ListeningQuestion {
  prompt: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
}

export interface ListeningDictationItem {
  sentence: string;
  translation: string;
  acceptedAnswers?: string[];
}

export interface ListeningTrackItem {
  id: string;
  languageCode: string;
  level: CefrLevel;
  title: string;
  context: string;
  transcript: string;
  translation: string;
  questions: ListeningQuestion[];
  dictation: ListeningDictationItem[];
}
