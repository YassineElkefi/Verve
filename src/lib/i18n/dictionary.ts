import ar from "./messages/ar.json";
import en from "./messages/en.json";
import es from "./messages/es.json";
import fr from "./messages/fr.json";
import { DEFAULT_LOCALE, type AppLocale } from "./locales";

const dictionaries = { en, fr, ar, es } as const;

export type MessageKey = keyof typeof en;

export type TranslationParams = Record<string, string | number>;

export function getDictionary(locale: AppLocale): Record<MessageKey, string> {
  return dictionaries[locale];
}

/** Look up a message in the active locale with an English fallback. */
export function translate(
  locale: AppLocale,
  key: MessageKey,
  params?: TranslationParams,
): string {
  const template =
    dictionaries[locale][key] ?? dictionaries[DEFAULT_LOCALE][key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}
