import assert from "node:assert/strict";
import test from "node:test";

import { countries } from "../../features/learning/data/countries.ts";
import {
  MAX_TTS_TEXT_LENGTH,
  getTtsVoice,
  isSupportedTtsLanguage,
  synthesizeSpeech,
} from "./tts.ts";

test("every country has a curated neural voice", () => {
  for (const country of countries) {
    assert.equal(isSupportedTtsLanguage(country.languageCode), true);
    const voice = getTtsVoice(country.languageCode);
    assert.ok(voice?.endsWith("Neural"), `${country.language} needs a neural voice`);
    assert.ok(voice.startsWith(country.languageCode));
  }
  assert.equal(isSupportedTtsLanguage("xx-XX"), false);
  assert.equal(getTtsVoice("xx-XX"), undefined);
});

test("speech synthesis rejects empty, overlong, and unsupported input before calling the network", async () => {
  await assert.rejects(
    synthesizeSpeech("   ", "de-DE"),
    /Text must be between 1 and 400 characters/,
  );
  await assert.rejects(
    synthesizeSpeech("a".repeat(MAX_TTS_TEXT_LENGTH + 1), "de-DE"),
    /Text must be between 1 and 400 characters/,
  );
  await assert.rejects(
    synthesizeSpeech("Hallo", "xx-XX"),
    /Unsupported TTS language/,
  );
});
