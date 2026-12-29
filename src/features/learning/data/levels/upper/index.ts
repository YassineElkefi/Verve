import type { LanguageUpperSupplements, UpperCefrLevel } from "./types.ts";
import { arabicUpperSupplements } from "./arabic.ts";
import { englishUpperSupplements } from "./english.ts";
import { frenchUpperSupplements } from "./french.ts";
import { germanUpperSupplements } from "./german.ts";
import { italianUpperSupplements } from "./italian.ts";
import { japaneseUpperSupplements } from "./japanese.ts";
import { russianUpperSupplements } from "./russian.ts";
import { spanishUpperSupplements } from "./spanish.ts";
import { turkishUpperSupplements } from "./turkish.ts";

export type { LanguageUpperSupplements, UpperCefrLevel, UpperUnitSupplement } from "./types.ts";

export const upperSupplementsByLanguage: Record<string, LanguageUpperSupplements> = {
  german: germanUpperSupplements,
  spanish: spanishUpperSupplements,
  french: frenchUpperSupplements,
  italian: italianUpperSupplements,
  english: englishUpperSupplements,
  russian: russianUpperSupplements,
  arabic: arabicUpperSupplements,
  japanese: japaneseUpperSupplements,
  turkish: turkishUpperSupplements,
};

export function isUpperCefrLevel(level: string): level is UpperCefrLevel {
  return level === "B2" || level === "C1" || level === "C2";
}
