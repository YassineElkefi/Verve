import { ObjectId } from "mongodb";
import {
  calculateLearningStreak,
  calculateTotalXp,
} from "@/features/progress/lib/progress-metrics";
import type {
  LearningActivity,
  LessonCompletion,
} from "@/features/progress/types/progress";
import {
  getAchievementMetrics,
  getEligibleAchievementIds,
  type UnlockedAchievement,
} from "@/features/gamification/lib/achievements";
import { germanA1Vocabulary } from "@/features/vocabulary/data/german-a1-vocabulary";
import {
  getUnlockedVocabulary,
  getVocabularyMasteryStats,
} from "@/features/vocabulary/lib/review-metrics";
import type { VocabularyReview } from "@/features/vocabulary/types/review";
import { getAuthenticatedUser } from "@/lib/server/auth";
import { serverError } from "@/lib/server/api";
import { getDatabase } from "@/lib/server/mongodb";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to access your achievements." }, { status: 401 });
    }
    const database = await getDatabase();
    const unlocked = await database
      .collection<UnlockedAchievement & { userId: ObjectId }>("user_achievements")
      .find(
        { userId: new ObjectId(user.id) },
        { projection: { _id: 0, userId: 0, achievementId: 0 } },
      )
      .toArray();
    return Response.json({ unlocked });
  } catch (error) {
    return serverError(error, "Achievements could not be loaded.");
  }
}

export async function POST() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to save your achievements." }, { status: 401 });
    }
    const database = await getDatabase();
    const userId = new ObjectId(user.id);
    const [completions, activities, reviewDocuments] = await Promise.all([
      database
        .collection<LessonCompletion & { userId: ObjectId }>("lesson_completions")
        .find({ userId }, { projection: { _id: 0, userId: 0 } })
        .toArray(),
      database
        .collection<LearningActivity & { userId: ObjectId }>("learning_activities")
        .find({ userId }, { projection: { _id: 0, userId: 0, eventId: 0 } })
        .toArray(),
      database
        .collection<VocabularyReview & { userId: ObjectId }>("vocabulary_reviews")
        .find({ userId }, { projection: { _id: 0, userId: 0 } })
        .toArray(),
    ]);
    const completedLessonIds = new Set(
      completions.map(({ courseId, lessonId }) => `${courseId}:${lessonId}`),
    );
    const unlockedVocabulary = getUnlockedVocabulary(
      germanA1Vocabulary,
      completedLessonIds,
    );
    const reviews = Object.fromEntries(
      reviewDocuments.map((review) => [review.vocabularyId, review]),
    );
    const metrics = getAchievementMetrics(
      {
        completedLessons: completions,
        activities,
        totalXp: calculateTotalXp(completions),
        lastActivityAt: activities.at(-1)?.occurredAt ?? null,
      },
      unlockedVocabulary.length,
      getVocabularyMasteryStats(unlockedVocabulary, reviews).mastered,
      calculateLearningStreak(
        activities.map(({ occurredAt }) => occurredAt),
      ),
    );
    const eligibleIds = getEligibleAchievementIds(metrics);

    const collection = database.collection<
      UnlockedAchievement & { userId: ObjectId; achievementId: string }
    >("user_achievements");
    const existing = await collection
      .find({ userId }, { projection: { _id: 0, userId: 0, achievementId: 0 } })
      .toArray();
    const existingIds = new Set(existing.map(({ id }) => id));
    const newlyUnlocked = eligibleIds
      .filter((id) => !existingIds.has(id))
      .map((id) => ({ id, unlockedAt: new Date().toISOString() }));
    if (newlyUnlocked.length) {
      await collection.bulkWrite(
        newlyUnlocked.map(({ id, unlockedAt }) => ({
          updateOne: {
            filter: { userId, achievementId: id },
            update: {
              $setOnInsert: {
                id,
                achievementId: id,
                unlockedAt,
                userId,
              },
            },
            upsert: true,
          },
        })),
      );
    }
    const unlocked = await collection
      .find(
        { userId },
        { projection: { _id: 0, userId: 0, achievementId: 0 } },
      )
      .toArray();
    return Response.json({ unlocked, newlyUnlocked });
  } catch (error) {
    return serverError(error, "Achievements could not be saved.");
  }
}
