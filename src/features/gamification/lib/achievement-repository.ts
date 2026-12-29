import { requestJson } from "@/lib/api-client";
import { translate } from "@/lib/i18n/dictionary";
import { getActiveAppLocale } from "@/lib/i18n/locales";
import {
  ACHIEVEMENTS,
  type UnlockedAchievement,
} from "./achievements.ts";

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
let loading: Promise<void> | null = null;
let unlockRequest: Promise<void> | null = null;
let accountGeneration = 0;
const listeners = new Set<() => void>();

function updateSnapshot(snapshot: AchievementSnapshot) {
  cachedSnapshot = snapshot;
  for (const listener of listeners) listener();
}

function loadAchievements(): Promise<void> {
  if (loading) return loading;
  const generation = accountGeneration;
  const currentRequest = requestJson<{ unlocked: UnlockedAchievement[] }>(
    "/api/user/achievements",
  )
    .then(({ unlocked }) =>
      generation === accountGeneration
        ? updateSnapshot({
            unlocked,
            newlyUnlocked: [],
            isLoading: false,
            error: null,
          })
        : undefined,
    )
    .catch((error: unknown) => {
      if (generation !== accountGeneration) return;
      updateSnapshot({
        ...cachedSnapshot,
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : translate(getActiveAppLocale(), "api.error.loadFailed"),
      });
    })
    .finally(() => {
      if (loading === currentRequest) loading = null;
    });
  loading = currentRequest;
  return currentRequest;
}

export const achievementRepository = {
  getSnapshot(): AchievementSnapshot {
    return typeof window === "undefined" ? SERVER_SNAPSHOT : cachedSnapshot;
  },

  getServerSnapshot(): AchievementSnapshot {
    return SERVER_SNAPSHOT;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    if (cachedSnapshot.isLoading) void loadAchievements();
    return () => listeners.delete(listener);
  },

  unlockEligible(ids: readonly string[]): void {
    if (
      cachedSnapshot.isLoading ||
      cachedSnapshot.error ||
      unlockRequest
    ) {
      return;
    }
    const unlockedIds = new Set(
      cachedSnapshot.unlocked.map(({ id }) => id),
    );
    const eligible = [
      ...new Set(ids.filter((id) => ACHIEVEMENT_IDS.has(id))),
    ].filter((id) => !unlockedIds.has(id));
    if (!eligible.length) return;

    const generation = accountGeneration;
    const currentRequest = requestJson<{
      unlocked: UnlockedAchievement[];
      newlyUnlocked: UnlockedAchievement[];
    }>("/api/user/achievements", { method: "POST" })
      .then(({ unlocked, newlyUnlocked }) => {
        if (generation !== accountGeneration) return;
        updateSnapshot({
          unlocked,
          newlyUnlocked,
          isLoading: false,
          error: null,
        });
      })
      .catch((error: unknown) => {
        if (generation !== accountGeneration) return;
        updateSnapshot({
          ...cachedSnapshot,
          error:
            error instanceof Error
              ? error.message
              : translate(getActiveAppLocale(), "api.error.saveFailed"),
        });
      })
      .finally(() => {
        if (unlockRequest === currentRequest) unlockRequest = null;
      });
    unlockRequest = currentRequest;
  },

  dismissCelebration(id: string): void {
    updateSnapshot({
      ...cachedSnapshot,
      newlyUnlocked: cachedSnapshot.newlyUnlocked.filter(
        (achievement) => achievement.id !== id,
      ),
    });
  },

  resetForAccountChange(): void {
    accountGeneration += 1;
    loading = null;
    unlockRequest = null;
    updateSnapshot(SERVER_SNAPSHOT);
  },
};
