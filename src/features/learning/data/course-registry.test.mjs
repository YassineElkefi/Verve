import assert from "node:assert/strict";
import test from "node:test";

import { courseCatalog } from "./course-catalog.ts";
import {
  cefrLevelNames,
  cefrLevels,
  countries,
  getCourseId,
  getCourseLanguageSlug,
  getCourseLevel,
  getCountryForCourse,
  getCourseTitle,
  getVisibleLevels,
  isLevelAtOrAbove,
} from "./countries.ts";
import {
  getAllRegisteredVocabulary,
  getRegisteredCourse,
  registeredCourses,
} from "./course-registry.ts";

test("every country has a complete, playable A1–C2 course path", () => {
  const expectedCourseCount = countries.length * cefrLevels.length;
  assert.equal(Object.keys(registeredCourses).length, expectedCourseCount);
  assert.equal(courseCatalog.length, expectedCourseCount);

  for (const country of countries) {
    for (const level of cefrLevels) {
      const courseId = getCourseId(country.languageSlug, level);
      const registration = getRegisteredCourse(courseId);
      assert.ok(registration, `${courseId} should be registered`);
      const { curriculum, lessonContent } = registration;

      assert.equal(curriculum.id, courseId);
      assert.equal(curriculum.level, level);
      assert.equal(curriculum.language, country.language);
      assert.equal(curriculum.languageCode, country.languageCode);
      assert.equal(curriculum.flag, country.flag);
      assert.equal(curriculum.units.length, 4);
      assert.equal(
        curriculum.units.reduce((count, unit) => count + unit.lessons.length, 0),
        20,
      );
      assert.equal(Object.keys(lessonContent).length, 20);

      const catalogEntry = courseCatalog.find((entry) => entry.id === courseId);
      assert.ok(catalogEntry, `${courseId} should appear in the catalog`);
      assert.equal(catalogEntry.lessonCount, 20);
      assert.equal(catalogEntry.title, getCourseTitle(country, level));

      for (const unit of curriculum.units) {
        assert.equal(unit.lessons.length, 5);
        assert.equal(unit.lessons[4].type, "review");
        for (const lesson of unit.lessons) {
          const content = lessonContent[lesson.id];
          assert.ok(content.vocabulary.length >= 3);
          assert.ok(content.explanations.length > 0);
          if (lesson.type === "review") {
            assert.equal(content.questions.length, 10);
          } else {
            assert.ok(content.questions.length >= 4);
          }
          assert.ok(content.speakingExercise.prompt.trim());
          assert.ok(content.speakingExercise.expectedAnswers.length > 0);
        }
      }
    }
  }
});

test("vocabulary IDs are unique across all registered courses", () => {
  const vocabulary = getAllRegisteredVocabulary();
  assert.ok(vocabulary.length > countries.length * cefrLevels.length * 20 * 3);
  assert.equal(new Set(vocabulary.map((item) => item.id)).size, vocabulary.length);
});

test("course ID helpers round-trip every country and CEFR level", () => {
  for (const country of countries) {
    for (const level of cefrLevels) {
      const courseId = getCourseId(country.languageSlug, level);
      assert.equal(getCourseLanguageSlug(courseId), country.languageSlug);
      assert.equal(getCourseLevel(courseId), level);
      assert.equal(getCountryForCourse(courseId)?.id, country.id);
    }
  }
  assert.equal(getCourseLanguageSlug("not-a-course"), undefined);
  assert.equal(getCourseLevel("not-a-course"), undefined);
  assert.equal(getCountryForCourse("not-a-course"), undefined);
});

test("placement acts as a floor that hides lower tiers", () => {
  assert.deepEqual(getVisibleLevels(undefined), cefrLevels);
  assert.deepEqual(getVisibleLevels("A1"), cefrLevels);
  assert.deepEqual(getVisibleLevels("B1"), ["B1", "B2", "C1", "C2"]);
  assert.deepEqual(getVisibleLevels("C2"), ["C2"]);

  assert.equal(isLevelAtOrAbove("A2", "B1"), false);
  assert.equal(isLevelAtOrAbove("B1", "B1"), true);
  assert.equal(isLevelAtOrAbove("C1", "B1"), true);
  assert.equal(cefrLevelNames.B1, "Intermediate");
});
