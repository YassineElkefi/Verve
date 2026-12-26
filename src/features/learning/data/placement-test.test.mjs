import assert from "node:assert/strict";
import test from "node:test";

import {
  cefrBands,
  evaluatePlacement,
  placementQuestions,
} from "./placement-test.ts";

test("placement bank covers all six CEFR bands and four skill areas per band", () => {
  for (const band of cefrBands) {
    const questions = placementQuestions.filter((question) => question.band === band);
    assert.equal(questions.length, 4, `${band} should have four questions`);
    assert.deepEqual(
      new Set(questions.map((question) => question.skill)),
      new Set(["grammar", "vocabulary", "reading", "everyday-use"]),
    );
  }
});

test("placement requires demonstrated proficiency at every preceding band", () => {
  const answers = Object.fromEntries(
    placementQuestions.map((question) => [question.id, question.correct]),
  );
  answers["a1-greeting"] = -1;
  answers["a1-numbers"] = -1;

  assert.equal(evaluatePlacement(answers).level, "A1");
});

test("placement awards C2 only when every band meets its minimum", () => {
  const answers = Object.fromEntries(
    placementQuestions.map((question) => [question.id, question.correct]),
  );

  assert.equal(evaluatePlacement(answers).level, "C2");
});

