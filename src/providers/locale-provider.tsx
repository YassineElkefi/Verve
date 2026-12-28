"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  getDictionary,
  translate,
  type MessageKey,
  type TranslationParams,
} from "@/lib/i18n/dictionary";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  isAppLocale,
  isRtlLocale,
  matchLocale,
  type AppLocale,
} from "@/lib/i18n/locales";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";

interface LocaleContextValue {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  t: (key: MessageKey, params?: TranslationParams) => string;
  messages: Record<MessageKey, string>;
  isRtl: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const LOCALE_EVENT = "verve-locale-change";

function getStoredLocale(): AppLocale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isAppLocale(stored)) return stored;
    return matchLocale(
      window.navigator.languages?.join(",") ?? window.navigator.language,
    );
  } catch {
    return DEFAULT_LOCALE;
  }
}

function subscribeLocale(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LOCALE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LOCALE_EVENT, onStoreChange);
  };
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { preferences, hasLoaded, savePreferences } = useUserPreferences();
  const browserLocale = useSyncExternalStore(
    subscribeLocale,
    getStoredLocale,
    () => DEFAULT_LOCALE,
  );
  const [overrideLocale, setOverrideLocale] = useState<AppLocale | null>(null);

  // A signed-in account's saved locale wins; guests use browser/local storage.
  const locale = hasLoaded
    ? preferences.locale
    : (overrideLocale ?? browserLocale);

  useEffect(() => {
    if (!hasLoaded) return;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, preferences.locale);
    } catch {
      // Ignore private browsing / storage restrictions.
    }
  }, [hasLoaded, preferences.locale]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = isRtlLocale(locale) ? "rtl" : "ltr";
    document.title = `${translate(locale, "common.appName")} — ${translate(locale, "landing.tagline")}`;
  }, [locale]);

  const setLocale = useCallback(
    (next: AppLocale) => {
      setOverrideLocale(next);
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // Ignore private browsing / storage restrictions.
      }
      window.dispatchEvent(new Event(LOCALE_EVENT));
      if (hasLoaded && preferences.locale !== next) {
        void savePreferences({ ...preferences, locale: next });
      }
    },
    [hasLoaded, preferences, savePreferences],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key, params) => translate(locale, key, params),
      messages: getDictionary(locale),
      isRtl: isRtlLocale(locale),
    }),
    [locale, setLocale],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used inside LocaleProvider.");
  }
  return context;
}
