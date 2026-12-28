import assert from "node:assert/strict";
import test from "node:test";

import {
  evaluateCoursePlacement,
  getCoursePlacementQuestions,
} from "./course-placement-tests.ts";
import { countries, getCourseId } from "./countries.ts";
import { placementBanks } from "./placement-banks.ts";
import { cefrBands, evaluatePlacement } from "./placement-test.ts";

const skills = new Set(["grammar", "vocabulary", "reading", "everyday-use"]);

test("all six languages have a 24-question, 6-band placement bank", () => {
  assert.equal(Object.keys(placementBanks).length, countries.length);

  for (const country of countries) {
    const bank = placementBanks[country.languageSlug];
    assert.ok(bank, `${country.language} placement bank`);
    assert.equal(bank.length, 24);
    assert.equal(new Set(bank.map((question) => question.id)).size, 24);
    assert.equal(new Set(bank.map((question) => question.prompt)).size, 24);
    assert.deepEqual(
      getCoursePlacementQuestions(getCourseId(country.languageSlug, "A1")),
      bank,
    );

    for (const band of cefrBands) {
      const bandQuestions = bank.filter((question) => question.band === band);
      assert.equal(bandQuestions.length, 4, `${country.language} ${band}`);
      assert.deepEqual(
        new Set(bandQuestions.map((question) => question.skill)),
        skills,
      );
      for (const question of bandQuestions) {
        assert.equal(question.options.length, 4);
        assert.equal(new Set(question.options).size, 4);
        assert.ok(question.correct >= 0 && question.correct < 4);
      }
    }
  }
});

test("every language places into its matching CEFR course tier", () => {
  for (const country of countries) {
    const bank = placementBanks[country.languageSlug];
    const allCorrect = Object.fromEntries(
      bank.map((question) => [question.id, question.correct]),
    );
    const result = evaluateCoursePlacement(
      getCourseId(country.languageSlug, "A1"),
      allCorrect,
    );
    assert.equal(result.level, "C2");
    assert.equal(
      result.recommendedCourseId,
      getCourseId(country.languageSlug, "C2"),
    );

    // Getting 3 of 4 at A1 and A2 but failing B1 places directly at A2.
    const partial = { ...allCorrect };
    for (const question of bank.filter((item) => item.band === "B1")) {
      partial[question.id] = (question.correct + 1) % 4;
    }
    const a2Result = evaluatePlacement(partial, bank, country.languageSlug);
    assert.equal(a2Result.level, "A2");
    assert.equal(
      a2Result.recommendedCourseId,
      getCourseId(country.languageSlug, "A2"),
    );
  }
});

test("failing an earlier band prevents placement in later bands", () => {
  const bank = placementBanks.spanish;
  const answers = Object.fromEntries(
    bank.map((question) => [question.id, question.correct]),
  );
  for (const question of bank.filter((item) => item.band === "B1")) {
    answers[question.id] = -1;
  }
  for (const question of bank.filter((item) => item.band === "C1")) {
    answers[question.id] = -1;
  }
  assert.equal(evaluatePlacement(answers, bank, "spanish").level, "A2");
});
