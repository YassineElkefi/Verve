import assert from "node:assert/strict";
import test from "node:test";

import {
  isAppLocale,
  isRtlLocale,
  localeMetadata,
  locales,
  DEFAULT_LOCALE,
  matchLocale,
} from "./locales.ts";

const messages = Object.fromEntries(
  await Promise.all(
    locales.map(async (locale) => [
      locale,
      (await import(`./messages/${locale}.json`, { with: { type: "json" } }))
        .default,
    ]),
  ),
);

const english = messages[DEFAULT_LOCALE];
const keys = Object.keys(english);
const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort().join(",");

test("every supported locale has the same message keys and placeholders", () => {
  assert.ok(keys.length > 200, "dictionary should cover the app UI");
  for (const locale of locales) {
    const dictionary = messages[locale];
    assert.deepEqual(
      Object.keys(dictionary),
      keys,
      `${locale} should have the same keys as English`,
    );
    for (const key of keys) {
      assert.equal(
        typeof dictionary[key],
        "string",
        `${locale}.${key} must be a string`,
      );
      assert.ok(dictionary[key].trim().length > 0, `${locale}.${key} is empty`);
      assert.equal(
        placeholders(dictionary[key]),
        placeholders(english[key]),
        `${locale}.${key} must preserve all interpolation placeholders`,
      );
    }
  }
});

test("locale helpers recognize supported locales and RTL", () => {
  assert.deepEqual(locales, ["en", "fr", "ar", "es"]);
  assert.equal(isAppLocale("ar"), true);
  assert.equal(isAppLocale("de"), false);
  assert.equal(isRtlLocale("ar"), true);
  assert.equal(isRtlLocale("fr"), false);
  assert.equal(localeMetadata.ar.dir, "rtl");
  assert.equal(matchLocale("fr-FR,fr;q=0.9,en;q=0.8"), "fr");
  assert.equal(matchLocale("ar-SA,ar;q=0.9"), "ar");
  assert.equal(matchLocale("es-ES"), "es");
  assert.equal(matchLocale("de-DE,en-US;q=0.5"), "en");
  assert.equal(matchLocale(null), "en");
});
