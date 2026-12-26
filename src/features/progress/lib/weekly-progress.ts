import type { LessonCompletion } from "../types/progress";

export function getWeeklyLessonCount(
  completions: readonly LessonCompletion[],
  now = new Date(),
): number {
  const startOfWeek = new Date(now);
  startOfWeek.setHours(0, 0, 0, 0);
  const daysSinceMonday = (startOfWeek.getDay() + 6) % 7;
  startOfWeek.setDate(startOfWeek.getDate() - daysSinceMonday);

  return completions.filter((completion) => {
    const completedAt = new Date(completion.completedAt);
    return (
      Number.isFinite(completedAt.getTime()) &&
      completedAt >= startOfWeek &&
      completedAt <= now
    );
  }).length;
}
