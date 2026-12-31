import assert from "node:assert/strict";
import test from "node:test";

import { cefrLevels, countries } from "./countries.ts";
import {
  allListeningTracks,
  getListeningTracksForLanguage,
} from "./listening/index.ts";
import {
  allWritingTracks,
  evaluateWritingDraft,
  getWritingTracksForLanguage,
} from "./writing/index.ts";

test("every language and CEFR level has authored listening and writing tracks", () => {
  for (const country of countries) {
    for (const level of cefrLevels) {
      const listening = getListeningTracksForLanguage(country.languageCode, level);
      assert.ok(
        listening.length >= 1,
        `${country.language} ${level} needs at least 1 listening track`,
      );
      const writing = getWritingTracksForLanguage(country.languageCode, level);
      assert.ok(
        writing.length >= 1,
        `${country.language} ${level} needs at least 1 writing track`,
      );
    }
  }
});

test("listening and writing tracks have unique IDs and valid exercises", () => {
  const seen = new Set();
  for (const track of allListeningTracks) {
    assert.equal(seen.has(track.id), false, `Duplicate listening ID: ${track.id}`);
    seen.add(track.id);
    assert.ok(track.transcript.trim().length > 10);
    assert.ok(track.questions.length >= 2);
    assert.ok(track.dictation.length >= 2);
  }
  for (const task of allWritingTracks) {
    assert.equal(seen.has(task.id), false, `Duplicate writing ID: ${task.id}`);
    seen.add(task.id);
    assert.ok(task.modelAnswer.trim().length > 10);
    assert.ok(task.requiredPhrases.length >= 3);
    assert.ok(task.guidedDrills.length >= 1);
  }
});

test("writing rubric detects word count and required phrases with diacritic normalization", () => {
  const task = getWritingTracksForLanguage("de-DE", "A1")[0];
  const empty = evaluateWritingDraft("", task);
  assert.equal(empty.wordCount, 0);
  assert.equal(empty.readinessPercent, 0);

  const model = evaluateWritingDraft(task.modelAnswer, task);
  assert.equal(model.meetsLength, true);
  assert.equal(model.missingPhrases.length, 0);
  assert.equal(model.readinessPercent, 100);
});
