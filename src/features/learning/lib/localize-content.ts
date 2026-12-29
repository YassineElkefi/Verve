import type { CourseCurriculum } from "@/features/learning/types/course";
import type { MessageKey, TranslationParams } from "@/lib/i18n/dictionary";

export type TranslateFn = (
  key: MessageKey,
  params?: TranslationParams,
) => string;

const languageKeyByName: Record<string, MessageKey> = {
  German: "language.german",
  Spanish: "language.spanish",
  French: "language.french",
  Italian: "language.italian",
  English: "language.english",
  Russian: "language.russian",
  Arabic: "language.arabic",
  Japanese: "language.japanese",
  Turkish: "language.turkish",
  german: "language.german",
  spanish: "language.spanish",
  french: "language.french",
  italian: "language.italian",
  english: "language.english",
  russian: "language.russian",
  arabic: "language.arabic",
  japanese: "language.japanese",
  turkish: "language.turkish",
};

const cefrLevelSet = new Set(["A1", "A2", "B1", "B2", "C1", "C2"]);

export function localizeLanguageName(
  t: TranslateFn,
  language: string,
): string {
  const key = languageKeyByName[language];
  return key ? t(key) : language;
}

function capitalizeFirst(value: string): string {
  if (!value) return value;
  return value.charAt(0).toLocaleUpperCase() + value.slice(1);
}

export function resolveLocalizedText(
  t: TranslateFn,
  fallback: string,
  key?: MessageKey,
  params?: TranslationParams,
): string {
  if (!key) return fallback;
  if (!params) return t(key);

  const resolved: TranslationParams = {};
  for (const [paramKey, rawValue] of Object.entries(params)) {
    if (paramKey === "language" && typeof rawValue === "string") {
      resolved[paramKey] = localizeLanguageName(t, rawValue);
    } else if (
      paramKey === "levelName" &&
      typeof rawValue === "string" &&
      cefrLevelSet.has(rawValue)
    ) {
      resolved[paramKey] = t(`cefr.level.${rawValue}` as MessageKey);
    } else {
      resolved[paramKey] = rawValue;
    }
  }
  return t(key, resolved);
}

export function localizeCourseTitle(
  t: TranslateFn,
  course: Pick<CourseCurriculum, "title" | "titleKey" | "titleParams">,
): string {
  const resolved = resolveLocalizedText(
    t,
    course.title,
    course.titleKey,
    course.titleParams,
  );
  return course.titleKey ? capitalizeFirst(resolved) : resolved;
}
