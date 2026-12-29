const ARABIC_SCRIPT_RE = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
const LATIN_OR_CYRILLIC_RE = /[A-Za-z\u0400-\u04FF]/;

export function isRtlLanguage(languageCode?: string): boolean {
  return Boolean(languageCode && /^ar(?:-|$)/i.test(languageCode));
}

export function containsArabicScript(text: string): boolean {
  return ARABIC_SCRIPT_RE.test(text);
}

/**
 * Determine the proper HTML `dir` for a sentence or paragraph.
 * Pure Arabic text always gets `"rtl"` so multi-line paragraphs and
 * trailing punctuation (`.`, `؟`, `،`, `!`) render in natural RTL order.
 */
export function getContentDir(
  text?: string,
  languageCode?: string,
): "rtl" | "auto" | undefined {
  if (!text) return isRtlLanguage(languageCode) ? "rtl" : undefined;
  if (!containsArabicScript(text)) return undefined;
  return LATIN_OR_CYRILLIC_RE.test(text) ? "auto" : "rtl";
}

export function isPureRtlText(text?: string, languageCode?: string): boolean {
  return getContentDir(text, languageCode) === "rtl";
}
