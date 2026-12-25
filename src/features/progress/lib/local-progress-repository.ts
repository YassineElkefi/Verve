import type {
  LearningProgress,
  ProgressRepository,
} from "../types/progress";

const STORAGE_KEY = "verve-learning-progress";

const EMPTY_PROGRESS: LearningProgress = {
  completedLessons: [],
  totalXp: 0,
  lastActivityAt: null,
};

export const localProgressRepository: ProgressRepository = {
  getProgress() {
    if (typeof window === "undefined") {
      return EMPTY_PROGRESS;
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (!stored) return EMPTY_PROGRESS;

      const parsed = JSON.parse(stored) as LearningProgress;

      return {
        completedLessons: Array.isArray(parsed.completedLessons)
          ? parsed.completedLessons
          : [],
        totalXp:
          typeof parsed.totalXp === "number" ? parsed.totalXp : 0,
        lastActivityAt: parsed.lastActivityAt ?? null,
      };
    } catch {
      return EMPTY_PROGRESS;
    }
  },

  saveProgress(progress) {
    if (typeof window === "undefined") return;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  },
};