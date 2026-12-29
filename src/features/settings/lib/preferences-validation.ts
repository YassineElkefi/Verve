import {
  cefrLevels,
  countryBySlug,
  getCourseId,
  getCourseLevel,
  getCourseLanguageSlug,
} from "../../learning/data/countries.ts";
import type { CefrLevel } from "@/features/learning/types/course";
import { DEFAULT_LOCALE, isAppLocale } from "../../../lib/i18n/locales.ts";
import { DEFAULT_AVATAR_ID, isAvatarId } from "./avatars.ts";
import type {
  LearningFocus,
  PlacedLevels,
  UserPreferences,
} from "../types/preferences";

export const DEFAULT_ACTIVE_COURSE_ID = "german-a1";

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: "Learner",
  avatarId: DEFAULT_AVATAR_ID,
  weeklyLessonGoal: 5,
  learningFocus: "balanced",
  activeCourseId: DEFAULT_ACTIVE_COURSE_ID,
  placedLevels: {},
  locale: DEFAULT_LOCALE,
  soundEnabled: true,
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

  const placedLevels: PlacedLevels = {};
  if (candidate.placedLevels && typeof candidate.placedLevels === "object") {
    for (const [slug, level] of Object.entries(candidate.placedLevels)) {
      if (
        countryBySlug[slug] &&
        typeof level === "string" &&
        cefrLevels.includes(level as CefrLevel)
      ) {
        placedLevels[slug] = level as CefrLevel;
      }
    }
  }

  // A saved active course can never sit below that language's placement floor.
  const activeSlug = getCourseLanguageSlug(activeCourseId);
  const activeLevel = getCourseLevel(activeCourseId);
  const placedFloor = activeSlug ? placedLevels[activeSlug] : undefined;
  const resolvedActiveCourseId =
    activeSlug &&
    activeLevel &&
    placedFloor &&
    cefrLevels.indexOf(activeLevel) < cefrLevels.indexOf(placedFloor)
      ? getCourseId(activeSlug, placedFloor)
      : activeCourseId;

  return {
    displayName,
    avatarId: isAvatarId(candidate.avatarId)
      ? candidate.avatarId
      : DEFAULT_PREFERENCES.avatarId,
    weeklyLessonGoal,
    learningFocus,
    activeCourseId: resolvedActiveCourseId,
    placedLevels,
    locale: isAppLocale(candidate.locale)
      ? candidate.locale
      : DEFAULT_PREFERENCES.locale,
    soundEnabled:
      typeof candidate.soundEnabled === "boolean"
        ? candidate.soundEnabled
        : DEFAULT_PREFERENCES.soundEnabled,
  };
}
