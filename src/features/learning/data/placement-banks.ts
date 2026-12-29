import { arabicA1Seed } from "./arabic-a1.ts";
import { englishA1Seed } from "./english-a1.ts";
import { frenchA1Seed } from "./french-a1.ts";
import { italianA1Seed } from "./italian-a1.ts";
import { japaneseA1Seed } from "./japanese-a1.ts";
import { russianA1Seed } from "./russian-a1.ts";
import { spanishA1Seed } from "./spanish-a1.ts";
import { turkishA1Seed } from "./turkish-a1.ts";
import { cefrLevels, countries } from "./countries.ts";
import type { LevelContentSeed } from "./levels/level-course-builder.ts";
import { levelContentByLanguage } from "./levels/index.ts";
import {
  isUpperCefrLevel,
  upperSupplementsByLanguage,
} from "./levels/upper/index.ts";
import {
  buildLanguageCourse,
  type LanguageCourseSeed,
} from "./language-course-builder.ts";
import {
  placementQuestions,
  type PlacementBand,
  type PlacementQuestion,
} from "./placement-test.ts";

const skillOrder = ["grammar", "vocabulary", "reading", "everyday-use"] as const;

function pickDistractors(
  pool: readonly string[],
  correct: string,
  offset: number,
): string[] {
  const candidates = [...new Set(pool)].filter((value) => value !== correct);
  const distractors: string[] = [];
  for (
    let index = 0;
    index < candidates.length && distractors.length < 3;
    index++
  ) {
    const candidate = candidates[(offset + index) % candidates.length];
    if (!distractors.includes(candidate)) distractors.push(candidate);
  }
  return distractors;
}

function withCorrect(
  correct: string,
  distractors: readonly string[],
  position: number,
): { options: string[]; correct: number } {
  const options = [...distractors.slice(0, 3)];
  options.splice(position % 4, 0, correct);
  return { options, correct: position % 4 };
}

function buildBank(
  languageSlug: string,
  language: string,
  contentByLevel: Record<Exclude<PlacementBand, "A1">, LevelContentSeed>,
): PlacementQuestion[] {
  return cefrLevels.flatMap((band) => {
    const content = contentByLevel[band as Exclude<PlacementBand, "A1">];
    if (!content) return [];
    const unit = content[0];
    const prefix = `${languageSlug}-${band.toLowerCase()}`;

    const [grammarPrompt, grammarOptions, grammarCorrect] = unit.grammarChecks[0];
    const [pragmaticPrompt, pragmaticOptions, pragmaticCorrect] =
      unit.grammarChecks[1];

    const vocabulary = unit.phrases[0];
    const vocabularyPool = [
      ...new Set(content.flatMap((part) => part.phrases.map(([, translation]) => translation))),
    ];
    const vocabularyOptions = withCorrect(
      vocabulary[1],
      pickDistractors(vocabularyPool, vocabulary[1], 1),
      1,
    );

    const example = unit.examples[0];
    const examplePool = [
      ...new Set(content.flatMap((part) => part.examples.map(([, english]) => english))),
    ];
    const readingOptions = withCorrect(
      example[1],
      pickDistractors(examplePool, example[1], 2),
      2,
    );

    // For upper levels (B2–C2), leverage bespoke authentic reading/nuance exercises.
    const upperUnits = isUpperCefrLevel(band)
      ? upperSupplementsByLanguage[languageSlug]?.[band]
      : undefined;
    const upperReadingUnit = upperUnits?.find(
      (u) =>
        u.authenticMaterials.length > 0 &&
        u.bespokeQuestions.some((q) => q[4] === "comprehension"),
    );
    const upperReading = upperReadingUnit?.bespokeQuestions.find(
      (q) => q[4] === "comprehension",
    );
    const upperMaterial = upperReadingUnit?.authenticMaterials[0];
    const upperEveryday = upperUnits?.[2]?.bespokeQuestions.find(
      (q) => q[4] === "register-shift" || q[4] === "nuance" || q[4] === "collocation",
    );

    const readingQuestion: PlacementQuestion =
      upperReading && upperMaterial
        ? {
            id: `${prefix}-reading`,
            prompt: upperReading[0],
            context: upperMaterial.body,
            options: [...upperReading[1]],
            correct: upperReading[2],
            band,
            skill: skillOrder[2],
          }
        : {
            id: `${prefix}-reading`,
            prompt: `Read carefully: “${example[0]}” — what does it mean?`,
            promptKey: "placement.q.readCarefully",
            promptParams: { example: example[0] },
            options: readingOptions.options,
            correct: readingOptions.correct,
            band,
            skill: skillOrder[2],
          };

    const everydayQuestion: PlacementQuestion = upperEveryday
      ? {
          id: `${prefix}-everyday-use`,
          prompt: upperEveryday[0],
          options: [...upperEveryday[1]],
          correct: upperEveryday[2],
          band,
          skill: skillOrder[3],
        }
      : {
          id: `${prefix}-everyday-use`,
          prompt: pragmaticPrompt,
          options: [...pragmaticOptions],
          correct: pragmaticCorrect,
          band,
          skill: skillOrder[3],
        };

    return [
      {
        id: `${prefix}-grammar`,
        prompt: grammarPrompt,
        options: [...grammarOptions],
        correct: grammarCorrect,
        band,
        skill: skillOrder[0],
      },
      {
        id: `${prefix}-vocabulary`,
        prompt: `What does “${vocabulary[0]}” mean in ${language}?`,
        promptKey: "placement.q.whatMeansIn",
        promptParams: { term: vocabulary[0], language },
        options: vocabularyOptions.options,
        correct: vocabularyOptions.correct,
        band,
        skill: skillOrder[1],
      },
      readingQuestion,
      everydayQuestion,
    ];
  });
}

const a1Seeds: Record<string, LanguageCourseSeed> = {
  spanish: spanishA1Seed,
  french: frenchA1Seed,
  italian: italianA1Seed,
  english: englishA1Seed,
  russian: russianA1Seed,
  arabic: arabicA1Seed,
  japanese: japaneseA1Seed,
  turkish: turkishA1Seed,
};

function buildA1Bank(
  languageSlug: string,
  language: string,
  seed: LanguageCourseSeed,
): PlacementQuestion[] {
  const course = buildLanguageCourse(seed);
  const phrases = course.curriculum.units.flatMap((unit) =>
    unit.lessons.flatMap((lesson) => course.lessonContent[lesson.id].vocabulary),
  );
  const translationPool = phrases.map((item) => item.translation);
  const firstLesson = course.lessonContent["lesson-1"];
  const vocabulary = firstLesson.vocabulary[0];
  const vocabularyOptions = withCorrect(
    vocabulary.translation,
    pickDistractors(translationPool, vocabulary.translation, 1),
    1,
  );
  const exampleTranslations = [
    ...new Set(
      seed.units.flatMap((unit) =>
        unit.lessons.map((lesson) => lesson.exampleTranslation),
      ),
    ),
  ];

  // Prefer language-specific authored A1 grammar & pragmatic checks when available.
  const authoredA1Grammar = seed.units[1]?.grammarChecks?.[0];
  const authoredA1Everyday = seed.units[3]?.grammarChecks?.[1];

  const fallbackGrammar =
    course.lessonContent["lesson-2"].questions.find(
      (question) =>
        (question.format ?? "multiple-choice") === "multiple-choice" &&
        question.prompt.startsWith("How do you say"),
    ) ??
    course.lessonContent["lesson-2"].questions.find(
      (question) =>
        (question.format ?? "multiple-choice") === "multiple-choice",
    ) ??
    course.lessonContent["lesson-2"].questions[0];
  const fallbackEveryday =
    course.lessonContent["lesson-19"].questions.find(
      (question) =>
        (question.format ?? "multiple-choice") === "multiple-choice" &&
        question.prompt.startsWith("Complete the sentence"),
    ) ??
    course.lessonContent["lesson-19"].questions.find(
      (question) =>
        (question.format ?? "multiple-choice") === "multiple-choice",
    ) ??
    course.lessonContent["lesson-19"].questions[1];

  const example = seed.units[0].lessons[0].example;
  const readingOptions = withCorrect(
    seed.units[0].lessons[0].exampleTranslation,
    pickDistractors(
      exampleTranslations,
      seed.units[0].lessons[0].exampleTranslation,
      2,
    ),
    2,
  );

  return [
    authoredA1Grammar
      ? {
          id: `${languageSlug}-a1-grammar`,
          prompt: authoredA1Grammar[0],
          options: [...authoredA1Grammar[1]],
          correct: authoredA1Grammar[2],
          band: "A1",
          skill: skillOrder[0],
        }
      : {
          id: `${languageSlug}-a1-grammar`,
          prompt: fallbackGrammar.prompt,
          ...(fallbackGrammar.promptKey
            ? {
                promptKey: fallbackGrammar.promptKey,
                promptParams: fallbackGrammar.promptParams,
              }
            : {}),
          options: [...fallbackGrammar.options],
          correct: fallbackGrammar.correct,
          band: "A1",
          skill: skillOrder[0],
        },
    {
      id: `${languageSlug}-a1-vocabulary`,
      prompt: `What does “${vocabulary.term}” mean in ${language}?`,
      promptKey: "placement.q.whatMeansIn",
      promptParams: { term: vocabulary.term, language },
      options: vocabularyOptions.options,
      correct: vocabularyOptions.correct,
      band: "A1",
      skill: skillOrder[1],
    },
    {
      id: `${languageSlug}-a1-reading`,
      prompt: `Read carefully: “${example}” — what does it mean?`,
      promptKey: "placement.q.readCarefully",
      promptParams: { example },
      options: readingOptions.options,
      correct: readingOptions.correct,
      band: "A1",
      skill: skillOrder[2],
    },
    authoredA1Everyday
      ? {
          id: `${languageSlug}-a1-everyday-use`,
          prompt: authoredA1Everyday[0],
          options: [...authoredA1Everyday[1]],
          correct: authoredA1Everyday[2],
          band: "A1",
          skill: skillOrder[3],
        }
      : {
          id: `${languageSlug}-a1-everyday-use`,
          prompt: fallbackEveryday.prompt,
          ...(fallbackEveryday.promptKey
            ? {
                promptKey: fallbackEveryday.promptKey,
                promptParams: fallbackEveryday.promptParams,
              }
            : {}),
          options: [...fallbackEveryday.options],
          correct: fallbackEveryday.correct,
          band: "A1",
          skill: skillOrder[3],
        },
  ];
}

export const placementBanks: Record<string, PlacementQuestion[]> = {
  german: placementQuestions,
  ...Object.fromEntries(
    countries
      .filter((country) => country.languageSlug !== "german")
      .map((country) => [
        country.languageSlug,
        [
          ...buildA1Bank(
            country.languageSlug,
            country.language,
            a1Seeds[country.languageSlug],
          ),
          ...buildBank(
            country.languageSlug,
            country.language,
            levelContentByLanguage[country.languageSlug],
          ),
        ],
      ]),
  ),
};

export function getPlacementBank(languageSlug: string): PlacementQuestion[] | undefined {
  return placementBanks[languageSlug];
}
