import type { CefrLevel } from "@/features/learning/types/course";
import { europeanWritingTracks } from "./european.ts";
import { globalWritingTracks } from "./global.ts";
import type { WritingTrackItem } from "./types.ts";

export { countDraftUnits, evaluateWritingDraft } from "./rubric.ts";
export type { WritingRubricResult } from "./rubric.ts";
export type { WritingGuidedItem, WritingTrackItem } from "./types.ts";

export const allWritingTracks: WritingTrackItem[] = [
  ...europeanWritingTracks,
  ...globalWritingTracks,
];

export function getWritingTracksForLanguage(
  languageCode: string,
  level?: CefrLevel,
): WritingTrackItem[] {
  return allWritingTracks.filter(
    (item) =>
      item.languageCode === languageCode && (!level || item.level === level),
  );
}
