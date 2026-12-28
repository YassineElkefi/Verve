import type { CefrLevel } from "@/features/learning/types/course";
import { cefrBlueprints } from "../cefr-blueprints.ts";
import { cefrLevels, countries } from "../countries.ts";
import type { BuiltLanguageCourse } from "../language-course-builder.ts";
import { buildLevelCourse, type LevelContentSeed } from "./level-course-builder.ts";
import { englishLevelContent } from "./english.ts";
import { frenchLevelContent } from "./french.ts";
import { germanLevelContent } from "./german.ts";
import { italianLevelContent } from "./italian.ts";
import { russianLevelContent } from "./russian.ts";
import { spanishLevelContent } from "./spanish.ts";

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
};

export const generatedLevelCourses: BuiltLanguageCourse[] = countries.flatMap(
  (country) =>
    cefrLevels
      .filter((level): level is Exclude<CefrLevel, "A1"> => level !== "A1")
      .map((level) =>
        buildLevelCourse(
          country,
          level,
          cefrBlueprints[level],
          levelContentByLanguage[country.languageSlug][level],
        ),
      ),
);
