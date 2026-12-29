import type { AuthenticMaterial } from "@/features/learning/types/lesson-content";
import type { GrammarQuestionSeed } from "../../language-course-builder.ts";

export type UpperCefrLevel = "B2" | "C1" | "C2";

export interface UpperUnitSupplement {
  authenticMaterials: AuthenticMaterial[];
  bespokeQuestions: GrammarQuestionSeed[];
}

export type LanguageUpperSupplements = Record<
  UpperCefrLevel,
  [
    UpperUnitSupplement,
    UpperUnitSupplement,
    UpperUnitSupplement,
    UpperUnitSupplement,
  ]
>;
