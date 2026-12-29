import { getLanguageBlueprints } from "./blueprints/index.ts";
import { cefrLevelNames, cefrLevels, countries, getCourseId } from "./countries.ts";

export type { CefrLevel } from "@/features/learning/types/course";
import type { CefrLevel } from "@/features/learning/types/course";

export interface CatalogCourse {
  id: string;
  language: string;
  flag: string;
  level: CefrLevel;
  title: string;
  description: string;
  lessonCount: number;
  accent: string;
}

export const courseCatalog: CatalogCourse[] = countries.flatMap((country) =>
  cefrLevels.map((level) => ({
    id: getCourseId(country.languageSlug, level),
    language: country.language,
    flag: country.flag,
    level,
    title: `${country.language} ${cefrLevelNames[level]}`,
    description:
      getLanguageBlueprints(country.languageSlug, level)[0].canDo ??
      `Build confidence in ${country.language} at CEFR ${level}.`,
    lessonCount: 20,
    accent: country.accent,
  })),
);
