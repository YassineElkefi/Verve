import assert from "node:assert/strict";
import test from "node:test";

import {
  buildRateLimitKey,
  evaluateRateLimitWindow,
  extractClientIp,
} from "./rate-limit-core.ts";
import { validateAuthToken, validateEmail, validatePassword } from "./auth-validation.ts";

test("rate limit allows requests up to limit and blocks thereafter until window resets", () => {
  const start = 1_700_000_000_000;
  const windowMs = 60_000;

  const first = evaluateRateLimitWindow(null, 3, windowMs, start);
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 2);
  assert.equal(first.nextCount, 1);

  const second = evaluateRateLimitWindow(
    { count: first.nextCount, resetAt: first.nextResetAt },
    3,
    windowMs,
    start + 5_000,
  );
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 1);
  assert.equal(second.nextCount, 2);

  const third = evaluateRateLimitWindow(
    { count: second.nextCount, resetAt: second.nextResetAt },
    3,
    windowMs,
    start + 10_000,
  );
  assert.equal(third.allowed, true);
  assert.equal(third.remaining, 0);
  assert.equal(third.nextCount, 3);

  const blocked = evaluateRateLimitWindow(
    { count: third.nextCount, resetAt: third.nextResetAt },
    3,
    windowMs,
    start + 15_000,
  );
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.remaining, 0);
  assert.equal(blocked.retryAfterSeconds, 45);

  const afterReset = evaluateRateLimitWindow(
    { count: third.nextCount, resetAt: third.nextResetAt },
    3,
    windowMs,
    start + windowMs + 1,
  );
  assert.equal(afterReset.allowed, true);
  assert.equal(afterReset.nextCount, 1);
});

test("rate limit key hashes scope and identifier case-insensitively", () => {
  const a = buildRateLimitKey("auth:login", "User@Example.com");
  const b = buildRateLimitKey("AUTH:LOGIN", "  user@example.com ");
  const c = buildRateLimitKey("auth:register", "user@example.com");
  assert.equal(a, b);
  assert.notEqual(a, c);
  assert.equal(a.length, 64);
});

test("extractClientIp reads first forwarded IP or real IP", () => {
  const req1 = new Request("https://verve.app/api/auth/login", {
    headers: { "x-forwarded-for": "203.0.113.10, 10.0.0.1" },
  });
  assert.equal(extractClientIp(req1), "203.0.113.10");

  const req2 = new Request("https://verve.app/api/auth/login", {
    headers: { "x-real-ip": "198.51.100.42" },
  });
  assert.equal(extractClientIp(req2), "198.51.100.42");

  const req3 = new Request("https://verve.app/api/auth/login");
  assert.equal(extractClientIp(req3), "unknown");
});

test("auth token, email, and password validators enforce bounds", () => {
  assert.equal(validateEmail("  Alice@Verve.App "), "alice@verve.app");
  assert.equal(validatePassword("a-strong-password-123"), "a-strong-password-123");
  assert.equal(
    validateAuthToken("AbCdEfGhIjKlMnOpQrStUvWxYz0123456789-_"),
    "AbCdEfGhIjKlMnOpQrStUvWxYz0123456789-_",
  );
  assert.throws(() => validateAuthToken("short"));
  assert.throws(() => validateAuthToken("invalid token with spaces 1234567890"));
});
