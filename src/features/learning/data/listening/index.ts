import type { CefrLevel } from "@/features/learning/types/course";
import { europeanListeningTracks } from "./european.ts";
import { globalListeningTracks } from "./global.ts";
import type { ListeningTrackItem } from "./types.ts";

export type {
  ListeningDictationItem,
  ListeningQuestion,
  ListeningTrackItem,
} from "./types.ts";

export const allListeningTracks: ListeningTrackItem[] = [
  ...europeanListeningTracks,
  ...globalListeningTracks,
];

export function getListeningTracksForLanguage(
  languageCode: string,
  level?: CefrLevel,
): ListeningTrackItem[] {
  return allListeningTracks.filter(
    (item) =>
      item.languageCode === languageCode && (!level || item.level === level),
  );
}
