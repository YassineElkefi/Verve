import { createHash } from "node:crypto";

export interface RateLimitRecord {
  count: number;
  resetAt: Date;
}

export interface RateLimitDecision {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
  nextCount: number;
  nextResetAt: Date;
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 128);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 128);
  return "unknown";
}

export function buildRateLimitKey(scope: string, identifier: string): string {
  const normalized = `${scope.trim().toLowerCase()}:${identifier.trim().toLowerCase()}`;
  return createHash("sha256").update(normalized).digest("hex");
}

export function evaluateRateLimitWindow(
  record: RateLimitRecord | null,
  limit: number,
  windowMs: number,
  nowMs: number = Date.now(),
): RateLimitDecision {
  const safeLimit = Math.max(1, Math.floor(limit));
  const safeWindowMs = Math.max(1000, Math.floor(windowMs));

  if (!record || record.resetAt.getTime() <= nowMs) {
    return {
      allowed: true,
      remaining: Math.max(0, safeLimit - 1),
      retryAfterSeconds: 0,
      nextCount: 1,
      nextResetAt: new Date(nowMs + safeWindowMs),
    };
  }

  if (record.count >= safeLimit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((record.resetAt.getTime() - nowMs) / 1000),
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
      nextCount: record.count,
      nextResetAt: record.resetAt,
    };
  }

  const nextCount = record.count + 1;
  return {
    allowed: true,
    remaining: Math.max(0, safeLimit - nextCount),
    retryAfterSeconds: 0,
    nextCount,
    nextResetAt: record.resetAt,
  };
}
