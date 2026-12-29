/**
 * Pure normalization and grading helpers for interactive lesson exercises
 * (typing, dictation, word bank, and matching) across all 9 supported languages.
 */

export interface TypedAnswerResult {
  isCorrect: boolean;
  /** True when the answer matched after ignoring diacritics/accents. */
  accentHint: boolean;
}

const SPECIAL_CHARACTERS: Record<string, string[]> = {
  de: ["ä", "ö", "ü", "ß"],
  es: ["á", "é", "í", "ó", "ú", "ñ", "¿", "¡"],
  fr: ["é", "è", "ê", "ë", "à", "â", "ç", "ô", "ù", "û", "œ"],
  it: ["à", "è", "é", "ì", "ò", "ù"],
  tr: ["ç", "ğ", "ı", "İ", "ö", "ş", "ü"],
};

const NON_LATIN_LANGS = new Set(["ja", "ar", "ru"]);

export function getSpecialCharactersForLanguage(languageCode: string): string[] {
  const lang = languageCode.toLowerCase().split("-")[0];
  return SPECIAL_CHARACTERS[lang] ?? [];
}

export function isNonLatinLanguage(languageCode: string): boolean {
  const lang = languageCode.toLowerCase().split("-")[0];
  return NON_LATIN_LANGS.has(lang);
}

export function normalizeExerciseAnswer(
  text: string,
  languageCode: string,
  options?: { stripDiacritics?: boolean },
): string {
  const lang = languageCode.toLowerCase().split("-")[0];
  let normalized = text.toLocaleLowerCase(languageCode);

  if (lang === "de") {
    normalized = normalized.replaceAll("ß", "ss");
  }
  if (lang === "ru") {
    normalized = normalized.replaceAll("ё", "е");
  }
  if (lang === "ar") {
    normalized = normalized
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه");
  }

  if (options?.stripDiacritics) {
    normalized = normalized
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  } else {
    normalized = normalized.normalize("NFC");
  }

  return normalized
    .replace(/['’`]/g, "'")
    .replace(/[^\p{L}\p{N}\s']/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function evaluateTypedAnswer(
  input: string,
  acceptedAnswers: readonly string[],
  languageCode: string,
): TypedAnswerResult {
  const strictInput = normalizeExerciseAnswer(input, languageCode, {
    stripDiacritics: false,
  });
  if (!strictInput) {
    return { isCorrect: false, accentHint: false };
  }

  const exactMatch = acceptedAnswers.some(
    (answer) =>
      normalizeExerciseAnswer(answer, languageCode, {
        stripDiacritics: false,
      }) === strictInput,
  );
  if (exactMatch) {
    return { isCorrect: true, accentHint: false };
  }

  const looseInput = normalizeExerciseAnswer(input, languageCode, {
    stripDiacritics: true,
  });
  const looseMatch = acceptedAnswers.some(
    (answer) =>
      normalizeExerciseAnswer(answer, languageCode, {
        stripDiacritics: true,
      }) === looseInput,
  );
  if (looseMatch) {
    return { isCorrect: true, accentHint: true };
  }

  // Also allow ignoring apostrophes (e.g. "im" vs "i'm" or "mappelle" vs "m'appelle")
  const compactInput = looseInput.replaceAll("'", "");
  const compactMatch = acceptedAnswers.some(
    (answer) =>
      normalizeExerciseAnswer(answer, languageCode, {
        stripDiacritics: true,
      }).replaceAll("'", "") === compactInput,
  );
  if (compactMatch) {
    return { isCorrect: true, accentHint: true };
  }

  return { isCorrect: false, accentHint: false };
}

export function isCorrectWordBankAnswer(
  selectedTokens: readonly string[],
  expectedTokens: readonly string[],
): boolean {
  if (selectedTokens.length !== expectedTokens.length) return false;
  return selectedTokens.every((token, index) => token === expectedTokens[index]);
}

/**
 * Splits a sentence into clean word tiles for word-bank assembly,
 * stripping trailing sentence punctuation so tiles look crisp.
 */
export function tokenizeForWordBank(sentence: string): string[] {
  return sentence
    .trim()
    .replace(/^[¿¡]+/, "")
    .replace(/[.!?؟。]+$/, "")
    .split(/\s+/)
    .map((token) => token.replace(/^[,;:«»"“”()]+|[,;:«»"“”()]+$/g, ""))
    .filter((token) => token.length > 0);
}
