import { normalizeExerciseAnswer } from "../../lib/exercise-grading.ts";
import type { WritingTrackItem } from "./types.ts";

export interface WritingRubricResult {
  wordCount: number;
  meetsLength: boolean;
  matchedPhrases: string[];
  missingPhrases: string[];
  readinessPercent: number;
}

export function countDraftUnits(text: string, languageCode: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;

  // Japanese does not separate words with spaces; estimate ~2.5 kana/kanji per word.
  if (languageCode.toLowerCase().startsWith("ja")) {
    const chars = trimmed.replace(/\s+/g, "").length;
    return Math.max(1, Math.round(chars / 2.5));
  }

  return trimmed.split(/\s+/).filter(Boolean).length;
}

export function evaluateWritingDraft(
  draft: string,
  task: Pick<WritingTrackItem, "languageCode" | "minWords" | "requiredPhrases">,
): WritingRubricResult {
  const wordCount = countDraftUnits(draft, task.languageCode);
  const meetsLength = wordCount >= task.minWords;

  const normalizedDraft = normalizeExerciseAnswer(draft, task.languageCode, {
    stripDiacritics: true,
  });

  const matchedPhrases: string[] = [];
  const missingPhrases: string[] = [];

  for (const phrase of task.requiredPhrases) {
    const normalizedPhrase = normalizeExerciseAnswer(phrase, task.languageCode, {
      stripDiacritics: true,
    });
    if (normalizedPhrase && normalizedDraft.includes(normalizedPhrase)) {
      matchedPhrases.push(phrase);
    } else {
      missingPhrases.push(phrase);
    }
  }

  const lengthScore = Math.min(1, wordCount / Math.max(1, task.minWords));
  const phraseScore =
    task.requiredPhrases.length === 0
      ? 1
      : matchedPhrases.length / task.requiredPhrases.length;
  const readinessPercent = Math.round((lengthScore * 0.5 + phraseScore * 0.5) * 100);

  return {
    wordCount,
    meetsLength,
    matchedPhrases,
    missingPhrases,
    readinessPercent,
  };
}
