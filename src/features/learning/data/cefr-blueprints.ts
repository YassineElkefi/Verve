import type { CefrLevel } from "@/features/learning/types/course";
import { germanBlueprints } from "./blueprints/german.ts";

export type LessonBlueprint = [title: string, description: string, focus: string];

export interface UnitBlueprint {
  title: string;
  description: string;
  canDo: string;
  lessons: [
    LessonBlueprint,
    LessonBlueprint,
    LessonBlueprint,
    LessonBlueprint,
    LessonBlueprint,
  ];
}

/** Shared CEFR band outcomes aligned across all language-specific curricula. */
export const cefrBandCanDo: Record<CefrLevel, string> = {
  A1: "Greet people, introduce yourself and handle simple everyday exchanges.",
  A2: "Describe daily routines, travel logistics, shopping and recent past events.",
  B1: "Narrate experiences, justify opinions, discuss work and handle practical situations.",
  B2: "Build structured arguments, debate civic topics and communicate clearly at work.",
  C1: "Shift register smoothly, read critically and engage with institutional discourse.",
  C2: "Command idiomatic nuance, dense analytical prose and high-stakes persuasion.",
};

/**
 * Default German CEFR blueprints kept for backward compatibility.
 * Prefer `getLanguageBlueprints(languageSlug, level)` from `./blueprints/index.ts`.
 */
export const cefrBlueprints: Record<CefrLevel, UnitBlueprint[]> = germanBlueprints;
