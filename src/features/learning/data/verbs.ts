import type { CefrLevel } from "@/features/learning/types/course";
import { cefrLevels } from "./countries.ts";
import { arabicVerbBank } from "./verbs/arabic.ts";
import { englishVerbBank } from "./verbs/english.ts";
import { frenchVerbBank } from "./verbs/french.ts";
import { germanVerbBank } from "./verbs/german.ts";
import { italianVerbBank } from "./verbs/italian.ts";
import { japaneseVerbBank } from "./verbs/japanese.ts";
import { russianVerbBank } from "./verbs/russian.ts";
import { spanishVerbBank } from "./verbs/spanish.ts";
import { turkishVerbBank } from "./verbs/turkish.ts";
import type {
  ConjugationRow,
  LanguageVerbBank,
  TenseSpec,
  VerbEntry,
} from "./verbs/types.ts";

export type { ConjugationRow, LanguageVerbBank, TenseSpec, VerbEntry };

export interface VerbPracticeQuestion {
  id: string;
  verb: VerbEntry;
  tense: TenseSpec;
  pronoun: string;
  expected: string;
  options: string[];
}

export const verbBanksByLanguage: Record<string, LanguageVerbBank> = {
  "de-DE": germanVerbBank,
  "es-ES": spanishVerbBank,
  "fr-FR": frenchVerbBank,
  "it-IT": italianVerbBank,
  "en-GB": englishVerbBank,
  "ru-RU": russianVerbBank,
  "ar-SA": arabicVerbBank,
  "ja-JP": japaneseVerbBank,
  "tr-TR": turkishVerbBank,
};

export function getVerbBank(languageCode: string): LanguageVerbBank {
  return verbBanksByLanguage[languageCode] ?? germanVerbBank;
}

export function getTensesForLevel(
  languageCode: string,
  level: CefrLevel,
): TenseSpec[] {
  return getVerbBank(languageCode).tensesByLevel[level];
}

export function getAllTensesForLanguage(languageCode: string): TenseSpec[] {
  const bank = getVerbBank(languageCode);
  return cefrLevels.flatMap((level) => bank.tensesByLevel[level]);
}

export function getVerbsForLanguage(languageCode: string): VerbEntry[] {
  return getVerbBank(languageCode).verbs;
}

export function isCorrectConjugation(
  input: string,
  expected: string,
  languageCode = "de-DE",
): boolean {
  const normalize = (text: string) => {
    const lower = text.toLocaleLowerCase(languageCode);
    return (languageCode.startsWith("de") ? lower.replaceAll("ß", "ss") : lower)
      .normalize("NFD")
      .replace(/[\u0300-\u036f\u064B-\u065F\u0670]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/[^\p{L}\p{N}\s']/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
  };
  const a = normalize(input);
  const b = normalize(expected);
  return Boolean(a && a === b);
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildVerbPracticeQuestions(
  verbs: readonly VerbEntry[],
  tenses: readonly TenseSpec[],
  tenseFilter: string,
  count = 10,
): VerbPracticeQuestion[] {
  const activeTenses =
    tenseFilter === "all"
      ? tenses
      : tenses.filter((tense) => tense.id === tenseFilter);

  const pool: Array<{
    verb: VerbEntry;
    tense: TenseSpec;
    row: ConjugationRow;
  }> = [];

  for (const verb of verbs) {
    for (const tense of activeTenses) {
      const rows = verb.conjugations[tense.id] ?? [];
      for (const row of rows) {
        if (row.form.includes("(")) continue;
        pool.push({ verb, tense, row });
      }
    }
  }

  const chosen = shuffleArray(pool).slice(0, count);

  return chosen.map(({ verb, tense, row }, index) => {
    const sameVerbForms = [
      ...new Set(
        Object.values(verb.conjugations)
          .flat()
          .map((r) => r.form)
          .filter((form) => form !== row.form && !form.includes("(")),
      ),
    ];
    const otherVerbForms = [
      ...new Set(
        verbs
          .flatMap((v) => v.conjugations[tense.id] ?? [])
          .map((r) => r.form)
          .filter((form) => form !== row.form && !form.includes("(")),
      ),
    ];
    const distractorPool = shuffleArray([
      ...new Set([...sameVerbForms, ...otherVerbForms]),
    ]);
    const options = shuffleArray([row.form, ...distractorPool.slice(0, 3)]);

    return {
      id: `${verb.id}-${tense.id}-${index}`,
      verb,
      tense,
      pronoun: row.pronoun,
      expected: row.form,
      options,
    };
  });
}
