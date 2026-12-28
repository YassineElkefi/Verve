import type { CefrLevel } from "@/features/learning/types/course";

export type LearningFocus = "balanced" | "lessons" | "vocabulary";

export type PlacedLevels = Partial<Record<string, CefrLevel>>;

export interface UserPreferences {
  displayName: string;
  weeklyLessonGoal: number;
  learningFocus: LearningFocus;
  activeCourseId: string;
  placedLevels: PlacedLevels;
}
