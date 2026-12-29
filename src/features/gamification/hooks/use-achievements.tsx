"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import { calculateLearningStreak } from "@/features/progress/lib/progress-metrics";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import {
  getAchievementMetrics,
  getAchievementStatuses,
  getEligibleAchievementIds,
  type AchievementStatus,
} from "../lib/achievements";
import { achievementRepository } from "../lib/achievement-repository";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

interface AchievementsValue {
  achievements: AchievementStatus[];
  isLoading: boolean;
  error: string | null;
  celebration: AchievementStatus | null;
  dismissCelebration: () => void;
}

export function useAchievements(): AchievementsValue {
  const { progress, isLoading: isProgressLoading } = useLearningProgress();
  const {
    unlockedVocabulary,
    masteryStats,
    isLoading: isVocabularyLoading,
    currentTime,
  } = useVocabularyReview();
  const snapshot = useSyncExternalStore(
    achievementRepository.subscribe,
    achievementRepository.getSnapshot,
    achievementRepository.getServerSnapshot,
  );

  const metrics = useMemo(
    () =>
      getAchievementMetrics(
        progress,
        unlockedVocabulary.length,
        masteryStats.mastered,
        calculateLearningStreak(
          progress.activities.map((activity) => activity.occurredAt),
          new Date(currentTime),
        ),
      ),
    [progress, unlockedVocabulary.length, masteryStats.mastered, currentTime],
  );

  useEffect(() => {
    if (isProgressLoading || isVocabularyLoading || snapshot.isLoading) return;
    achievementRepository.unlockEligible(getEligibleAchievementIds(metrics));
  }, [isProgressLoading, isVocabularyLoading, metrics, snapshot.isLoading]);

  const dismissCelebration = useCallback(() => {
    const id = snapshot.newlyUnlocked[0]?.id;
    if (id) achievementRepository.dismissCelebration(id);
  }, [snapshot.newlyUnlocked]);

  const achievements = useMemo(
    () => getAchievementStatuses(metrics, snapshot.unlocked),
    [metrics, snapshot.unlocked],
  );

  const value = useMemo(
    () => ({
      achievements,
      isLoading:
        isProgressLoading || isVocabularyLoading || snapshot.isLoading,
      error: snapshot.error,
      celebration: achievements.find(
        (achievement) => achievement.id === snapshot.newlyUnlocked[0]?.id,
      ) ?? null,
      dismissCelebration,
    }),
    [
      achievements,
      isProgressLoading,
      isVocabularyLoading,
      snapshot,
      dismissCelebration,
    ],
  );

  return value;
}

export function AchievementCelebration() {
  const {
    celebration,
    dismissCelebration,
    achievements,
    error,
  } = useAchievements();
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const dismissButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (celebration) play("achievement");
  }, [celebration, play]);

  useEffect(() => {
    if (!celebration) return;
    function handleDialogKeys(event: KeyboardEvent) {
      if (event.key === "Escape") {
        dismissCelebration();
      } else if (event.key === "Tab") {
        event.preventDefault();
        dismissButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleDialogKeys);
    return () => window.removeEventListener("keydown", handleDialogKeys);
  }, [celebration, dismissCelebration]);

  return (
    <>
      {error && (
        <div
          role="alert"
          className="fixed bottom-4 end-4 z-[80] max-w-sm rounded-xl border border-danger/30 bg-surface p-4 text-sm shadow-lg"
        >
          {error}
        </div>
      )}
      {celebration && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="achievement-celebration-title"
            className="w-full max-w-sm rounded-3xl border border-border bg-surface p-7 text-center shadow-2xl"
          >
            <div
              aria-hidden="true"
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-3xl"
            >
              🏆
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-primary">
              {t("achievements.unlockedToast")}
            </p>
            <h2
              id="achievement-celebration-title"
              className="mt-2 text-2xl font-extrabold"
            >
              {celebration.name}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {celebration.description}
            </p>
            <button
              ref={dismissButtonRef}
              type="button"
              autoFocus
              onClick={dismissCelebration}
              className="mt-6 w-full rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90"
            >
              {t("achievements.keepGoing")}
            </button>
            <p className="sr-only" aria-live="polite">
              {t("achievements.srUnlockedCount", {
                count: achievements.filter(({ unlockedAt }) => unlockedAt).length,
              })}
            </p>
          </section>
        </div>
      )}
    </>
  );
}
