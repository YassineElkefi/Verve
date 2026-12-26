import { getRegisteredCourse } from "./course-registry";
import {
  evaluatePlacement,
  placementQuestions,
  type PlacementAnswers,
  type PlacementQuestion,
  type PlacementResult,
} from "./placement-test";

export function getCoursePlacementQuestions(
  courseId: string,
): PlacementQuestion[] | undefined {
  if (courseId === "german-a1") {
    return placementQuestions;
  }

  const course = getRegisteredCourse(courseId);
  if (!course) return undefined;

  return course.curriculum.units.flatMap((unit) =>
    unit.lessons.flatMap((lesson) => {
      const content = course.lessonContent[lesson.id];
      const sourceQuestion = content?.questions[1] ?? content?.questions[0];
      if (!sourceQuestion) return [];

      return [
        {
          id: `${courseId}-${lesson.id}-placement`,
          prompt: sourceQuestion.prompt,
          options: sourceQuestion.options,
          correct: sourceQuestion.correct,
          band: "A1",
          skill: "vocabulary",
        },
      ];
    }),
  );
}

export function evaluateCoursePlacement(
  courseId: string,
  answers: PlacementAnswers,
): PlacementResult {
  if (courseId === "german-a1") return evaluatePlacement(answers);

  const questions = getCoursePlacementQuestions(courseId);
  if (!questions) {
    throw new Error(`No placement test is registered for ${courseId}.`);
  }
  const correct = questions.filter(
    (question) => answers[question.id] === question.correct,
  ).length;

  return {
    level: "A1",
    correct,
    total: questions.length,
    scores: [{ level: "A1", correct, total: questions.length }],
    recommendedCourseId: courseId,
  };
}
