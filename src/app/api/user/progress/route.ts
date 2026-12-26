import { ObjectId } from "mongodb";
import { calculateTotalXp } from "@/features/progress/lib/progress-metrics";
import type {
  CompleteLessonInput,
  LearningActivity,
  LearningProgress,
  LessonCompletion,
} from "@/features/progress/types/progress";
import { germanA1Course } from "@/features/learning/data/german-a1";
import { germanA1Lessons } from "@/features/learning/data/lessons";
import { getAuthenticatedUser } from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getDatabase } from "@/lib/server/mongodb";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to access your progress." }, { status: 401 });
    }

    const database = await getDatabase();
    const userId = new ObjectId(user.id);
    const [completedLessons, activities] = await Promise.all([
      database
        .collection<LessonCompletion & { userId: ObjectId }>("lesson_completions")
        .find({ userId }, { projection: { _id: 0, userId: 0 } })
        .toArray(),
      database
        .collection<LearningActivity & { userId: ObjectId; eventId: string }>(
          "learning_activities",
        )
        .find({ userId }, { projection: { _id: 0, userId: 0, eventId: 0 } })
        .sort({ occurredAt: 1 })
        .toArray(),
    ]);
    const progress: LearningProgress = {
      completedLessons,
      activities,
      totalXp: calculateTotalXp(completedLessons),
      lastActivityAt: activities.at(-1)?.occurredAt ?? null,
    };

    return Response.json({ progress });
  } catch (error) {
    return serverError(error, "Progress could not be loaded.");
  }
}

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to save your progress." }, { status: 401 });
    }
    const body = await readJsonObject(request);
    const input = body?.input;
    if (
      !input ||
      typeof input !== "object" ||
      Array.isArray(input) ||
      typeof (input as Record<string, unknown>).courseId !== "string" ||
      typeof (input as Record<string, unknown>).lessonId !== "string" ||
      !((input as Record<string, unknown>).courseId as string).trim() ||
      !((input as Record<string, unknown>).lessonId as string).trim() ||
      !Number.isInteger((input as Record<string, unknown>).totalQuestions) ||
      ((input as Record<string, unknown>).totalQuestions as number) < 0 ||
      ((input as Record<string, unknown>).totalQuestions as number) > 100 ||
      !Number.isInteger((input as Record<string, unknown>).score) ||
      ((input as Record<string, unknown>).score as number) < 0 ||
      ((input as Record<string, unknown>).score as number) >
        ((input as Record<string, unknown>).totalQuestions as number)
    ) {
      return Response.json({ error: "Lesson completion details are invalid." }, { status: 400 });
    }

    const details = input as CompleteLessonInput;
    const lessons = germanA1Course.units.flatMap((unit) => unit.lessons);
    const lessonIndex = lessons.findIndex(({ id }) => id === details.lessonId);
    const lessonContent = germanA1Lessons[details.lessonId];
    if (
      details.courseId !== germanA1Course.id ||
      lessonIndex < 0 ||
      !lessonContent ||
      details.totalQuestions !== lessonContent.questions.length
    ) {
      return Response.json({ error: "Lesson completion is not recognized." }, { status: 400 });
    }
    const eventId =
      typeof body?.eventId === "string" && body.eventId.length <= 100
        ? body.eventId
        : "";
    if (!eventId) {
      return Response.json({ error: "A completion event ID is required." }, { status: 400 });
    }

    const database = await getDatabase();
    const userId = new ObjectId(user.id);
    if (lessonIndex > 0) {
      const completedLessons = await database
        .collection<{ lessonId: string } & { userId: ObjectId }>(
          "lesson_completions",
        )
        .find(
          { userId, courseId: germanA1Course.id },
          { projection: { _id: 0, lessonId: 1 } },
        )
        .toArray();
      const completedIds = new Set(
        completedLessons.map(({ lessonId }) => lessonId),
      );
      if (
        lessons
          .slice(0, lessonIndex)
          .some(({ id }) => !completedIds.has(id))
      ) {
        return Response.json(
          { error: "Complete the previous lessons to unlock this lesson." },
          { status: 403 },
        );
      }
    }
    const activityCollection = database.collection<
      LearningActivity & { userId: ObjectId; eventId: string }
    >("learning_activities");
    const occurredAt = new Date().toISOString();
    const activity: LearningActivity = {
      id: eventId,
      type: "lesson_completed",
      courseId: details.courseId,
      lessonId: details.lessonId,
      score: details.score,
      totalQuestions: details.totalQuestions,
      xpEarned: details.score * 10,
      occurredAt,
    };
    await activityCollection.updateOne(
      { userId, eventId },
      { $setOnInsert: { ...activity, userId, eventId } },
      { upsert: true },
    );
    const existingActivity = await activityCollection.findOne(
      { userId, eventId },
      { projection: { _id: 0, userId: 0, eventId: 0 } },
    );
    if (!existingActivity || existingActivity.type !== "lesson_completed") {
      return Response.json({ error: "The completion event is invalid." }, { status: 409 });
    }
    if (
      existingActivity.courseId !== details.courseId ||
      existingActivity.lessonId !== details.lessonId
    ) {
      return Response.json({ error: "The completion event does not match." }, { status: 409 });
    }

    await database.collection("lesson_completions").updateOne(
      {
        userId,
        courseId: existingActivity.courseId,
        lessonId: existingActivity.lessonId,
      },
      {
        $set: {
          courseId: existingActivity.courseId,
          lessonId: existingActivity.lessonId,
          score: existingActivity.score,
          totalQuestions: existingActivity.totalQuestions,
          xpEarned: existingActivity.xpEarned,
          completedAt: existingActivity.occurredAt,
          userId,
        },
      },
      { upsert: true },
    );

    const [completedLessons, activities] = await Promise.all([
      database
        .collection<LessonCompletion & { userId: ObjectId }>("lesson_completions")
        .find({ userId }, { projection: { _id: 0, userId: 0 } })
        .toArray(),
      activityCollection
        .find({ userId }, { projection: { _id: 0, userId: 0, eventId: 0 } })
        .sort({ occurredAt: 1 })
        .toArray(),
    ]);
    const progress: LearningProgress = {
      completedLessons,
      activities,
      totalXp: calculateTotalXp(completedLessons),
      lastActivityAt: activities.at(-1)?.occurredAt ?? null,
    };

    return Response.json({ progress });
  } catch (error) {
    return serverError(error, "Lesson progress could not be saved.");
  }
}
