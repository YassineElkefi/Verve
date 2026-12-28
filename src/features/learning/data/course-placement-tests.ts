import { getCourseLanguageSlug } from "./countries.ts";
import { getPlacementBank } from "./placement-banks.ts";
import {
  evaluatePlacement,
  type PlacementAnswers,
  type PlacementQuestion,
  type PlacementResult,
} from "./placement-test.ts";

export function getCoursePlacementQuestions(
  courseId: string,
): PlacementQuestion[] | undefined {
  const languageSlug = getCourseLanguageSlug(courseId);
  return languageSlug ? getPlacementBank(languageSlug) : undefined;
}

export function evaluateCoursePlacement(
  courseId: string,
  answers: PlacementAnswers,
): PlacementResult {
  const languageSlug = getCourseLanguageSlug(courseId);
  const questions = getCoursePlacementQuestions(courseId);
  if (!languageSlug || !questions?.length) {
    throw new Error(`No placement test is registered for ${courseId}.`);
  }

  return evaluatePlacement(answers, questions, languageSlug);
}
