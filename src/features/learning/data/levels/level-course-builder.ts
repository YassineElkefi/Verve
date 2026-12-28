import type { CefrLevel, CourseCurriculum } from "@/features/learning/types/course";
import type { VocabularyCategory } from "@/features/vocabulary/types/vocabulary";
import type { UnitBlueprint } from "../cefr-blueprints.ts";
import type { CountryDefinition } from "../countries.ts";
import {
  buildLanguageCourse,
  type GrammarQuestionSeed,
  type LanguageCourseSeed,
  type LanguageLessonSeed,
} from "../language-course-builder.ts";

export type PhraseSeed = [
  term: string,
  translation: string,
  category: VocabularyCategory,
];
export type ExampleSeed = [target: string, english: string];

export interface UnitContentSeed {
  phrases: PhraseSeed[];
  examples: ExampleSeed[];
  grammarChecks: GrammarQuestionSeed[];
}

export type LevelContentSeed = [
  UnitContentSeed,
  UnitContentSeed,
  UnitContentSeed,
  UnitContentSeed,
];

export function buildLevelCourse(
  country: CountryDefinition,
  level: CefrLevel,
  blueprints: UnitBlueprint[],
  content: LevelContentSeed,
): { curriculum: CourseCurriculum; lessonContent: Record<string, import("@/features/learning/types/lesson-content").LessonContent> } {
  const seed: LanguageCourseSeed = {
    id: `${country.languageSlug}-${level.toLowerCase()}`,
    language: country.language,
    languageCode: country.languageCode,
    flag: country.flag,
    title: `${country.language}: ${level} ${describeLevel(level)}`,
    description: `${country.description} Build precision at CEFR ${level}.`,
    level,
    units: blueprints.map((blueprint, unitIndex) => {
      const unitContent = content[unitIndex];
      if (
        unitContent.phrases.length < 8 ||
        unitContent.examples.length < 3 ||
        unitContent.grammarChecks.length < 2
      ) {
        throw new Error(
          `${seed.id} unit ${unitIndex + 1} needs 8 phrases, 3 examples and 2 grammar checks.`,
        );
      }
      const phrases = unitContent.phrases;
      const examples = unitContent.examples;
      const grammar = unitContent.grammarChecks;
      const lessonSeeds: LanguageLessonSeed[] = blueprint.lessons.map(
        ([title, description, focus], lessonIndex) => {
          const termSets = [
            phrases.slice(0, 4),
            phrases.slice(2, 6),
            phrases.slice(4, 8),
            [phrases[0], phrases[1], phrases[6], phrases[7]],
            phrases.slice(0, 4),
          ];
          const example = examples[lessonIndex % examples.length];
          return {
            title,
            description,
            focus,
            terms: termSets[lessonIndex],
            example: example[0],
            exampleTranslation: example[1],
            speakingPrompt: `Practise ${focus.toLowerCase()}: “${example[0]}”`,
          };
        },
      );
      return {
        title: blueprint.title,
        description: blueprint.description,
        canDo: blueprint.canDo,
        lessons: lessonSeeds,
        grammarChecks: [grammar[0], grammar[1]],
      };
    }),
  };

  return buildLanguageCourse(seed);
}

function describeLevel(level: CefrLevel): string {
  return {
    A1: "Beginner",
    A2: "Elementary",
    B1: "Intermediate",
    B2: "Upper intermediate",
    C1: "Advanced",
    C2: "Mastery",
  }[level];
}
