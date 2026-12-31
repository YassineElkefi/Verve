import type { CefrLevel } from "@/features/learning/types/course";

export type GrammarCategory =
  | "foundations"
  | "word-order"
  | "nouns-articles"
  | "verbs-tenses"
  | "pronouns-cases"
  | "connectors-style";

export interface GrammarTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface GrammarExample {
  sentence: string;
  translation: string;
  note?: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface GrammarQuickCheck {
  prompt: string;
  options: [string, string, string, string];
  correct: number;
  explanation: string;
}

export interface GrammarTopic {
  id: string;
  languageCode: string;
  level: CefrLevel;
  category: GrammarCategory;
  title: string;
  summary: string;
  pattern?: string;
  rules: string[];
  tables?: GrammarTable[];
  examples: GrammarExample[];
  commonMistakes: GrammarMistake[];
  quickChecks: GrammarQuickCheck[];
}
