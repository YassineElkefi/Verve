import { requestJson } from "@/lib/api-client";
import { translate } from "@/lib/i18n/dictionary";
import { getActiveAppLocale } from "@/lib/i18n/locales";
import type {
  CompleteLessonInput,
  LearningActivity,
  LearningProgress,
  ProgressSnapshot,
} from "../types/progress";
import { calculateTotalXp, normalizeCompletions } from "./progress-metrics";

const EMPTY_PROGRESS: LearningProgress = {
  completedLessons: [],
  activities: [],
  totalXp: 0,
  lastActivityAt: null,
};

const SERVER_SNAPSHOT: ProgressSnapshot = {
  progress: EMPTY_PROGRESS,
  isLoading: true,
  error: null,
};

let cachedSnapshot = SERVER_SNAPSHOT;
let loading: Promise<void> | null = null;
let accountGeneration = 0;
const listeners = new Set<() => void>();

function updateSnapshot(snapshot: ProgressSnapshot) {
  cachedSnapshot = snapshot;
  for (const listener of listeners) listener();
}

function updateProgress(progress: LearningProgress) {
  updateSnapshot({ progress, isLoading: false, error: null });
}

function applyActivity(activity: LearningActivity) {
  const activities = [
    ...cachedSnapshot.progress.activities.filter(({ id }) => id !== activity.id),
    activity,
  ];
  const latestActivity = [...activities].sort(
    (a, b) => Date.parse(a.occurredAt) - Date.parse(b.occurredAt),
  ).at(-1);
  updateProgress({
    ...cachedSnapshot.progress,
    activities,
    lastActivityAt: latestActivity?.occurredAt ?? null,
  });
}

async function loadProgress(): Promise<void> {
  if (loading) return loading;
  const generation = accountGeneration;
  const currentRequest = requestJson<{ progress: LearningProgress }>(
    "/api/user/progress",
  )
    .then(({ progress }) => {
      if (generation === accountGeneration) updateProgress(progress);
    })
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

function completeLesson(input: CompleteLessonInput): void {
  const occurredAt = new Date().toISOString();
  const eventId = crypto.randomUUID();
  const completion = {
    ...input,
    xpEarned: Math.max(0, Math.floor(input.score)) * 10,
    completedAt: occurredAt,
  };
  const completedLessons = normalizeCompletions([
    ...cachedSnapshot.progress.completedLessons,
    completion,
  ]);
  const activity: LearningActivity = {
    id: eventId,
    type: "lesson_completed",
    courseId: input.courseId,
    lessonId: input.lessonId,
    score: input.score,
    totalQuestions: input.totalQuestions,
    xpEarned: completion.xpEarned,
    occurredAt,
  };

  updateProgress({
    completedLessons,
    activities: [...cachedSnapshot.progress.activities, activity],
    totalXp: calculateTotalXp(completedLessons),
    lastActivityAt: occurredAt,
  });

  const generation = accountGeneration;
  void requestJson<{ progress: LearningProgress }>("/api/user/progress", {
    method: "POST",
    body: JSON.stringify({ input, eventId }),
  })
    .then(({ progress }) => {
      if (generation === accountGeneration) updateProgress(progress);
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
      void loadProgress();
    });
}

export const progressRepository = {
  getProgress(): LearningProgress {
    return cachedSnapshot.progress;
  },

  getSnapshot(): ProgressSnapshot {
    return typeof window === "undefined" ? SERVER_SNAPSHOT : cachedSnapshot;
  },

  getServerSnapshot(): ProgressSnapshot {
    return SERVER_SNAPSHOT;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    if (cachedSnapshot.isLoading) void loadProgress();
    return () => listeners.delete(listener);
  },

  completeLesson,
  acceptActivity(activity: LearningActivity, generation?: number) {
    if (generation !== undefined && generation !== accountGeneration) return;
    applyActivity(activity);
  },
  getAccountGeneration() {
    return accountGeneration;
  },
  resetForAccountChange() {
    accountGeneration += 1;
    loading = null;
    updateSnapshot(SERVER_SNAPSHOT);
  },
};
