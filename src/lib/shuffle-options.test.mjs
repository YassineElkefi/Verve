import assert from "node:assert/strict";
import test from "node:test";

import {
  shuffleOptions,
  shuffleQuestionOptions,
} from "./shuffle-options.ts";

test("shuffleOptions preserves all options and remaps the correct answer", () => {
  const options = ["A", "B", "C", "D"];
  const seenOrders = new Set();

  for (let seed = 0; seed < 40; seed++) {
    let state = seed + 1;
    const random = () => {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return state / 4294967296;
    };
    const result = shuffleOptions(options, 2, random);

    assert.deepEqual([...result.options].sort(), [...options].sort());
    assert.equal(result.options.length, result.originalIndices.length);
    assert.equal(
      result.options[result.correctIndex],
      options[2],
      "the remapped correct index must point to the correct option",
    );
    for (let index = 0; index < result.originalIndices.length; index++) {
      assert.equal(
        result.options[index],
        options[result.originalIndices[index]],
      );
    }
    seenOrders.add(result.options.join(""));
  }

  assert.ok(seenOrders.size > 1, "options should not always appear in one order");
});

test("shuffleOptions handles empty and single-option lists", () => {
  assert.deepEqual(shuffleOptions([], 0), {
    options: [],
    correctIndex: -1,
    originalIndices: [],
  });
  assert.deepEqual(shuffleOptions(["Only"], 0), {
    options: ["Only"],
    correctIndex: 0,
    originalIndices: [0],
  });
});

test("shuffleQuestionOptions keeps grading metadata aligned for every question", () => {
  const questions = [
    { id: "q1", options: ["a", "b", "c", "d"], correct: 0 },
    { id: "q2", options: ["x", "y", "z", "w"], correct: 3 },
  ];
  const shuffled = shuffleQuestionOptions(questions, () => 0.42);

  assert.equal(shuffled.length, questions.length);
  for (const entry of shuffled) {
    assert.equal(
      entry.options[entry.correctIndex],
      entry.question.options[entry.question.correct],
    );
    assert.equal(entry.originalIndices[entry.correctIndex], entry.question.correct);
  }
});
