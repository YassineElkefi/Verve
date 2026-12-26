import { ObjectId } from "mongodb";
import {
  evaluatePlacement,
  placementQuestions,
  type PlacementAnswers,
  type PlacementResult,
} from "@/features/learning/data/placement-test";
import { getAuthenticatedUser } from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getDatabase } from "@/lib/server/mongodb";

interface SavedPlacement {
  userId: ObjectId;
  language: "German";
  result: PlacementResult;
  completedAt: string;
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
    if (body?.language !== "German" || !isRecord(body.answers)) {
      return Response.json(
        { error: "Placement test answers are invalid." },
        { status: 400 },
      );
    }

    const answers: PlacementAnswers = {};
    for (const [questionId, answer] of Object.entries(body.answers)) {
      if (
        !placementQuestions.some((question) => question.id === questionId) ||
        typeof answer !== "number" ||
        !Number.isInteger(answer)
      ) {
        return Response.json(
          { error: "Placement test answers are invalid." },
          { status: 400 },
        );
      }
      const question = placementQuestions.find(
        (candidate) => candidate.id === questionId,
      );
      if (!question || answer < 0 || answer >= question.options.length) {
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

    const result = evaluatePlacement(answers);
    const savedPlacement: SavedPlacement = {
      userId: new ObjectId(user.id),
      language: "German",
      result,
      completedAt: new Date().toISOString(),
    };
    const database = await getDatabase();
    await database.collection<SavedPlacement>("placement_results").updateOne(
      { userId: savedPlacement.userId, language: savedPlacement.language },
      { $set: savedPlacement },
      { upsert: true },
    );

    return Response.json({ result, completedAt: savedPlacement.completedAt });
  } catch (error) {
    return serverError(error, "Placement result could not be saved.");
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

