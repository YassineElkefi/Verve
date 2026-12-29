import assert from "node:assert/strict";
import test from "node:test";

import { normalizePreferences } from "./preferences-validation.ts";

test("preferences are normalized and an empty display name is rejected", () => {
  const saved = normalizePreferences({
    displayName: "  Sam  ",
    weeklyLessonGoal: 7,
    learningFocus: "lessons",
  });

  assert.deepEqual(saved, {
    displayName: "Sam",
    avatarId: "fox",
    weeklyLessonGoal: 7,
    learningFocus: "lessons",
    activeCourseId: "german-a1",
    placedLevels: {},
    locale: "en",
    soundEnabled: true,
  });
  assert.throws(
    () =>
      normalizePreferences({
        ...saved,
        displayName: "  ",
      }),
    /Display name is required/,
  );
});

test("active course selection persists and missing legacy selections default to German A1", () => {
  assert.equal(
    normalizePreferences({
      displayName: "Sam",
      weeklyLessonGoal: 5,
      learningFocus: "balanced",
      activeCourseId: "spanish-a1",
    }).activeCourseId,
    "spanish-a1",
  );

  assert.equal(
    normalizePreferences({
      displayName: "Sam",
      weeklyLessonGoal: 5,
      learningFocus: "balanced",
    }).activeCourseId,
    "german-a1",
  );
});

test("placement floors are preserved and lift an active course below the placed tier", () => {
  const normalized = normalizePreferences({
    displayName: "Sam",
    weeklyLessonGoal: 5,
    learningFocus: "balanced",
    activeCourseId: "spanish-a1",
    placedLevels: { spanish: "B1", german: "C1", invalid: "A2", french: "X1" },
  });

  assert.equal(normalized.activeCourseId, "spanish-b1");
  assert.deepEqual(normalized.placedLevels, { spanish: "B1", german: "C1" });
});

test("supported UI locales persist and unsupported locales default to English", () => {
  for (const locale of ["en", "fr", "ar", "es"]) {
    assert.equal(
      normalizePreferences({ displayName: "Sam", locale }).locale,
      locale,
    );
  }
  assert.equal(
    normalizePreferences({ displayName: "Sam", locale: "de" }).locale,
    "en",
  );
});

test("sound preference persists and defaults to enabled", () => {
  assert.equal(
    normalizePreferences({ displayName: "Sam", soundEnabled: false })
      .soundEnabled,
    false,
  );
  assert.equal(
    normalizePreferences({ displayName: "Sam", soundEnabled: "no" })
      .soundEnabled,
    true,
  );
});

test("avatar selection persists and unknown avatars default to fox", () => {
  assert.equal(
    normalizePreferences({ displayName: "Sam", avatarId: "owl" }).avatarId,
    "owl",
  );
  assert.equal(
    normalizePreferences({ displayName: "Sam", avatarId: "unknown" }).avatarId,
    "fox",
  );
});
