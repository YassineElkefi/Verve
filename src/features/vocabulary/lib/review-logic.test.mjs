import assert from "node:assert/strict";
import test from "node:test";

import {
  getCanonicalVocabulary,
  getUnlockedVocabulary,
  getVocabularyMasteryStats,
} from "./review-metrics.ts";
import { getReviewDayRange } from "./review-day.ts";
import { calculateNextReview } from "./review-scheduling.ts";

const now = new Date("2026-01-15T12:00:00.000Z").getTime();

test("good ratings advance through the spaced-repetition intervals", () => {
  const first = calculateNextReview(undefined, "good", "word", now);
  const second = calculateNextReview(first, "good", "word", now);
  const third = calculateNextReview(
    { ...second, intervalDays: 3 },
    "good",
    "word",
    now,
  );

  assert.deepEqual(
    [first.repetitions, first.intervalDays],
    [1, 1],
  );
  assert.deepEqual(
    [second.repetitions, second.intervalDays],
    [2, 3],
  );
  assert.deepEqual(
    [third.repetitions, third.intervalDays],
    [3, 8],
  );
});

test("hard ratings count as successful recalls and reduce ease", () => {
  const first = calculateNextReview(undefined, "hard", "word", now);
  const second = calculateNextReview(
    { ...first, intervalDays: 1 },
    "hard",
    "word",
    now,
  );

  assert.deepEqual(
    [first.repetitions, first.intervalDays, first.easeFactor],
    [1, 1, 2.35],
  );
  assert.deepEqual(
    [second.repetitions, second.intervalDays],
    [2, 2],
  );
});

test("again resets the streak, schedules a short retry, and respects the ease floor", () => {
  const review = calculateNextReview(
    {
      vocabularyId: "word",
      repetitions: 4,
      intervalDays: 20,
      easeFactor: 1.35,
      dueAt: new Date(now).toISOString(),
      lastReviewedAt: new Date(now - 1000).toISOString(),
    },
    "again",
    "word",
    now,
  );

  assert.deepEqual(
    [review.repetitions, review.intervalDays, review.easeFactor],
    [0, 0, 1.3],
  );
  assert.equal(
    new Date(review.dueAt).getTime() - now,
    10 * 60 * 1000,
  );
});

test("easy ratings schedule a longer interval and increase ease", () => {
  const review = calculateNextReview(undefined, "easy", "word", now);

  assert.deepEqual(
    [review.repetitions, review.intervalDays, review.easeFactor],
    [1, 10, 2.65],
  );
  assert.equal(
    new Date(review.dueAt).getTime() - now,
    10 * 24 * 60 * 60 * 1000,
  );
});

test("unlocks shared vocabulary once when any introduction lesson is complete", () => {
  const firstIntroduction = { ...vocabularyItem, lessonId: "lesson-1" };
  const secondIntroduction = { ...vocabularyItem, lessonId: "lesson-2" };
  const unlocked = getUnlockedVocabulary(
    [firstIntroduction, secondIntroduction],
    new Set(["german-a1:lesson-2"]),
  );

  assert.equal(unlocked.length, 1);
  assert.equal(unlocked[0].lessonId, "lesson-2");
});

test("review lessons reuse canonical vocabulary without creating duplicate cards", () => {
  const original = { ...vocabularyItem, lessonId: "lesson-1" };
  const reviewLessonCopy = { ...original };
  const vocabulary = getCanonicalVocabulary([
    { id: "lesson-1", vocabulary: [original] },
    { id: "review-lesson", vocabulary: [reviewLessonCopy] },
  ]);

  assert.deepEqual(vocabulary, [original]);
});

test("mastery statistics classify cards consistently and cover each card once", () => {
  const stats = getVocabularyMasteryStats(
    [
      vocabularyItem,
      { ...vocabularyItem, id: "learning" },
      { ...vocabularyItem, id: "mastered" },
    ],
    {
      learning: {
        vocabularyId: "learning",
        repetitions: 2,
        intervalDays: 6,
        easeFactor: 2.5,
        dueAt: "",
        lastReviewedAt: null,
      },
      mastered: {
        vocabularyId: "mastered",
        repetitions: 3,
        intervalDays: 7,
        easeFactor: 2.5,
        dueAt: "",
        lastReviewedAt: null,
      },
    },
  );

  assert.deepEqual(stats, { new: 1, learning: 1, mastered: 1 });
  assert.equal(stats.new + stats.learning + stats.mastered, 3);
});

test("review day ranges use the learner's local midnight boundaries", () => {
  const range = getReviewDayRange(now);
  const start = new Date(range.start);
  const end = new Date(range.end);
  const nextRange = getReviewDayRange(end.getTime());

  assert.equal(start.getHours(), 0);
  assert.equal(start.getMinutes(), 0);
  assert.equal(end.getHours(), 0);
  assert.equal(end.getMinutes(), 0);
  assert.equal(nextRange.start, range.end);
  assert.ok(end.getTime() - start.getTime() >= 23 * 60 * 60 * 1000);
  assert.ok(end.getTime() - start.getTime() <= 25 * 60 * 60 * 1000);
});

const vocabularyItem = {
  id: "shared",
  courseId: "german-a1",
  lessonId: "lesson-1",
  term: "Hallo",
  translation: "Hello",
  languageCode: "de-DE",
  pronunciation: "HAH-loh",
  example: "Hallo!",
  exampleTranslation: "Hello!",
  category: "greetings",
};
