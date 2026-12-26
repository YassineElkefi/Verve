import type {
  LearningFocus,
  UserPreferences,
} from "../types/preferences";

const STORAGE_KEY = "verve-user-preferences";

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: "Learner",
  weeklyLessonGoal: 5,
  learningFocus: "balanced",
};

export interface PreferencesSnapshot {
  preferences: UserPreferences;
  isLoading: boolean;
  error: string | null;
}

const SERVER_SNAPSHOT: PreferencesSnapshot = {
  preferences: DEFAULT_PREFERENCES,
  isLoading: true,
  error: null,
};
let cachedSnapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function normalizePreferences(value: unknown): UserPreferences {
  if (!value || typeof value !== "object") {
    throw new Error("Saved preferences are not valid.");
  }

  const candidate = value as Partial<UserPreferences>;
  const learningFocus: LearningFocus =
    candidate.learningFocus === "lessons" ||
    candidate.learningFocus === "vocabulary"
      ? candidate.learningFocus
      : "balanced";
  const displayName =
    typeof candidate.displayName === "string"
      ? candidate.displayName.trim().slice(0, 30)
      : DEFAULT_PREFERENCES.displayName;
  if (!displayName) {
    throw new Error("Display name is required.");
  }
  const weeklyLessonGoal =
    typeof candidate.weeklyLessonGoal === "number" &&
    Number.isInteger(candidate.weeklyLessonGoal) &&
    candidate.weeklyLessonGoal >= 1 &&
    candidate.weeklyLessonGoal <= 14
      ? candidate.weeklyLessonGoal
      : DEFAULT_PREFERENCES.weeklyLessonGoal;

  return {
    displayName: displayName || DEFAULT_PREFERENCES.displayName,
    weeklyLessonGoal,
    learningFocus,
  };
}

export const preferencesRepository = {
  getSnapshot(): PreferencesSnapshot {
    if (typeof window === "undefined") return SERVER_SNAPSHOT;
    if (!cachedSnapshot.isLoading) return cachedSnapshot;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      cachedSnapshot = {
        preferences: stored
          ? normalizePreferences(JSON.parse(stored))
          : DEFAULT_PREFERENCES,
        isLoading: false,
        error: null,
      };
    } catch (error) {
      cachedSnapshot = {
        preferences: DEFAULT_PREFERENCES,
        isLoading: false,
        error:
          error instanceof SyntaxError
            ? "Saved preferences could not be read."
            : error instanceof Error
              ? error.message
              : "Your preferences could not be loaded.",
      };
    }
    return cachedSnapshot;
  },

  getServerSnapshot(): PreferencesSnapshot {
    return SERVER_SNAPSHOT;
  },

  savePreferences(preferences: UserPreferences): UserPreferences {
    const normalized = normalizePreferences(preferences);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    }
    cachedSnapshot = { preferences: normalized, isLoading: false, error: null };
    for (const listener of listeners) listener();
    return normalized;
  },

  setError(message: string): void {
    cachedSnapshot = {
      ...this.getSnapshot(),
      isLoading: false,
      error: message,
    };
    for (const listener of listeners) listener();
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    function syncPreferences(event: StorageEvent) {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      cachedSnapshot = SERVER_SNAPSHOT;
      preferencesRepository.getSnapshot();
      for (const subscriber of listeners) subscriber();
    }
    window.addEventListener("storage", syncPreferences);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", syncPreferences);
    };
  },
};
