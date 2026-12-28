import { englishA1Seed } from "./english-a1.ts";
import { frenchA1Seed } from "./french-a1.ts";
import { italianA1Seed } from "./italian-a1.ts";
import { russianA1Seed } from "./russian-a1.ts";
import { spanishA1Seed } from "./spanish-a1.ts";
import { cefrLevels, countries } from "./countries.ts";
import type { LevelContentSeed } from "./levels/level-course-builder.ts";
import { levelContentByLanguage } from "./levels/index.ts";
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
        options: vocabularyOptions.options,
        correct: vocabularyOptions.correct,
        band,
        skill: skillOrder[1],
      },
      {
        id: `${prefix}-reading`,
        prompt: `Read carefully: “${example[0]}” — what does it mean?`,
        options: readingOptions.options,
        correct: readingOptions.correct,
        band,
        skill: skillOrder[2],
      },
      {
        id: `${prefix}-everyday-use`,
        prompt: pragmaticPrompt,
        options: [...pragmaticOptions],
        correct: pragmaticCorrect,
        band,
        skill: skillOrder[3],
      },
    ];
  });
}

const a1Seeds: Record<string, LanguageCourseSeed> = {
  spanish: spanishA1Seed,
  french: frenchA1Seed,
  italian: italianA1Seed,
  english: englishA1Seed,
  russian: russianA1Seed,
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
  const grammarQuestion =
    course.lessonContent["lesson-2"].questions.find((question) =>
      question.prompt.startsWith("How do you say"),
    ) ?? course.lessonContent["lesson-2"].questions[0];
  const everydayQuestion =
    course.lessonContent["lesson-19"].questions.find((question) =>
      question.prompt.startsWith("Complete the sentence"),
    ) ?? course.lessonContent["lesson-19"].questions[1];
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
    {
      id: `${languageSlug}-a1-grammar`,
      prompt: grammarQuestion.prompt,
      options: [...grammarQuestion.options],
      correct: grammarQuestion.correct,
      band: "A1",
      skill: skillOrder[0],
    },
    {
      id: `${languageSlug}-a1-vocabulary`,
      prompt: `What does “${vocabulary.term}” mean in ${language}?`,
      options: vocabularyOptions.options,
      correct: vocabularyOptions.correct,
      band: "A1",
      skill: skillOrder[1],
    },
    {
      id: `${languageSlug}-a1-reading`,
      prompt: `Read carefully: “${example}” — what does it mean?`,
      options: readingOptions.options,
      correct: readingOptions.correct,
      band: "A1",
      skill: skillOrder[2],
    },
    {
      id: `${languageSlug}-a1-everyday-use`,
      prompt: everydayQuestion.prompt,
      options: [...everydayQuestion.options],
      correct: everydayQuestion.correct,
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
