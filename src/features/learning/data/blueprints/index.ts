import type { CefrLevel } from "@/features/learning/types/course";
import type { UnitBlueprint } from "../cefr-blueprints.ts";
import { arabicBlueprints } from "./arabic.ts";
import { englishBlueprints } from "./english.ts";
import { frenchBlueprints } from "./french.ts";
import { germanBlueprints } from "./german.ts";
import { italianBlueprints } from "./italian.ts";
import { japaneseBlueprints } from "./japanese.ts";
import { russianBlueprints } from "./russian.ts";
import { spanishBlueprints } from "./spanish.ts";
import { turkishBlueprints } from "./turkish.ts";

export const blueprintsByLanguage: Record<
  string,
  Record<CefrLevel, UnitBlueprint[]>
> = {
  german: germanBlueprints,
  spanish: spanishBlueprints,
  french: frenchBlueprints,
  italian: italianBlueprints,
  english: englishBlueprints,
  russian: russianBlueprints,
  arabic: arabicBlueprints,
  japanese: japaneseBlueprints,
  turkish: turkishBlueprints,
};

export function getLanguageBlueprints(
  languageSlug: string,
  level: CefrLevel,
): UnitBlueprint[] {
  const languageBlueprints = blueprintsByLanguage[languageSlug];
  if (!languageBlueprints) {
    throw new Error(`No CEFR blueprints found for language "${languageSlug}".`);
  }
  return languageBlueprints[level];
}
