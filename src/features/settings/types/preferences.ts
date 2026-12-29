import type { CefrLevel } from "@/features/learning/types/course";
import type { AppLocale } from "@/lib/i18n/locales";
import type { AvatarId } from "../lib/avatars";

export type LearningFocus = "balanced" | "lessons" | "vocabulary";

export type PlacedLevels = Partial<Record<string, CefrLevel>>;

export interface UserPreferences {
  displayName: string;
  avatarId: AvatarId;
  weeklyLessonGoal: number;
  learningFocus: LearningFocus;
  activeCourseId: string;
  placedLevels: PlacedLevels;
  locale: AppLocale;
  soundEnabled: boolean;
}
