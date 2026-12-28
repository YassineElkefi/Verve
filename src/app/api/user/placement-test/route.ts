import { ObjectId } from "mongodb";
import {
  evaluateCoursePlacement,
  getCoursePlacementQuestions,
} from "@/features/learning/data/course-placement-tests";
import {
  countryBySlug,
  getCourseLanguageSlug,
} from "@/features/learning/data/countries";
import { getRegisteredCourse } from "@/features/learning/data/course-registry";
import { normalizePreferences } from "@/features/settings/lib/preferences-validation";
import type {
  PlacementAnswers,
  PlacementResult,
} from "@/features/learning/data/placement-test";
import { getAuthenticatedUser } from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getDatabase } from "@/lib/server/mongodb";

interface SavedPlacement {
  userId: ObjectId;
  courseId: string;
  language: string;
  languageSlug: string;
  level: PlacementResult["level"];
  result: PlacementResult;
  completedAt: string;
}

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json(
        { error: "Sign in to view your placement results." },
        { status: 401 },
      );
    }

    const database = await getDatabase();
    const placements = await database
      .collection<SavedPlacement>("placement_results")
      .find({ userId: new ObjectId(user.id) })
      .toArray();

    return Response.json({
      placements: Object.fromEntries(
        placements.map((placement) => [placement.languageSlug, placement]),
      ),
    });
  } catch (error) {
    return serverError(error, "Placement results could not be loaded.");
  }
}

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json(
        { error: "Sign in to save your placement result." },
        { status: 401 },
      );
    }

    const body = await readJsonObject(request);
    const languageSlug =
      typeof body?.language === "string"
        ? body.language.trim()
        : typeof body?.courseId === "string"
          ? getCourseLanguageSlug(body.courseId)
          : undefined;

    if (!languageSlug || !countryBySlug[languageSlug] || !isRecord(body?.answers)) {
      return Response.json(
        { error: "Placement test answers are invalid." },
        { status: 400 },
      );
    }

    const entryCourseId = `${languageSlug}-a1`;
    const placementQuestions = getCoursePlacementQuestions(entryCourseId);
    if (!getRegisteredCourse(entryCourseId) || !placementQuestions?.length) {
      return Response.json(
        { error: "The selected country has no placement test." },
        { status: 400 },
      );
    }

    const questionById = new Map(
      placementQuestions.map((question) => [question.id, question]),
    );
    const answers: PlacementAnswers = {};
    for (const [questionId, answer] of Object.entries(body.answers)) {
      const question = questionById.get(questionId);
      if (
        !question ||
        typeof answer !== "number" ||
        !Number.isInteger(answer) ||
        answer < 0 ||
        answer >= question.options.length
      ) {
        return Response.json(
          { error: "Placement test answers are invalid." },
          { status: 400 },
        );
      }
      answers[questionId] = answer;
    }

    if (Object.keys(answers).length !== placementQuestions.length) {
      return Response.json(
        { error: "Complete every placement question before submitting." },
        { status: 400 },
      );
    }

    const result = evaluateCoursePlacement(entryCourseId, answers);
    const savedPlacement: SavedPlacement = {
      userId: new ObjectId(user.id),
      courseId: result.recommendedCourseId,
      language: countryBySlug[languageSlug].language,
      languageSlug,
      level: result.level,
      result,
      completedAt: new Date().toISOString(),
    };

    const database = await getDatabase();
    await database.collection<SavedPlacement>("placement_results").updateOne(
      { userId: savedPlacement.userId, languageSlug: savedPlacement.languageSlug },
      { $set: savedPlacement },
      { upsert: true },
    );

    const preferences = normalizePreferences({
      ...user.preferences,
      placedLevels: {
        ...user.preferences.placedLevels,
        [languageSlug]: result.level,
      },
      activeCourseId: result.recommendedCourseId,
    });

    await database.collection("users").updateOne(
      { _id: new ObjectId(user.id) },
      { $set: { preferences } },
    );

    return Response.json({
      result,
      preferences,
      completedAt: savedPlacement.completedAt,
    });
  } catch (error) {
    return serverError(error, "Placement result could not be saved.");
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}
