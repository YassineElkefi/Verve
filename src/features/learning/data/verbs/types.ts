import type { CefrLevel } from "@/features/learning/types/course";

export interface TenseSpec {
  id: string;
  label: string;
  nativeLabel: string;
  usage: string;
  level: CefrLevel;
}

export interface ConjugationRow {
  pronoun: string;
  form: string;
}

export interface VerbEntry {
  id: string;
  infinitive: string;
  meaning: string;
  languageCode: string;
  regular: boolean;
  conjugations: Record<string, ConjugationRow[]>;
  example: {
    sentence: string;
    translation: string;
  };
}

export interface LanguageVerbBank {
  languageCode: string;
  tensesByLevel: Record<CefrLevel, TenseSpec[]>;
  verbs: VerbEntry[];
}

export function rows(pairs: readonly [string, string][]): ConjugationRow[] {
  return pairs.map(([pronoun, form]) => ({ pronoun, form }));
}
