import assert from "node:assert/strict";
import test from "node:test";

import { isAcceptedConversationAnswer } from "./conversations.ts";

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

