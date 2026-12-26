import {
  ACHIEVEMENTS,
  type UnlockedAchievement,
} from "./achievements.ts";

const STORAGE_KEY = "verve-achievements";
const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map(({ id }) => id));

export interface AchievementSnapshot {
  unlocked: UnlockedAchievement[];
  newlyUnlocked: UnlockedAchievement[];
  isLoading: boolean;
  error: string | null;
}

const SERVER_SNAPSHOT: AchievementSnapshot = {
  unlocked: [],
  newlyUnlocked: [],
  isLoading: true,
  error: null,
};
let cachedSnapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function readUnlocked(): UnlockedAchievement[] {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("Saved achievements could not be read.");
  }

  if (!Array.isArray(parsed)) {
    throw new Error("Saved achievements could not be read.");
  }

  const seen = new Set<string>();
  return parsed.flatMap((entry): UnlockedAchievement[] => {
    if (
      !entry ||
      typeof entry !== "object" ||
      !("id" in entry) ||
      typeof entry.id !== "string" ||
      !ACHIEVEMENT_IDS.has(entry.id) ||
      !("unlockedAt" in entry) ||
      typeof entry.unlockedAt !== "string" ||
      !Number.isFinite(new Date(entry.unlockedAt).getTime()) ||
      seen.has(entry.id)
    ) {
      return [];
    }

    seen.add(entry.id);
    return [{ id: entry.id, unlockedAt: entry.unlockedAt }];
  });
}

export const achievementRepository = {
  getSnapshot(): AchievementSnapshot {
    if (typeof window === "undefined") return SERVER_SNAPSHOT;
    if (!cachedSnapshot.isLoading) return cachedSnapshot;

    try {
      cachedSnapshot = {
        unlocked: readUnlocked(),
        newlyUnlocked: [],
        isLoading: false,
        error: null,
      };
    } catch (reason) {
      cachedSnapshot = {
        unlocked: [],
        newlyUnlocked: [],
        isLoading: false,
        error:
          reason instanceof Error
            ? reason.message
            : "Saved achievements could not be read.",
      };
    }
    return cachedSnapshot;
  },

  getServerSnapshot(): AchievementSnapshot {
    return SERVER_SNAPSHOT;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      cachedSnapshot = SERVER_SNAPSHOT;
      achievementRepository.getSnapshot();
      for (const subscriber of listeners) subscriber();
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  },

  unlockEligible(ids: readonly string[]): void {
    const snapshot = this.getSnapshot();
    if (snapshot.error) return;
    const unlocked = snapshot.unlocked;
    const unlockedIds = new Set(unlocked.map(({ id }) => id));
    const newlyUnlocked = ids
      .filter((id) => ACHIEVEMENT_IDS.has(id) && !unlockedIds.has(id))
      .map((id) => ({ id, unlockedAt: new Date().toISOString() }));

    if (newlyUnlocked.length === 0 || typeof window === "undefined") return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...unlocked, ...newlyUnlocked]),
      );
      cachedSnapshot = {
        unlocked: [...unlocked, ...newlyUnlocked],
        newlyUnlocked,
        isLoading: false,
        error: null,
      };
      for (const listener of listeners) listener();
    } catch (reason) {
      cachedSnapshot = {
        ...snapshot,
        error:
          reason instanceof Error
            ? reason.message
            : "Achievements could not be saved.",
      };
      for (const listener of listeners) listener();
    }
  },

  dismissCelebration(id: string): void {
    const snapshot = this.getSnapshot();
    cachedSnapshot = {
      ...snapshot,
      newlyUnlocked: snapshot.newlyUnlocked.filter(
        (achievement) => achievement.id !== id,
      ),
    };
    for (const listener of listeners) listener();
  },
};
