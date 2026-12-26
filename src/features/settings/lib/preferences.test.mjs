import assert from "node:assert/strict";
import test from "node:test";

import { preferencesRepository } from "./preferences-repository.ts";

test("preferences persist normalized values and reject an empty display name", () => {
  const originalWindow = globalThis.window;
  const originalLocalStorage = globalThis.localStorage;
  const values = new Map();
  globalThis.window = {};
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };

  try {
    const saved = preferencesRepository.savePreferences({
      displayName: "  Sam  ",
      weeklyLessonGoal: 7,
      learningFocus: "lessons",
    });

    assert.deepEqual(saved, {
      displayName: "Sam",
      weeklyLessonGoal: 7,
      learningFocus: "lessons",
    });
    assert.deepEqual(
      JSON.parse(values.get("verve-user-preferences")),
      saved,
    );
    assert.throws(
      () =>
        preferencesRepository.savePreferences({
          ...saved,
          displayName: "  ",
        }),
      /Display name is required/,
    );
  } finally {
    if (originalWindow === undefined) {
      delete globalThis.window;
    } else {
      globalThis.window = originalWindow;
    }
    if (originalLocalStorage === undefined) {
      delete globalThis.localStorage;
    } else {
      globalThis.localStorage = originalLocalStorage;
    }
  }
});
