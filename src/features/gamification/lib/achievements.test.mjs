import assert from "node:assert/strict";
import test from "node:test";

import {
  getAchievementStatuses,
  getEligibleAchievementIds,
} from "./achievements.ts";
import { achievementRepository } from "./achievement-repository.ts";

test("achievement progress caps at the goal and records unlocked state", () => {
  const statuses = getAchievementStatuses(
    {
      lessons: 3,
      unlockedWords: 20,
      masteredWords: 0,
      reviews: 0,
      streak: 0,
      xp: 0,
    },
    [{ id: "first-steps", unlockedAt: "2026-01-01T00:00:00.000Z" }],
  );

  assert.equal(statuses[0].percentage, 100);
  assert.equal(statuses[0].unlockedAt, "2026-01-01T00:00:00.000Z");
  assert.equal(statuses[1].percentage, 30);
});

test("eligibility is derived from each metric threshold", () => {
  assert.deepEqual(
    getEligibleAchievementIds({
      lessons: 10,
      unlockedWords: 50,
      masteredWords: 25,
      reviews: 10,
      streak: 7,
      xp: 500,
    }),
    [
      "first-steps",
      "dedicated-learner",
      "word-collector",
      "memory-master",
      "review-rookie",
      "consistent",
      "unstoppable",
      "rising-star",
    ],
  );
});

test("achievement unlocks are persisted once and unknown IDs are ignored", () => {
  const originalWindow = globalThis.window;
  const originalLocalStorage = globalThis.localStorage;
  const values = new Map();
  globalThis.window = {};
  globalThis.localStorage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };

  try {
    achievementRepository.unlockEligible(["first-steps", "unknown"]);
    const first = achievementRepository.getSnapshot();
    achievementRepository.unlockEligible(["first-steps"]);
    const second = achievementRepository.getSnapshot();

    assert.deepEqual(first.newlyUnlocked.map(({ id }) => id), ["first-steps"]);
    assert.equal(second.unlocked.length, 1);
    assert.equal(
      JSON.parse(values.get("verve-achievements")).length,
      1,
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
