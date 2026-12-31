import assert from "node:assert/strict";
import test from "node:test";

import { cefrLevels, countries } from "./countries.ts";
import {
  allGrammarTopics,
  getGrammarTopicsForLanguage,
} from "./grammar/index.ts";

test("every language has authored grammar topics spanning A1 through C2", () => {
  for (const country of countries) {
    const topics = getGrammarTopicsForLanguage(country.languageCode);
    assert.ok(
      topics.length >= 6,
      `${country.language} should have at least 6 grammar topics`,
    );

    for (const level of cefrLevels) {
      const levelTopics = getGrammarTopicsForLanguage(country.languageCode, level);
      assert.ok(
        levelTopics.length >= 1,
        `${country.language} ${level} should have at least 1 grammar topic`,
      );
    }
  }
});

test("grammar topics have unique IDs, valid quickChecks, and non-empty rules and examples", () => {
  const seenIds = new Set();
  for (const topic of allGrammarTopics) {
    assert.equal(seenIds.has(topic.id), false, `Duplicate grammar ID: ${topic.id}`);
    seenIds.add(topic.id);

    assert.ok(topic.title.trim().length > 0);
    assert.ok(topic.summary.trim().length > 0);
    assert.ok(topic.rules.length >= 2, `${topic.id} needs at least 2 rules`);
    assert.ok(topic.examples.length >= 2, `${topic.id} needs at least 2 examples`);
    assert.ok(topic.quickChecks.length >= 1, `${topic.id} needs at least 1 quickCheck`);

    for (const check of topic.quickChecks) {
      assert.equal(check.options.length, 4);
      assert.ok(check.correct >= 0 && check.correct < 4);
      assert.ok(check.explanation.trim().length > 0);
    }
  }
});
