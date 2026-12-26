import { ObjectId } from "mongodb";
import type { VocabularyReview } from "@/features/vocabulary/types/review";
import { calculateNextReview } from "@/features/vocabulary/lib/review-scheduling";
import { getUnlockedVocabulary } from "@/features/vocabulary/lib/review-metrics";
import {
  getAllRegisteredVocabulary,
  getRegisteredCourse,
  getRegisteredVocabulary,
} from "@/features/learning/data/course-registry";
import { getAuthenticatedUser } from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getDatabase } from "@/lib/server/mongodb";
import type { LearningActivity } from "@/features/progress/types/progress";

const ratings = new Set(["again", "hard", "good", "easy"]);
const registeredVocabulary = getAllRegisteredVocabulary();

function getReviewDayRange(url: URL): { start: string; end: string } | null {
  const start = url.searchParams.get("start");
  const end = url.searchParams.get("end");
  const startMs = start ? new Date(start).getTime() : Number.NaN;
  const endMs = end ? new Date(end).getTime() : Number.NaN;
  return Number.isFinite(startMs) &&
    Number.isFinite(endMs) &&
    endMs > startMs &&
    endMs - startMs <= 26 * 60 * 60 * 1000
    ? { start: new Date(startMs).toISOString(), end: new Date(endMs).toISOString() }
    : null;
}

export async function GET(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to access your vocabulary." }, { status: 401 });
    }
    const day = getReviewDayRange(new URL(request.url));
    if (!day) {
      return Response.json({ error: "Review date range is invalid." }, { status: 400 });
    }
    const courseId = new URL(request.url).searchParams.get("courseId") ?? "german-a1";
    const course = getRegisteredCourse(courseId);
    if (!course) {
      return Response.json({ error: "The selected vocabulary course is invalid." }, { status: 400 });
    }
    const courseVocabularyIds = getRegisteredVocabulary(courseId).map(
      ({ id }) => id,
    );

    const database = await getDatabase();
    const userId = new ObjectId(user.id);
    const [reviewDocuments, reviewedToday] = await Promise.all([
      database
        .collection<VocabularyReview & { userId: ObjectId }>("vocabulary_reviews")
        .find({ userId }, { projection: { _id: 0, userId: 0 } })
        .toArray(),
      database.collection("learning_activities").countDocuments({
        userId,
        type: "vocabulary_reviewed",
        vocabularyId: { $in: courseVocabularyIds },
        occurredAt: { $gte: day.start, $lt: day.end },
      }),
    ]);
    const reviews = Object.fromEntries(
      reviewDocuments.map((review) => [review.vocabularyId, review]),
    );
    return Response.json({ reviews, reviewedToday });
  } catch (error) {
    return serverError(error, "Vocabulary reviews could not be loaded.");
  }
}

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to save vocabulary reviews." }, { status: 401 });
    }
    const body = await readJsonObject(request);
    const vocabularyId =
      typeof body?.vocabularyId === "string" ? body.vocabularyId : "";
    const rating = body?.rating;
    const eventId = typeof body?.eventId === "string" ? body.eventId : "";
    const day = getReviewDayRange(new URL(request.url));
    if (
      !registeredVocabulary.some(({ id }) => id === vocabularyId) ||
      !ratings.has(String(rating)) ||
      eventId.length < 1 ||
      eventId.length > 100 ||
      !day
    ) {
      return Response.json({ error: "Vocabulary review details are invalid." }, { status: 400 });
    }
    const vocabulary = registeredVocabulary.find(
      ({ id }) => id === vocabularyId,
    );
    if (!vocabulary) {
      return Response.json({ error: "The vocabulary item is not registered." }, { status: 400 });
    }
    const courseVocabularyIds = getRegisteredVocabulary(vocabulary.courseId).map(
      ({ id }) => id,
    );

    const database = await getDatabase();
    const userId = new ObjectId(user.id);
    const completions = await database
      .collection<{ courseId: string; lessonId: string } & { userId: ObjectId }>(
        "lesson_completions",
      )
      .find({ userId }, { projection: { _id: 0, courseId: 1, lessonId: 1 } })
      .toArray();
    const completedLessonIds = new Set(
      completions.map(({ courseId, lessonId }) => `${courseId}:${lessonId}`),
    );
    if (
      !getUnlockedVocabulary([vocabulary], completedLessonIds).length
    ) {
      return Response.json({ error: "Complete the lesson to unlock this word." }, { status: 403 });
    }
    const activities = database.collection<
      LearningActivity & { userId: ObjectId; eventId: string }
    >("learning_activities");
    const existingActivity = await activities.findOne({ userId, eventId });
    const reviews = database.collection<VocabularyReview & { userId: ObjectId }>(
      "vocabulary_reviews",
    );

    let review: VocabularyReview;
    let activity: LearningActivity;
    if (existingActivity) {
      const savedReview = await reviews.findOne(
        { userId, vocabularyId },
        { projection: { _id: 0, userId: 0 } },
      );
      if (!savedReview || existingActivity.type !== "vocabulary_reviewed") {
        return Response.json({ error: "The review event is invalid." }, { status: 409 });
      }
      if (existingActivity.vocabularyId !== vocabularyId) {
        return Response.json({ error: "The review event does not match." }, { status: 409 });
      }
      review = savedReview;
      activity = {
        id: existingActivity.id,
        type: "vocabulary_reviewed",
        vocabularyId: existingActivity.vocabularyId,
        occurredAt: existingActivity.occurredAt,
      };
    } else {
      const previous = await reviews.findOne({ userId, vocabularyId });
      const occurredAt = new Date().toISOString();
      review = calculateNextReview(
        previous ?? undefined,
        rating as "again" | "hard" | "good" | "easy",
        vocabularyId,
        Date.parse(occurredAt),
      );
      activity = {
        id: eventId,
        type: "vocabulary_reviewed",
        vocabularyId,
        occurredAt,
      };
      await reviews.updateOne(
        { userId, vocabularyId },
        { $set: { ...review, userId } },
        { upsert: true },
      );
      await activities.updateOne(
        { userId, eventId },
        { $setOnInsert: { ...activity, userId, eventId } },
        { upsert: true },
      );
    }

    const reviewedToday = await activities.countDocuments({
      userId,
      type: "vocabulary_reviewed",
      vocabularyId: { $in: courseVocabularyIds },
      occurredAt: { $gte: day.start, $lt: day.end },
    });
    return Response.json({ review, activity, reviewedToday });
  } catch (error) {
    return serverError(error, "Vocabulary review could not be saved.");
  }
}
