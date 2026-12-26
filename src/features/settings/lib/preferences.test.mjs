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
