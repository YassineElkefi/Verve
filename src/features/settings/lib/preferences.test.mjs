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
    weeklyLessonGoal: 7,
    learningFocus: "lessons",
    activeCourseId: "german-a1",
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
