export type LearningFocus = "balanced" | "lessons" | "vocabulary";

export interface UserPreferences {
  displayName: string;
  weeklyLessonGoal: number;
  learningFocus: LearningFocus;
  activeCourseId: string;
}
