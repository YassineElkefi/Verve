import assert from "node:assert/strict";
import test from "node:test";

import { registeredCourses } from "../data/course-registry.ts";
import {
  evaluateTypedAnswer,
  getSpecialCharactersForLanguage,
  isCorrectWordBankAnswer,
  tokenizeForWordBank,
} from "./exercise-grading.ts";
import { getPronunciation } from "./pronunciation.ts";

test("all 54 courses populate clean Latin pronunciation readings for every vocabulary item", () => {
  const courses = Object.values(registeredCourses);
  assert.equal(courses.length, 54);

  const nonLatinScript = /[\u3040-\u30ff\u4e00-\u9fff\u0600-\u06ff\u0400-\u04ff]/;

  for (const { curriculum, lessonContent } of courses) {
    for (const lesson of Object.values(lessonContent)) {
      for (const item of lesson.vocabulary) {
        assert.ok(
          item.pronunciation && item.pronunciation.trim().length > 0,
          `${curriculum.id} ${lesson.id} (${item.term}) is missing pronunciation`,
        );
        assert.ok(
          !nonLatinScript.test(item.pronunciation),
          `${curriculum.id} ${lesson.id} (${item.term}) has unromanized pronunciation: ${item.pronunciation}`,
        );
      }
    }
  }
});

test("all 54 courses include all five exercise formats across their lessons", () => {
  const expectedFormats = [
    "multiple-choice",
    "typing",
    "word-bank",
    "dictation",
    "matching",
  ];

  for (const { curriculum, lessonContent } of Object.values(registeredCourses)) {
    const seenFormats = new Set();
    for (const lesson of Object.values(lessonContent)) {
      for (const question of lesson.questions) {
        seenFormats.add(question.format ?? "multiple-choice");
      }
    }
    for (const format of expectedFormats) {
      assert.ok(
        seenFormats.has(format),
        `${curriculum.id} is missing exercise format "${format}"`,
      );
    }
  }
});

test("evaluateTypedAnswer handles case, punctuation, diacritics, and script variants", () => {
  // German ß and umlauts
  assert.deepEqual(
    evaluateTypedAnswer("Ich heisse Anna", ["Ich heiße Anna."], "de-DE"),
    { isCorrect: true, accentHint: false },
  );
  assert.deepEqual(
    evaluateTypedAnswer("Tschuss", ["Tschüss"], "de-DE"),
    { isCorrect: true, accentHint: true },
  );

  // Spanish inverted punctuation and accents
  assert.deepEqual(
    evaluateTypedAnswer("como te llamas", ["¿Cómo te llamas?"], "es-ES"),
    { isCorrect: true, accentHint: true },
  );

  // Russian ё -> е
  assert.deepEqual(
    evaluateTypedAnswer("счет", ["счёт"], "ru-RU"),
    { isCorrect: true, accentHint: false },
  );

  // Arabic harakat and alef normalization
  assert.deepEqual(
    evaluateTypedAnswer("مرحبا", ["مرحباً"], "ar-SA"),
    { isCorrect: true, accentHint: false },
  );

  // Japanese romanization fallback
  assert.deepEqual(
    evaluateTypedAnswer(
      "kon-ni-chi-wa",
      ["こんにちは", getPronunciation("こんにちは", "ja-JP")],
      "ja-JP",
    ),
    { isCorrect: true, accentHint: false },
  );

  // Wrong answer rejected
  assert.deepEqual(
    evaluateTypedAnswer("wrong answer", ["Guten Morgen"], "de-DE"),
    { isCorrect: false, accentHint: false },
  );
});

test("word-bank tokenization, grading, and special character helpers work cleanly", () => {
  assert.deepEqual(
    tokenizeForWordBank("¿Cómo te llamas?"),
    ["Cómo", "te", "llamas"],
  );
  assert.equal(
    isCorrectWordBankAnswer(["Guten", "Morgen"], ["Guten", "Morgen"]),
    true,
  );
  assert.equal(
    isCorrectWordBankAnswer(["Morgen", "Guten"], ["Guten", "Morgen"]),
    false,
  );
  assert.ok(getSpecialCharactersForLanguage("de-DE").includes("ß"));
  assert.ok(getSpecialCharactersForLanguage("tr-TR").includes("ğ"));
  assert.deepEqual(getSpecialCharactersForLanguage("en-GB"), []);
});
