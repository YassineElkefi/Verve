export const locales = ["en", "fr", "ar", "es"] as const;

export type AppLocale = (typeof locales)[number];

export const DEFAULT_LOCALE: AppLocale = "en";

export const LOCALE_STORAGE_KEY = "verve-locale";

export const localeMetadata: Record<
  AppLocale,
  { label: string; nativeLabel: string; dir: "ltr" | "rtl"; short: string }
> = {
  en: { label: "English", nativeLabel: "English", dir: "ltr", short: "EN" },
  fr: { label: "French", nativeLabel: "Français", dir: "ltr", short: "FR" },
  ar: { label: "Arabic", nativeLabel: "العربية", dir: "rtl", short: "AR" },
  es: { label: "Spanish", nativeLabel: "Español", dir: "ltr", short: "ES" },
};

export function isAppLocale(value: unknown): value is AppLocale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

export function isRtlLocale(locale: AppLocale): boolean {
  return localeMetadata[locale].dir === "rtl";
}

/** Read the locale applied to <html lang> by LocaleProvider (client only). */
export function getActiveAppLocale(): AppLocale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;
  return isAppLocale(document.documentElement.lang)
    ? (document.documentElement.lang as AppLocale)
    : DEFAULT_LOCALE;
}

/** Match a browser Accept-Language header to one of the supported app locales. */
export function matchLocale(acceptLanguage: string | null): AppLocale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const preferred = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase())
    .filter(Boolean);
  for (const tag of preferred) {
    const base = tag.split("-")[0];
    if (isAppLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}
