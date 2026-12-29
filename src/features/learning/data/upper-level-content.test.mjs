import assert from "node:assert/strict";
import test from "node:test";

import { countries, getCourseId } from "./countries.ts";
import { registeredCourses } from "./course-registry.ts";
import { placementBanks } from "./placement-banks.ts";
import { upperSupplementsByLanguage } from "./levels/upper/index.ts";

const upperLevels = ["B2", "C1", "C2"];

test("all 18 upper-level courses (B2–C2) include authentic materials and bespoke exercises", () => {
  for (const country of countries) {
    assert.ok(
      upperSupplementsByLanguage[country.languageSlug],
      `Missing upper supplements for ${country.languageSlug}`,
    );

    for (const level of upperLevels) {
      const courseId = getCourseId(country.languageSlug, level);
      const registration = registeredCourses[courseId];
      assert.ok(registration, `Missing registration for ${courseId}`);

      for (const lesson of Object.values(registration.lessonContent)) {
        assert.ok(
          lesson.authenticMaterial,
          `${courseId} ${lesson.id} should include an authenticMaterial excerpt`,
        );
        assert.ok(lesson.authenticMaterial.title.trim().length > 0);
        assert.ok(lesson.authenticMaterial.body.trim().length > 40);
        assert.ok(lesson.authenticMaterial.translation.trim().length > 40);

        const bespokeCount = lesson.questions.filter((q) => q.exerciseType).length;
        assert.ok(
          bespokeCount >= 2,
          `${courseId} ${lesson.id} should include at least 2 bespoke upper-level exercises (found ${bespokeCount})`,
        );
      }
    }
  }
});

test("non-German courses contain no leaked German quotes and Russian options contain no mixed Latin-Cyrillic words", () => {
  for (const country of countries) {
    for (const level of ["A1", "A2", "B1", "B2", "C1", "C2"]) {
      const courseId = getCourseId(country.languageSlug, level);
      const { lessonContent } = registeredCourses[courseId];

      for (const lesson of Object.values(lessonContent)) {
        if (country.languageSlug !== "german") {
          for (const q of lesson.questions) {
            assert.ok(
              !q.prompt.includes("„") && !q.explanation.includes("„"),
              `Leaked German quote „ found in ${courseId} ${lesson.id}: ${q.prompt}`,
            );
          }
          if (lesson.authenticMaterial) {
            assert.ok(
              !lesson.authenticMaterial.body.includes("„"),
              `Leaked German quote „ found in authentic material of ${courseId} ${lesson.id}`,
            );
          }
        }

        if (country.languageSlug === "russian") {
          for (const q of lesson.questions) {
            for (const option of q.options) {
              // Flag mixed Cyrillic+Latin tokens (like the former "Я nunca работаю.")
              for (const token of option.split(/\s+/)) {
                const hasCyrillic = /[а-яА-ЯёЁ]/.test(token);
                const hasLatin = /[a-zA-Z]/.test(token);
                assert.ok(
                  !(hasCyrillic && hasLatin),
                  `Mixed Cyrillic/Latin token "${token}" in ${courseId} ${lesson.id}`,
                );
              }
              if (/[а-яА-ЯёЁ]/.test(option)) {
                assert.ok(
                  !/\bnunca\b/i.test(option),
                  `Leaked Spanish word in Russian option: ${option}`,
                );
              }
            }
          }
        }
      }
    }
  }
});

test("B2–C2 placement banks include authentic reading contexts across all languages", () => {
  for (const country of countries) {
    if (country.languageSlug === "german") continue;
    const bank = placementBanks[country.languageSlug];
    for (const band of upperLevels) {
      const reading = bank.find((q) => q.band === band && q.skill === "reading");
      assert.ok(reading, `${country.languageSlug} ${band} reading question`);
      assert.ok(
        reading.context && reading.context.trim().length > 40,
        `${country.languageSlug} ${band} reading placement question should include an authentic passage context`,
      );
    }
  }
});
