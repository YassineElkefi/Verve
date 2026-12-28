import type { CefrLevel } from "@/features/learning/types/course";
import type { ConversationScenario, ConversationTurn } from "../conversations.ts";

/** [prompt, hint, acceptedAnswers, examples?, note?] */
export type ConversationTurnSeed = [
  string,
  string,
  string[],
  string[]?,
  string?,
];

/** [id, title, description, category, durationMinutes, turns] */
export type ConversationScenarioSeed = [
  string,
  string,
  string,
  string,
  number,
  ConversationTurnSeed[],
];

export type LevelConversationSeeds = Record<
  CefrLevel,
  ConversationScenarioSeed[]
>;

export function buildConversationScenarios(
  language: string,
  languageCode: string,
  flag: string,
  levels: LevelConversationSeeds,
): ConversationScenario[] {
  return (Object.entries(levels) as [CefrLevel, ConversationScenarioSeed[]][])
    .flatMap(([level, seeds]) =>
      seeds.map(
        ([id, title, description, category, duration, turns]):
          ConversationScenario => ({
            id,
            title,
            description,
            level,
            language,
            languageCode,
            flag,
            category,
            duration,
            turns: turns.map(
              ([prompt, hint, acceptedAnswers, examples, note]):
                ConversationTurn => ({
                  prompt,
                  hint,
                  acceptedAnswers,
                  examples: examples ?? acceptedAnswers.slice(0, 2),
                  note,
                }),
            ),
          }),
      ),
    );
}
