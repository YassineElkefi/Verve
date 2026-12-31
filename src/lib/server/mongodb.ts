import "server-only";

import { MongoClient, type Db } from "mongodb";

declare global {
  var verveMongoClientPromise: Promise<MongoClient> | undefined;
  var verveMongoIndexesPromise: Promise<void> | undefined;
}

function getClientPromise(): Promise<MongoClient> {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!globalThis.verveMongoClientPromise) {
    globalThis.verveMongoClientPromise = new MongoClient(process.env.MONGODB_URI)
      .connect()
      .catch((error: unknown) => {
        globalThis.verveMongoClientPromise = undefined;
        throw error;
      });
  }

  return globalThis.verveMongoClientPromise;
}

async function ensureIndexes(database: Db): Promise<void> {
  if (!globalThis.verveMongoIndexesPromise) {
    globalThis.verveMongoIndexesPromise = Promise.all([
      database.collection("users").createIndex({ email: 1 }, { unique: true }),
      database
        .collection("sessions")
        .createIndex({ tokenHash: 1 }, { unique: true }),
      database.collection("sessions").createIndex(
        { expiresAt: 1 },
        { expireAfterSeconds: 0 },
      ),
      database.collection("lesson_completions").createIndex(
        { userId: 1, courseId: 1, lessonId: 1 },
        { unique: true },
      ),
      database.collection("learning_activities").createIndex(
        { userId: 1, eventId: 1 },
        { unique: true },
      ),
      database.collection("learning_activities").createIndex({
        userId: 1,
        occurredAt: 1,
      }),
      database.collection("vocabulary_reviews").createIndex(
        { userId: 1, vocabularyId: 1 },
        { unique: true },
      ),
      database.collection("user_achievements").createIndex(
        { userId: 1, achievementId: 1 },
        { unique: true },
      ),
      database.collection("placement_results").createIndex(
        { userId: 1, languageSlug: 1 },
        { unique: true },
      ),
      database.collection("auth_tokens").createIndex(
        { tokenHash: 1 },
        { unique: true },
      ),
      database.collection("auth_tokens").createIndex(
        { expiresAt: 1 },
        { expireAfterSeconds: 0 },
      ),
      database.collection("auth_rate_limits").createIndex(
        { key: 1 },
        { unique: true },
      ),
      database.collection("auth_rate_limits").createIndex(
        { resetAt: 1 },
        { expireAfterSeconds: 0 },
      ),
    ])
      .then(() => undefined)
      .catch((error: unknown) => {
        globalThis.verveMongoIndexesPromise = undefined;
        throw error;
      });
  }

  await globalThis.verveMongoIndexesPromise;
}

export async function getDatabase(): Promise<Db> {
  const client = await getClientPromise();
  const database = client.db(process.env.MONGODB_DB || "verve");
  await ensureIndexes(database);
  return database;
}
