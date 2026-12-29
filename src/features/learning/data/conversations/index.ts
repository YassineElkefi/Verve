import type { CefrLevel } from "@/features/learning/types/course";
import type { ConversationScenario } from "../conversations.ts";
import { cefrLevels } from "../countries.ts";
import { arabicConversationSeeds } from "./arabic.ts";
import { englishConversationSeeds } from "./english.ts";
import { frenchConversationSeeds } from "./french.ts";
import { germanConversationSeeds } from "./german.ts";
import { italianConversationSeeds } from "./italian.ts";
import { russianConversationSeeds } from "./russian.ts";
import { spanishConversationSeeds } from "./spanish.ts";

export const generatedConversationScenarios: ConversationScenario[] = [
  ...germanConversationSeeds,
  ...spanishConversationSeeds,
  ...frenchConversationSeeds,
  ...italianConversationSeeds,
  ...englishConversationSeeds,
  ...russianConversationSeeds,
  ...arabicConversationSeeds,
];

/** All CEFR levels have dedicated conversation scenarios for every language. */
export function getConversationLevels(languageCode: string): CefrLevel[] {
  const available = new Set(
    generatedConversationScenarios
      .filter((scenario) => scenario.languageCode === languageCode)
      .map((scenario) => scenario.level),
  );
  return cefrLevels.filter((level) => available.has(level));
}
