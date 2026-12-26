import assert from "node:assert/strict";
import test from "node:test";

import { getWeeklyLessonCount } from "./weekly-progress.ts";

const completion = (lessonId, completedAt) => ({
  courseId: "german-a1",
  lessonId,
  score: 5,
  totalQuestions: 5,
  xpEarned: 50,
  completedAt,
});

test("weekly lesson count starts Monday and excludes future completions", () => {
  const now = new Date(2026, 0, 14, 12);
  const completions = [
    completion("monday", new Date(2026, 0, 12, 9).toISOString()),
    completion("sunday", new Date(2026, 0, 11, 9).toISOString()),
    completion("future", new Date(2026, 0, 15, 9).toISOString()),
    completion("invalid", "not-a-date"),
  ];

  assert.equal(getWeeklyLessonCount(completions, now), 1);
});
