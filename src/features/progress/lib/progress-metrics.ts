import type {
  LearningActivity,
  LessonCompletion,
} from "../types/progress";

function getValidTimestamp(value: string): number | null {
  const timestamp = new Date(value).getTime();
  return Number.isFinite(timestamp) ? timestamp : null;
}

export function normalizeCompletions(
  completions: readonly LessonCompletion[],
): LessonCompletion[] {
  const latestByLesson = new Map<string, LessonCompletion>();

  for (const completion of completions) {
    if (
      !completion ||
      typeof completion.courseId !== "string" ||
      typeof completion.lessonId !== "string" ||
      !completion.courseId ||
      !completion.lessonId ||
      getValidTimestamp(completion.completedAt) === null
    ) {
      continue;
    }

    const totalQuestions = Math.max(
      0,
      Number.isFinite(completion.totalQuestions)
        ? Math.floor(completion.totalQuestions)
        : 0,
    );
    const score = Math.max(
      0,
      Math.min(
        totalQuestions,
        Number.isFinite(completion.score)
          ? Math.floor(completion.score)
          : 0,
      ),
    );
    const xpEarned = Math.max(
      0,
      Number.isFinite(completion.xpEarned)
        ? Math.floor(completion.xpEarned)
        : 0,
    );
    const normalized: LessonCompletion = {
      ...completion,
      score,
      totalQuestions,
      xpEarned,
    };
    const key = `${completion.courseId}:${completion.lessonId}`;
    const existing = latestByLesson.get(key);

    if (
      !existing ||
      getValidTimestamp(normalized.completedAt)! >
        getValidTimestamp(existing.completedAt)!
    ) {
      latestByLesson.set(key, normalized);
    }
  }

  return [...latestByLesson.values()];
}

export function calculateTotalXp(completions: readonly LessonCompletion[]): number {
  return completions.reduce(
    (total, completion) => total + Math.max(0, completion.xpEarned),
    0,
  );
}

export function getCourseCompletions(
  completions: readonly LessonCompletion[],
  courseId: string,
): LessonCompletion[] {
  return normalizeCompletions(completions).filter(
    (completion) => completion.courseId === courseId,
  );
}

export function getCourseProgress(
  completions: readonly LessonCompletion[],
  courseId: string,
  totalLessons: number,
): { completedCount: number; totalLessons: number; percentage: number } {
  const completedCount = getCourseCompletions(completions, courseId).length;
  const safeTotalLessons = Math.max(0, Math.floor(totalLessons));

  return {
    completedCount,
    totalLessons: safeTotalLessons,
    percentage:
      safeTotalLessons > 0
        ? Math.round(
            Math.min(1, completedCount / safeTotalLessons) * 100,
          )
        : 0,
  };
}

export function calculateLearningStreak(
  activityDates: readonly string[],
  today = new Date(),
): number {
  const completedDays = new Set<string>();

  for (const date of activityDates) {
    const parsed = new Date(date);
    if (!Number.isFinite(parsed.getTime())) continue;

    completedDays.add(
      `${parsed.getFullYear()}-${parsed.getMonth()}-${parsed.getDate()}`,
    );
  }

  if (completedDays.size === 0) return 0;

  const cursor = new Date(today);
  cursor.setHours(0, 0, 0, 0);

  const todayKey = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
  if (!completedDays.has(todayKey)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (true) {
    const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
    if (!completedDays.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getRecentActivities(
  activities: readonly LearningActivity[],
  limit = 10,
): LearningActivity[] {
  return activities
    .filter((activity) => getValidTimestamp(activity.occurredAt) !== null)
    .sort(
      (a, b) =>
        getValidTimestamp(b.occurredAt)! -
        getValidTimestamp(a.occurredAt)!,
    )
    .slice(0, Math.max(0, limit));
}
