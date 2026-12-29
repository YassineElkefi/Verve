import type { CefrLevel } from "@/features/learning/types/course";

export interface CountryDefinition {
  id: string;
  name: string;
  flag: string;
  language: string;
  languageSlug: string;
  languageCode: string;
  accent: string;
  description: string;
}

export const cefrLevels: CefrLevel[] = ["A1", "A2", "B1", "B2", "C1", "C2"];

export const cefrLevelNames: Record<CefrLevel, string> = {
  A1: "Beginner",
  A2: "Elementary",
  B1: "Intermediate",
  B2: "Upper intermediate",
  C1: "Advanced",
  C2: "Mastery",
};

export const countries: CountryDefinition[] = [
  {
    id: "germany",
    name: "Germany",
    flag: "🇩🇪",
    language: "German",
    languageSlug: "german",
    languageCode: "de-DE",
    accent: "#10b981",
    description: "Greetings, grammar and everyday conversations from Berlin to Bavaria.",
  },
  {
    id: "spain",
    name: "Spain",
    flag: "🇪🇸",
    language: "Spanish",
    languageSlug: "spanish",
    languageCode: "es-ES",
    accent: "#f59e0b",
    description: "Warm everyday expressions, travel phrases and lively conversation.",
  },
  {
    id: "france",
    name: "France",
    flag: "🇫🇷",
    language: "French",
    languageSlug: "french",
    languageCode: "fr-FR",
    accent: "#3b82f6",
    description: "Polite expressions, practical phrases and confident discussion.",
  },
  {
    id: "italy",
    name: "Italy",
    flag: "🇮🇹",
    language: "Italian",
    languageSlug: "italian",
    languageCode: "it-IT",
    accent: "#22c55e",
    description: "Expressive daily language, culture and natural conversation.",
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    flag: "🇬🇧",
    language: "English",
    languageSlug: "english",
    languageCode: "en-GB",
    accent: "#ef4444",
    description: "Clear communication, workplace language and fluent discussion.",
  },
  {
    id: "russia",
    name: "Russia",
    flag: "🇷🇺",
    language: "Russian",
    languageSlug: "russian",
    languageCode: "ru-RU",
    accent: "#60a5fa",
    description: "Cyrillic, everyday phrases and expressive spoken Russian.",
  },
  {
    id: "saudi-arabia",
    name: "Arabic",
    flag: "🇸🇦",
    language: "Arabic",
    languageSlug: "arabic",
    languageCode: "ar-SA",
    accent: "#16a34a",
    description: "Arabic script, warm greetings and rich Modern Standard Arabic.",
  },
  {
    id: "japan",
    name: "Japanese",
    flag: "🇯🇵",
    language: "Japanese",
    languageSlug: "japanese",
    languageCode: "ja-JP",
    accent: "#e11d48",
    description: "Hiragana, polite です/ます forms, particles and nuanced keigo.",
  },
  {
    id: "turkey",
    name: "Turkish",
    flag: "🇹🇷",
    language: "Turkish",
    languageSlug: "turkish",
    languageCode: "tr-TR",
    accent: "#dc2626",
    description: "Vowel harmony, expressive suffixes and warm everyday Turkish.",
  },
];

export const countryBySlug: Record<string, CountryDefinition> =
  Object.fromEntries(countries.map((country) => [country.languageSlug, country]));

export const countryByCoursePrefix: Record<string, CountryDefinition> =
  Object.fromEntries(
    countries.map((country) => [country.languageSlug, country]),
  );

export function getCourseId(languageSlug: string, level: CefrLevel): string {
  return `${languageSlug}-${level.toLowerCase()}`;
}

export function getCourseLanguageSlug(courseId: string): string | undefined {
  const slug = courseId.replace(/-(a1|a2|b1|b2|c1|c2)$/, "");
  return slug !== courseId && countryBySlug[slug] ? slug : undefined;
}

export function getCourseLevel(courseId: string): CefrLevel | undefined {
  const suffix = courseId.match(/-(a1|a2|b1|b2|c1|c2)$/)?.[1];
  return suffix ? (suffix.toUpperCase() as CefrLevel) : undefined;
}

export function getCountryForCourse(
  courseId: string,
): CountryDefinition | undefined {
  const slug = getCourseLanguageSlug(courseId);
  return slug ? countryBySlug[slug] : undefined;
}

export function getLevelIndex(level: CefrLevel): number {
  return cefrLevels.indexOf(level);
}

/**
 * A placement result is a floor: learners never see tiers below their placed level.
 */
export function getVisibleLevels(
  placedLevel: CefrLevel | undefined,
): CefrLevel[] {
  const floor = placedLevel ? getLevelIndex(placedLevel) : 0;
  return cefrLevels.slice(Math.max(0, floor));
}

export function isLevelAtOrAbove(
  level: CefrLevel,
  placedLevel: CefrLevel | undefined,
): boolean {
  return !placedLevel || getLevelIndex(level) >= getLevelIndex(placedLevel);
}

export function getCourseTitle(country: CountryDefinition, level: CefrLevel): string {
  return `${country.language} ${cefrLevelNames[level]}`;
}
