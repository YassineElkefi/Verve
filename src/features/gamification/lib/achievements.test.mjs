import assert from "node:assert/strict";
import test from "node:test";

import {
  getAchievementStatuses,
  getEligibleAchievementIds,
} from "./achievements.ts";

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
