import assert from "node:assert/strict";
import test from "node:test";

import { arabicA1Course } from "./arabic-a1.ts";
import { englishA1Course } from "./english-a1.ts";
import { frenchA1Course } from "./french-a1.ts";
import { italianA1Course } from "./italian-a1.ts";
import { japaneseA1Course } from "./japanese-a1.ts";
import { russianA1Course } from "./russian-a1.ts";
import { spanishA1Course } from "./spanish-a1.ts";
import { turkishA1Course } from "./turkish-a1.ts";

const languageCourses = [
  spanishA1Course,
  frenchA1Course,
  italianA1Course,
  englishA1Course,
  russianA1Course,
  arabicA1Course,
  japaneseA1Course,
  turkishA1Course,
];

test("each new A1 course has four complete units with playable lessons", () => {
  for (const course of languageCourses) {
    assert.equal(course.curriculum.units.length, 4);
    assert.equal(
      course.curriculum.units.reduce(
        (count, unit) => count + unit.lessons.length,
        0,
      ),
      20,
    );
    assert.equal(Object.keys(course.lessonContent).length, 20);

    for (const unit of course.curriculum.units) {
      assert.equal(unit.lessons.length, 5);
      assert.equal(unit.lessons[4].type, "review");

      const unitAuthenticCount = unit.lessons.filter(
        (lesson) => Boolean(course.lessonContent[lesson.id].authenticMaterial),
      ).length;
      assert.ok(
        unitAuthenticCount >= 2,
        `${course.curriculum.id} ${unit.id} should include handcrafted authentic material`,
      );

      for (const lesson of unit.lessons) {
        const content = course.lessonContent[lesson.id];
        assert.ok(content.vocabulary.length >= 3);
        assert.ok(content.explanations.length >= 4);
        assert.ok(content.speakingExercise.expectedAnswers.length > 0);
        assert.equal(content.questions.length, lesson.type === "review" ? 10 : 6);
        for (const question of content.questions) {
          const format = question.format ?? "multiple-choice";
          if (format === "multiple-choice") {
            assert.ok(question.options[question.correct]);
          } else if (format === "typing") {
            assert.ok(question.acceptedAnswers?.length > 0);
          } else if (format === "dictation") {
            assert.ok(question.audioText?.trim());
            assert.ok(question.acceptedAnswers?.length > 0);
          } else if (format === "word-bank") {
            assert.ok(question.wordBankTokens?.length >= 2);
          } else if (format === "matching") {
            assert.ok(question.pairs?.length >= 3);
          }
        }
        for (const item of content.vocabulary) {
          assert.equal(item.languageCode, course.curriculum.languageCode);
        }
      }
    }
  }
});

