import assert from "node:assert/strict";
import test from "node:test";

import {
  calculateLearningStreak,
  calculateTotalXp,
  getCourseProgress,
  getRecentActivities,
  normalizeCompletions,
} from "./progress-metrics.ts";

test("normalizes duplicate completions and derives XP from lesson records", () => {
  const completions = normalizeCompletions([
    {
      courseId: "german-a1",
      lessonId: "lesson-1",
      score: 4,
      totalQuestions: 5,
      xpEarned: 40,
      completedAt: "2026-01-10T10:00:00.000Z",
    },
    {
      courseId: "german-a1",
      lessonId: "lesson-1",
      score: 5,
      totalQuestions: 5,
      xpEarned: 50,
      completedAt: "2026-01-11T10:00:00.000Z",
    },
  ]);

  assert.equal(completions.length, 1);
  assert.equal(completions[0].score, 5);
  assert.equal(calculateTotalXp(completions), 50);
});

test("course progress counts unique lessons and clamps the percentage", () => {
  const completions = [
    {
      courseId: "german-a1",
      lessonId: "lesson-1",
      score: 5,
      totalQuestions: 5,
      xpEarned: 50,
      completedAt: "2026-01-10T10:00:00.000Z",
    },
  ];

  assert.deepEqual(getCourseProgress(completions, "german-a1", 20), {
    completedCount: 1,
    totalLessons: 20,
    percentage: 5,
  });
});

test("course progress stays isolated when different languages reuse lesson IDs", () => {
  const completions = [
    {
      courseId: "german-a1",
      lessonId: "lesson-1",
      score: 5,
      totalQuestions: 5,
      xpEarned: 50,
      completedAt: "2026-01-10T10:00:00.000Z",
    },
    {
      courseId: "spanish-a1",
      lessonId: "lesson-1",
      score: 3,
      totalQuestions: 5,
      xpEarned: 30,
      completedAt: "2026-01-11T10:00:00.000Z",
    },
  ];

  assert.equal(getCourseProgress(completions, "german-a1", 20).completedCount, 1);
  assert.equal(getCourseProgress(completions, "spanish-a1", 20).completedCount, 1);
  assert.equal(getCourseProgress(completions, "french-a1", 20).completedCount, 0);
});

test("recent activity includes each event and is newest first", () => {
  const recent = getRecentActivities([
    {
      id: "lesson",
      type: "lesson_completed",
      courseId: "german-a1",
      lessonId: "lesson-1",
      score: 5,
      totalQuestions: 5,
      xpEarned: 50,
      occurredAt: "2026-01-10T10:00:00.000Z",
    },
    {
      id: "review",
      type: "vocabulary_reviewed",
      vocabularyId: "german-a1-hallo",
      occurredAt: "2026-01-11T10:00:00.000Z",
    },
    {
      id: "replay",
      type: "lesson_completed",
      courseId: "german-a1",
      lessonId: "lesson-1",
      score: 4,
      totalQuestions: 5,
      xpEarned: 40,
      occurredAt: "2026-01-12T10:00:00.000Z",
    },
  ], 1);

  assert.equal(recent.length, 1);
  assert.equal(recent[0].id, "replay");
});

const fixedToday = new Date(2026, 0, 15, 12);
const dateAtNoon = (day) => new Date(2026, 0, day, 12).toISOString();

test("learning streak counts distinct consecutive local days", () => {
  assert.equal(
    calculateLearningStreak(
      [dateAtNoon(15), dateAtNoon(14), dateAtNoon(14), dateAtNoon(13)],
      fixedToday,
    ),
    3,
  );
});

test("learning streak stops at a missed day", () => {
  assert.equal(
    calculateLearningStreak([dateAtNoon(15), dateAtNoon(13)], fixedToday),
    1,
  );
});

test("yesterday starts the streak when there is no activity today", () => {
  assert.equal(
    calculateLearningStreak([dateAtNoon(14), dateAtNoon(13)], fixedToday),
    2,
  );
});

test("activity older than yesterday does not keep the streak active", () => {
  assert.equal(
    calculateLearningStreak([dateAtNoon(13)], fixedToday),
    0,
  );
});

test("learning streak ignores invalid dates", () => {
  assert.equal(calculateLearningStreak(["not-a-date"], fixedToday), 0);
});
