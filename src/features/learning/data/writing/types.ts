import type { CefrLevel } from "@/features/learning/types/course";

export interface WritingGuidedItem {
  prompt: string;
  hint?: string;
  acceptedAnswers: string[];
  grammarNote: string;
}

export interface WritingTrackItem {
  id: string;
  languageCode: string;
  level: CefrLevel;
  title: string;
  scenario: string;
  register: string;
  minWords: number;
  targetWords: number;
  requiredPhrases: string[];
  checklist: string[];
  modelAnswer: string;
  modelTranslation: string;
  guidedDrills: WritingGuidedItem[];
}
