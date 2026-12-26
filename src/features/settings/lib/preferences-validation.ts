import type {
  LearningFocus,
  UserPreferences,
} from "../types/preferences";

export const DEFAULT_ACTIVE_COURSE_ID = "german-a1";

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: "Learner",
  weeklyLessonGoal: 5,
  learningFocus: "balanced",
  activeCourseId: DEFAULT_ACTIVE_COURSE_ID,
};

export function normalizePreferences(value: unknown): UserPreferences {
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
  const candidateCourseId =
    typeof candidate.activeCourseId === "string"
      ? candidate.activeCourseId.trim()
      : "";
  const activeCourseId =
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(candidateCourseId)
      ? candidateCourseId
      : DEFAULT_PREFERENCES.activeCourseId;

  return { displayName, weeklyLessonGoal, learningFocus, activeCourseId };
}
