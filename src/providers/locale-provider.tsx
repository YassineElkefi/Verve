"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { flushSync } from "react-dom";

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
import type { CefrLevel } from "@/features/learning/types/course";

interface LocaleContextValue {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  t: (key: MessageKey, params?: TranslationParams) => string;
  messages: Record<MessageKey, string>;
  isRtl: boolean;
  isLocaleTransitioning: boolean;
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

  const [overrideLocale, setOverrideLocale] =
    useState<AppLocale | null>(null);

  const [isLocaleTransitioning, setIsLocaleTransitioning] = useState(false);

  const shouldReduceMotion = useReducedMotion();


  // A user-selected locale takes precedence over the loaded account preference.
  const locale =
    overrideLocale ?? (hasLoaded ? preferences.locale : browserLocale);

  useEffect(() => {
    const root = document.documentElement;

    root.lang = locale;
    root.dir = isRtlLocale(locale) ? "rtl" : "ltr";

    document.title = `${translate(locale, "common.appName")} — ${translate(
      locale,
      "landing.tagline",
    )}`;
  }, [locale]);

  const commitLocale = useCallback(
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

  const transitionRef = useRef<ViewTransition | null>(null);
  const setLocale = useCallback(
    (next: AppLocale) => {
      if (next === locale) return;

      const root = document.documentElement;

      const apply = () => {
        // Stop CSS transitions from animating the LTR/RTL flip
        root.dataset.localeSwap = "";
        flushSync(() => commitLocale(next));
        root.lang = next;
        root.dir = isRtlLocale(next) ? "rtl" : "ltr";
      };

      if (shouldReduceMotion || typeof document.startViewTransition !== "function") {
        apply();
        requestAnimationFrame(() =>
          requestAnimationFrame(() => delete root.dataset.localeSwap),
        );
        return;
      }

      setIsLocaleTransitioning(true);

      const transition = document.startViewTransition(async () => {
        apply();
        void document.body.offsetHeight; // request any new fonts now
        await document.fonts.ready;
      });
      transitionRef.current = transition;

      transition.finished.finally(() => {
        // A newer switch may have replaced this one
        if (transitionRef.current !== transition) return;
        delete root.dataset.localeSwap;
        setIsLocaleTransitioning(false);
      });
    },
    [commitLocale, locale, shouldReduceMotion],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      t: (key, params) => translate(locale, key, params),
      messages: getDictionary(locale),
      isRtl: isRtlLocale(locale),
      isLocaleTransitioning,
    }),
    [locale, setLocale, isLocaleTransitioning],
  );

  return (
    <LocaleContext.Provider value={value}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used inside LocaleProvider.");
  }

  return context;
}

/** Localized CEFR level name for the active app locale. */
export function useCefrLevelName(): (level: CefrLevel) => string {
  const { t } = useLocale();
  return useCallback(
    (level: CefrLevel) => t(`cefr.level.${level}` as MessageKey),
    [t],
  );
}
