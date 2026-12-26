import type {
  LearningActivity,
  LearningProgress,
  NewLearningActivity,
  ProgressRepository,
} from "../types/progress";
import {
  calculateTotalXp,
  normalizeCompletions,
} from "./progress-metrics";

const STORAGE_KEY = "verve-learning-progress";

const EMPTY_PROGRESS: LearningProgress = {
  completedLessons: [],
  activities: [],
  totalXp: 0,
  lastActivityAt: null,
};

const SERVER_SNAPSHOT = {
  progress: EMPTY_PROGRESS,
  isLoading: true,
};

let cachedSnapshot: { progress: LearningProgress; isLoading: boolean } =
  SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

function getTimestamp(value: string): number | null {
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : null;
}

function normalizeActivities(
  activities: unknown,
  legacyCompletions: LearningProgress["completedLessons"],
): LearningActivity[] {
  const candidates = Array.isArray(activities)
    ? activities
    : legacyCompletions.map((completion) => ({
        type: "lesson_completed" as const,
        courseId: completion.courseId,
        lessonId: completion.lessonId,
        score: completion.score,
        totalQuestions: completion.totalQuestions,
        xpEarned: completion.xpEarned,
        occurredAt: completion.completedAt,
      }));

  return candidates.flatMap((candidate): LearningActivity[] => {
    if (
      !candidate ||
      typeof candidate !== "object" ||
      typeof candidate.occurredAt !== "string" ||
      getTimestamp(candidate.occurredAt) === null
    ) {
      return [];
    }

    const id =
      "id" in candidate && typeof candidate.id === "string"
        ? candidate.id
        : crypto.randomUUID();

    if (
      candidate.type === "lesson_completed" &&
      typeof candidate.courseId === "string" &&
      typeof candidate.lessonId === "string"
    ) {
      return [
        {
          id,
          type: "lesson_completed",
          courseId: candidate.courseId,
          lessonId: candidate.lessonId,
          score:
            typeof candidate.score === "number" &&
            Number.isFinite(candidate.score)
              ? Math.max(0, Math.floor(candidate.score))
              : 0,
          totalQuestions:
            typeof candidate.totalQuestions === "number" &&
            Number.isFinite(candidate.totalQuestions)
              ? Math.max(0, Math.floor(candidate.totalQuestions))
              : 0,
          xpEarned:
            typeof candidate.xpEarned === "number" &&
            Number.isFinite(candidate.xpEarned)
              ? Math.max(0, Math.floor(candidate.xpEarned))
              : 0,
          occurredAt: candidate.occurredAt,
        },
      ];
    }

    if (
      candidate.type === "vocabulary_reviewed" &&
      typeof candidate.vocabularyId === "string"
    ) {
      return [
        {
          id,
          type: "vocabulary_reviewed",
          vocabularyId: candidate.vocabularyId,
          occurredAt: candidate.occurredAt,
        },
      ];
    }

    return [];
  });
}

function createProgress(
  completedLessons: LearningProgress["completedLessons"],
  activities: LearningActivity[],
): LearningProgress {
  const latestActivity = [...activities].sort(
    (a, b) =>
      getTimestamp(b.occurredAt)! - getTimestamp(a.occurredAt)!,
  )[0];

  return {
    completedLessons,
    activities,
    totalXp: calculateTotalXp(completedLessons),
    lastActivityAt: latestActivity?.occurredAt ?? null,
  };
}

function loadProgress(): LearningProgress {
  if (typeof window === "undefined") return EMPTY_PROGRESS;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return EMPTY_PROGRESS;

    const parsed = JSON.parse(stored) as Partial<LearningProgress>;
    const completedLessons = normalizeCompletions(
      Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    );
    const activities = normalizeActivities(
      parsed.activities,
      completedLessons,
    );

    return createProgress(completedLessons, activities);
  } catch {
    return EMPTY_PROGRESS;
  }
}

function notifyListeners() {
  for (const listener of listeners) listener();
}

function updateCachedProgress(progress: LearningProgress) {
  cachedSnapshot = { progress, isLoading: false };
  notifyListeners();
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      cachedSnapshot = {
        progress: loadProgress(),
        isLoading: false,
      };
      notifyListeners();
    }
  });
}

export const localProgressRepository: ProgressRepository = {
  getProgress() {
    return this.getSnapshot().progress;
  },

  getSnapshot() {
    if (typeof window === "undefined") return SERVER_SNAPSHOT;

    if (cachedSnapshot.isLoading) {
      cachedSnapshot = {
        progress: loadProgress(),
        isLoading: false,
      };
    }

    return cachedSnapshot;
  },

  getServerSnapshot() {
    return SERVER_SNAPSHOT;
  },

  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  saveProgress(progress) {
    const completedLessons = normalizeCompletions(progress.completedLessons);
    const activities = normalizeActivities(
      progress.activities,
      completedLessons,
    );
    const normalized = createProgress(completedLessons, activities);

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    }

    updateCachedProgress(normalized);
  },

  createActivity(activity: NewLearningActivity) {
    const occurredAt = activity.occurredAt ?? new Date().toISOString();
    const id = crypto.randomUUID();
    return (
      activity.type === "lesson_completed"
        ? { ...activity, id, occurredAt }
        : { ...activity, id, occurredAt }
    );
  },

  recordActivity(activity: NewLearningActivity) {
    const current = this.getSnapshot().progress;
    const newActivity = this.createActivity(activity);
    const progress = createProgress(current.completedLessons, [
      ...current.activities,
      newActivity,
    ]);

    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }

    updateCachedProgress(progress);
    return newActivity;
  },
};
