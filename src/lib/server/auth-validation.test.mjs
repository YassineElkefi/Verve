import assert from "node:assert/strict";
import test from "node:test";

import { validateCredentials } from "./auth-validation.ts";

test("credentials normalize email while preserving password contents", () => {
  assert.deepEqual(
    validateCredentials({
      email: "  LEARNER@example.com ",
      password: "  long passphrase  ",
    }),
    {
      email: "learner@example.com",
      password: "  long passphrase  ",
      displayName: "",
    },
  );
});

test("credentials reject malformed emails and passwords outside the limit", () => {
  assert.throws(
    () =>
      validateCredentials({
        email: "not-an-email",
        password: "a-long-enough-password",
      }),
    /valid email address/,
  );
  assert.throws(
    () =>
      validateCredentials({
        email: "learner@example.com",
        password: "too-short",
      }),
    /12 and 128 characters/,
  );
});
