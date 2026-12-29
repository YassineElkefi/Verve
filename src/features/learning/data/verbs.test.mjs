import assert from "node:assert/strict";
import test from "node:test";

import { cefrLevels, countries } from "./countries.ts";
import {
  buildVerbPracticeQuestions,
  getAllTensesForLanguage,
  getTensesForLevel,
  getVerbsForLanguage,
  isCorrectConjugation,
} from "./verbs.ts";

test("every supported country has a concise core verb list conjugated across all A1–C2 tenses", () => {
  for (const country of countries) {
    const verbs = getVerbsForLanguage(country.languageCode);
    const allTenses = getAllTensesForLanguage(country.languageCode);

    assert.equal(
      verbs.length,
      8,
      `${country.language} should have a concise core list of 8 verbs`,
    );
    assert.ok(
      allTenses.length >= 12,
      `${country.language} should cover at least 12 distinct tenses across A1–C2`,
    );

    for (const level of cefrLevels) {
      const levelTenses = getTensesForLevel(country.languageCode, level);
      assert.ok(
        levelTenses.length >= 2,
        `${country.language} ${level} needs at least 2 tenses`,
      );
    }

    for (const verb of verbs) {
      assert.equal(verb.languageCode, country.languageCode);
      for (const tense of allTenses) {
        const rows = verb.conjugations[tense.id];
        assert.ok(
          rows && rows.length >= 4,
          `${verb.id} must have at least 4 conjugation rows for tense "${tense.id}"`,
        );
      }
    }

    const questions = buildVerbPracticeQuestions(verbs, allTenses, "all", 10);
    assert.equal(questions.length, 10);
    for (const q of questions) {
      assert.ok(q.options.includes(q.expected));
      assert.ok(q.options.length >= 2);
    }
  }
});

test("verb conjugation matching normalizes diacritics, Arabic harakat, and German sharp s", () => {
  assert.equal(isCorrectConjugation("hablé", "hable", "es-ES"), true);
  assert.equal(isCorrectConjugation("كتبت", "كتبتُ", "ar-SA"), true);
  assert.equal(isCorrectConjugation("لنحفظن", "لَنَحْفَظَنَّ", "ar-SA"), true);
  assert.equal(isCorrectConjugation("идешь", "идёшь", "ru-RU"), true);
  assert.equal(isCorrectConjugation("spreche", "spricht", "de-DE"), false);
});
