import type { CefrLevel } from "@/features/learning/types/course";
import { arabicGrammarTopics } from "./arabic.ts";
import { englishGrammarTopics } from "./english.ts";
import { frenchGrammarTopics } from "./french.ts";
import { germanGrammarTopics } from "./german.ts";
import { italianGrammarTopics } from "./italian.ts";
import { japaneseGrammarTopics } from "./japanese.ts";
import { russianGrammarTopics } from "./russian.ts";
import { spanishGrammarTopics } from "./spanish.ts";
import { turkishGrammarTopics } from "./turkish.ts";
import type { GrammarCategory, GrammarTopic } from "./types.ts";

export type {
  GrammarCategory,
  GrammarExample,
  GrammarMistake,
  GrammarQuickCheck,
  GrammarTable,
  GrammarTopic,
} from "./types.ts";

export const GRAMMAR_CATEGORIES: GrammarCategory[] = [
  "foundations",
  "word-order",
  "nouns-articles",
  "verbs-tenses",
  "pronouns-cases",
  "connectors-style",
];

const grammarByLanguage: Record<string, GrammarTopic[]> = {
  "de-DE": germanGrammarTopics,
  "es-ES": spanishGrammarTopics,
  "fr-FR": frenchGrammarTopics,
  "it-IT": italianGrammarTopics,
  "en-GB": englishGrammarTopics,
  "ru-RU": russianGrammarTopics,
  "ar-SA": arabicGrammarTopics,
  "ja-JP": japaneseGrammarTopics,
  "tr-TR": turkishGrammarTopics,
};

export const allGrammarTopics: GrammarTopic[] =
  Object.values(grammarByLanguage).flat();

export function getGrammarTopicsForLanguage(
  languageCode: string,
  level?: CefrLevel,
): GrammarTopic[] {
  const topics = grammarByLanguage[languageCode] ?? [];
  if (!level) return topics;
  return topics.filter((topic) => topic.level === level);
}
