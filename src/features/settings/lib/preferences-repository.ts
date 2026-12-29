import { requestJson } from "@/lib/api-client";
import { translate } from "@/lib/i18n/dictionary";
import { getActiveAppLocale } from "@/lib/i18n/locales";
import type { UserPreferences } from "../types/preferences";
import {
  DEFAULT_PREFERENCES,
  normalizePreferences,
} from "./preferences-validation";

export { DEFAULT_PREFERENCES };

export interface PreferencesSnapshot {
  preferences: UserPreferences;
  isLoading: boolean;
  hasLoaded: boolean;
  error: string | null;
}

const SERVER_SNAPSHOT: PreferencesSnapshot = {
  preferences: DEFAULT_PREFERENCES,
  isLoading: true,
  hasLoaded: false,
  error: null,
};

let cachedSnapshot = SERVER_SNAPSHOT;
let loading: Promise<void> | null = null;
let accountGeneration = 0;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) listener();
}

function updateSnapshot(snapshot: PreferencesSnapshot) {
  cachedSnapshot = snapshot;
  notifyListeners();
}

function loadPreferences(): Promise<void> {
  if (loading) return loading;
  const generation = accountGeneration;
  const currentRequest = requestJson<{ preferences: UserPreferences }>(
    "/api/user/preferences",
  )
    .then(({ preferences }) => {
      if (generation !== accountGeneration) return;
      cachedSnapshot = {
        preferences: normalizePreferences(preferences),
        isLoading: false,
        hasLoaded: true,
        error: null,
      };
      notifyListeners();
    })
    .catch((error: unknown) => {
      if (generation !== accountGeneration) return;
      cachedSnapshot = {
        ...cachedSnapshot,
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : translate(getActiveAppLocale(), "api.error.loadFailed"),
      };
      notifyListeners();
    })
    .finally(() => {
      if (loading === currentRequest) loading = null;
    });
  loading = currentRequest;
  return currentRequest;
}

export const preferencesRepository = {
  getSnapshot(): PreferencesSnapshot {
    return typeof window === "undefined" ? SERVER_SNAPSHOT : cachedSnapshot;
  },

  getServerSnapshot(): PreferencesSnapshot {
    return SERVER_SNAPSHOT;
  },

  async savePreferences(preferences: UserPreferences): Promise<UserPreferences> {
    const normalized = normalizePreferences(preferences);
    const previous = cachedSnapshot;
    const generation = accountGeneration;
    updateSnapshot({
      preferences: normalized,
      isLoading: false,
      hasLoaded: previous.hasLoaded,
      error: null,
    });

    try {
      const response = await requestJson<{ preferences: UserPreferences }>(
        "/api/user/preferences",
        {
          method: "PATCH",
          body: JSON.stringify({ preferences: normalized }),
        },
      );
      if (generation !== accountGeneration) return response.preferences;
      updateSnapshot({
        preferences: normalizePreferences(response.preferences),
        isLoading: false,
        hasLoaded: true,
        error: null,
      });
      return response.preferences;
    } catch (error) {
      if (generation !== accountGeneration) throw error;
      updateSnapshot({
        ...previous,
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : translate(getActiveAppLocale(), "api.error.saveFailed"),
      });
      throw error;
    }
  },

  applyPreferences(preferences: UserPreferences): void {
    updateSnapshot({
      preferences: normalizePreferences(preferences),
      isLoading: false,
      hasLoaded: true,
      error: null,
    });
  },

  setError(message: string): void {
    updateSnapshot({ ...cachedSnapshot, isLoading: false, error: message });
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    if (cachedSnapshot.isLoading) void loadPreferences();
    return () => listeners.delete(listener);
  },

  resetForAccountChange(): void {
    accountGeneration += 1;
    loading = null;
    updateSnapshot(SERVER_SNAPSHOT);
  },
};
