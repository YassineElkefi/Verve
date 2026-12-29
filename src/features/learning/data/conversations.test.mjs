import assert from "node:assert/strict";
import test from "node:test";

import {
  formatConversationExample,
  isAcceptedConversationAnswer,
} from "./conversations.ts";

test("conversation response matching normalizes case, punctuation, and sharp s", () => {
  assert.equal(
    isAcceptedConversationAnswer("NEIN, DANKE! Die Rechnung, bitte.", [
      "Nein, danke. Die Rechnung, bitte.",
    ]),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer("Die Straße ist dort.", [
      "Die Strasse ist dort.",
    ]),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer("Ein Kaffee, bitte.", [
      "Einen Kaffee, bitte.",
    ]),
    false,
  );
});

test("conversation name placeholders accept any learner name across languages", () => {
  assert.equal(
    isAcceptedConversationAnswer(
      "Ich heiße Yassine.",
      ["Ich heiße {name}.", "Mein Name ist {name}."],
      "de-DE",
    ),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer(
      "My name is Samira.",
      ["My name is {name}.", "I'm {name}."],
      "en-US",
    ),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer(
      "Je m'appelle Jean-Luc.",
      ["Je m'appelle {name}."],
      "fr-FR",
    ),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer(
      "Me llamo Carlos.",
      ["Me llamo {name}.", "Soy {name}."],
      "es-ES",
    ),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer(
      "Меня зовут Ясин.",
      ["Меня зовут {name}."],
      "ru-RU",
    ),
    true,
  );
  assert.equal(
    isAcceptedConversationAnswer(
      "Ich heiße.",
      ["Ich heiße {name}."],
      "de-DE",
    ),
    false,
  );
  assert.equal(
    formatConversationExample("My name is {name}.", "Yassine"),
    "My name is Yassine.",
  );
});

