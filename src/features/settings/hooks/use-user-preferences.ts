"use client";

import { useCallback, useSyncExternalStore } from "react";
import { preferencesRepository } from "../lib/preferences-repository";
import type { UserPreferences } from "../types/preferences";

export function useUserPreferences() {
  const snapshot = useSyncExternalStore(
    preferencesRepository.subscribe,
    preferencesRepository.getSnapshot,
    preferencesRepository.getServerSnapshot,
  );

  const savePreferences = useCallback((value: UserPreferences) => {
    try {
      preferencesRepository.savePreferences(value);
      return true;
    } catch (reason) {
      preferencesRepository.setError(
        reason instanceof Error
          ? reason.message
          : "Your preferences could not be saved.",
      );
      return false;
    }
  }, []);

  return { ...snapshot, savePreferences };
}
