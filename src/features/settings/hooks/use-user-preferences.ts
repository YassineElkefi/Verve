"use client";

import { useCallback, useSyncExternalStore } from "react";
import { translate } from "@/lib/i18n/dictionary";
import { getActiveAppLocale } from "@/lib/i18n/locales";
import { preferencesRepository } from "../lib/preferences-repository";
import type { UserPreferences } from "../types/preferences";

export function useUserPreferences() {
  const snapshot = useSyncExternalStore(
    preferencesRepository.subscribe,
    preferencesRepository.getSnapshot,
    preferencesRepository.getServerSnapshot,
  );

  const savePreferences = useCallback(async (value: UserPreferences) => {
    try {
      await preferencesRepository.savePreferences(value);
      return true;
    } catch (reason) {
      preferencesRepository.setError(
        reason instanceof Error
          ? reason.message
          : translate(getActiveAppLocale(), "api.error.saveFailed"),
      );
      return false;
    }
  }, []);

  const applyPreferences = useCallback((value: UserPreferences) => {
    preferencesRepository.applyPreferences(value);
  }, []);

  return { ...snapshot, savePreferences, applyPreferences };
}
