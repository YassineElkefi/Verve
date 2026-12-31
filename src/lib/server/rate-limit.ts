import "server-only";

import type { Document } from "mongodb";

import { getDatabase } from "./mongodb";
import {
  buildRateLimitKey,
  evaluateRateLimitWindow,
  extractClientIp,
} from "./rate-limit-core";

export { extractClientIp };

interface RateLimitDocument extends Document {
  key: string;
  count: number;
  resetAt: Date;
}

export interface RateLimitCheckOptions {
  scope: string;
  identifier: string;
  limit: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export async function checkRateLimit(
  options: RateLimitCheckOptions,
): Promise<RateLimitResult> {
  const database = await getDatabase();
  const collection = database.collection<RateLimitDocument>("auth_rate_limits");
  const key = buildRateLimitKey(options.scope, options.identifier);
  const nowMs = Date.now();

  const existing = await collection.findOne({ key });
  const decision = evaluateRateLimitWindow(
    existing ? { count: existing.count, resetAt: existing.resetAt } : null,
    options.limit,
    options.windowMs,
    nowMs,
  );

  if (!decision.allowed) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: decision.retryAfterSeconds,
    };
  }

  await collection.updateOne(
    { key },
    {
      $set: {
        key,
        count: decision.nextCount,
        resetAt: decision.nextResetAt,
      },
    },
    { upsert: true },
  );

  return {
    allowed: true,
    remaining: decision.remaining,
    retryAfterSeconds: 0,
  };
}

export function rateLimitResponse(retryAfterSeconds: number): Response {
  return Response.json(
    {
      error: "Too many attempts. Please wait a moment and try again.",
      retryAfterSeconds,
    },
    {
      status: 429,
      headers: {
        "Retry-After": String(retryAfterSeconds),
      },
    },
  );
}
