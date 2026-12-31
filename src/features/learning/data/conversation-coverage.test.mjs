import assert from "node:assert/strict";
import test from "node:test";

import {
  conversationScenarios,
  getAvailableConversationLevels,
  getConversationScenarios,
  isAcceptedConversationAnswer,
} from "./conversations.ts";
import { cefrLevels, countries } from "./countries.ts";

test("every country and CEFR level has authored conversation scenarios", () => {
  for (const country of countries) {
    assert.deepEqual(
      getAvailableConversationLevels(country.languageCode),
      cefrLevels,
      `${country.language} should cover all CEFR levels`,
    );
    for (const level of cefrLevels) {
      const scenarios = getConversationScenarios(country.languageCode, level);
      assert.ok(
        scenarios.length >= 4,
        `${country.language} ${level} needs at least four scenarios`,
      );
      for (const scenario of scenarios) {
        assert.equal(scenario.level, level);
        assert.equal(scenario.languageCode, country.languageCode);
        assert.equal(scenario.flag, country.flag);
        assert.ok(scenario.turns.length >= 2);
        for (const turn of scenario.turns) {
          assert.ok(turn.prompt.trim().length > 0);
          assert.ok(turn.hint.trim().length > 0);
          assert.ok(turn.acceptedAnswers.length >= 2);
          assert.ok(turn.examples.length >= 1);
          for (const answer of turn.acceptedAnswers) {
            assert.equal(
              isAcceptedConversationAnswer(
                answer,
                turn.acceptedAnswers,
                scenario.languageCode,
              ),
              true,
              `${scenario.id} must accept its own answer: ${answer}`,
            );
          }
        }
      }
    }
  }
});

test("conversation scenario IDs are unique", () => {
  const ids = conversationScenarios.map((scenario) => scenario.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("conversation matching normalizes Cyrillic ё and diacritics", () => {
  assert.equal(
    isAcceptedConversationAnswer(
      "Здравствуйте, я хотела бы килограмм яблок, пожалуйста.",
      ["Здравствуйте, я хотела бы килограмм яблок, пожалуйста."],
      "ru-RU",
    ),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer(
      "Un café, s'il vous plaît !",
      ["Un café, s'il vous plaît."],
      "fr-FR",
    ),
    true,
  );
});
