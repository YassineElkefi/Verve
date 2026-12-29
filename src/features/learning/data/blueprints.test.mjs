import assert from "node:assert/strict";
import test from "node:test";

import {
  blueprintsByLanguage,
  getLanguageBlueprints,
} from "./blueprints/index.ts";
import { cefrLevels, countries, getCourseId } from "./countries.ts";
import { registeredCourses } from "./course-registry.ts";
import { placementBanks } from "./placement-banks.ts";

const englishMessages = (
  await import("../../../lib/i18n/messages/en.json", { with: { type: "json" } })
).default;

test("every language has complete, clean A1–C2 blueprints that diverge from German", () => {
  assert.equal(Object.keys(blueprintsByLanguage).length, countries.length);

  for (const country of countries) {
    for (const level of cefrLevels) {
      const units = getLanguageBlueprints(country.languageSlug, level);
      assert.equal(units.length, 4, `${country.languageSlug} ${level} units`);

      for (const unit of units) {
        assert.equal(unit.title, unit.title.trim());
        assert.equal(unit.description, unit.description.trim());
        assert.equal(unit.canDo, unit.canDo.trim());
        assert.ok(unit.title.length > 0);
        assert.ok(unit.description.length > 0);
        assert.ok(unit.canDo.length > 0);
        assert.equal(unit.lessons.length, 5);

        for (const [title, description, focus] of unit.lessons) {
          assert.equal(title, title.trim());
          assert.equal(description, description.trim());
          assert.equal(focus, focus.trim());
          assert.ok(title.length > 0);
          assert.ok(description.length > 0);
          assert.ok(focus.length > 0);
          if (country.languageSlug !== "german") {
            assert.ok(
              !title.includes("Hallo!"),
              `${country.languageSlug} ${level} should not contain German greeting "Hallo!"`,
            );
          }
        }
      }

      if (country.languageSlug !== "german") {
        const germanUnitTitles = getLanguageBlueprints("german", level).map(
          (u) => u.title,
        );
        const unitTitles = units.map((u) => u.title);
        const sharedUnitTitles = unitTitles.filter((title) =>
          germanUnitTitles.includes(title),
        );
        assert.equal(
          sharedUnitTitles.length,
          0,
          `${country.languageSlug} ${level} should have distinct unit titles from German`,
        );
      }
    }
  }
});

test("non-German A1 courses no longer mirror German A1 unit titles", () => {
  const germanA1UnitTitles = registeredCourses["german-a1"].curriculum.units.map(
    (u) => u.title,
  );
  for (const country of countries) {
    if (country.languageSlug === "german") continue;
    const course = registeredCourses[getCourseId(country.languageSlug, "A1")];
    const titles = course.curriculum.units.map((u) => u.title);
    assert.equal(
      titles.filter((title) => germanA1UnitTitles.includes(title)).length,
      0,
      `${course.curriculum.id} should not share generic German A1 unit titles`,
    );
  }
});

test("every localization key emitted across all 36 courses and 6 placement banks exists in dictionary", () => {
  const validKeys = new Set(Object.keys(englishMessages));

  for (const { curriculum, lessonContent } of Object.values(registeredCourses)) {
    if (curriculum.titleKey) {
      assert.ok(
        validKeys.has(curriculum.titleKey),
        `Unknown course titleKey: ${curriculum.titleKey}`,
      );
    }
    for (const lesson of Object.values(lessonContent)) {
      if (lesson.completionMessageKey) {
        assert.ok(
          validKeys.has(lesson.completionMessageKey),
          `Unknown completionMessageKey: ${lesson.completionMessageKey}`,
        );
      }
      if (lesson.speakingExercise.promptKey) {
        assert.ok(
          validKeys.has(lesson.speakingExercise.promptKey),
          `Unknown speaking promptKey: ${lesson.speakingExercise.promptKey}`,
        );
      }
      for (const explanation of lesson.explanations) {
        for (const key of [
          explanation.titleKey,
          explanation.subtitleKey,
          explanation.descriptionKey,
        ]) {
          if (key) {
            assert.ok(validKeys.has(key), `Unknown explanation key: ${key}`);
          }
        }
      }
      for (const question of lesson.questions) {
        if (question.promptKey) {
          assert.ok(
            validKeys.has(question.promptKey),
            `Unknown question promptKey: ${question.promptKey}`,
          );
        }
        if (question.explanationKey) {
          assert.ok(
            validKeys.has(question.explanationKey),
            `Unknown question explanationKey: ${question.explanationKey}`,
          );
        }
      }
    }
  }

  for (const bank of Object.values(placementBanks)) {
    for (const question of bank) {
      if (question.promptKey) {
        assert.ok(
          validKeys.has(question.promptKey),
          `Unknown placement promptKey: ${question.promptKey}`,
        );
      }
    }
  }
});
