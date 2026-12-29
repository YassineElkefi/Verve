import type { CefrLevel } from "@/features/learning/types/course";
import { getLanguageBlueprints } from "../blueprints/index.ts";
import { cefrLevels, countries } from "../countries.ts";
import type { BuiltLanguageCourse } from "../language-course-builder.ts";
import { buildLevelCourse, type LevelContentSeed } from "./level-course-builder.ts";
import { arabicLevelContent } from "./arabic.ts";
import { englishLevelContent } from "./english.ts";
import { frenchLevelContent } from "./french.ts";
import { germanLevelContent } from "./german.ts";
import { italianLevelContent } from "./italian.ts";
import { japaneseLevelContent } from "./japanese.ts";
import { russianLevelContent } from "./russian.ts";
import { spanishLevelContent } from "./spanish.ts";
import { turkishLevelContent } from "./turkish.ts";
import { isUpperCefrLevel, upperSupplementsByLanguage } from "./upper/index.ts";

export const levelContentByLanguage: Record<
  string,
  Record<Exclude<CefrLevel, "A1">, LevelContentSeed>
> = {
  german: germanLevelContent,
  spanish: spanishLevelContent,
  french: frenchLevelContent,
  italian: italianLevelContent,
  english: englishLevelContent,
  russian: russianLevelContent,
  arabic: arabicLevelContent,
  japanese: japaneseLevelContent,
  turkish: turkishLevelContent,
};

function mergeUpperSupplements(
  languageSlug: string,
  level: Exclude<CefrLevel, "A1">,
  base: LevelContentSeed,
): LevelContentSeed {
  if (!isUpperCefrLevel(level)) return base;
  const supplements = upperSupplementsByLanguage[languageSlug]?.[level];
  if (!supplements) return base;
  return base.map((unit, index) => ({
    ...unit,
    authenticMaterials: supplements[index].authenticMaterials,
    bespokeQuestions: supplements[index].bespokeQuestions,
  })) as LevelContentSeed;
}

export const generatedLevelCourses: BuiltLanguageCourse[] = countries.flatMap(
  (country) =>
    cefrLevels
      .filter((level): level is Exclude<CefrLevel, "A1"> => level !== "A1")
      .map((level) =>
        buildLevelCourse(
          country,
          level,
          getLanguageBlueprints(country.languageSlug, level),
          mergeUpperSupplements(
            country.languageSlug,
            level,
            levelContentByLanguage[country.languageSlug][level],
          ),
        ),
      ),
);
