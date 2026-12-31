import {
  resetPasswordWithToken,
  validateAuthToken,
  validatePassword,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import {
  checkRateLimit,
  extractClientIp,
  rateLimitResponse,
} from "@/lib/server/rate-limit";

const RESET_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return Response.json(
      { error: "Enter a new password and a valid reset link." },
      { status: 400 },
    );
  }

  let token: string;
  let password: string;
  try {
    token = validateAuthToken(body.token);
    password = validatePassword(body.password);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid password reset details." },
      { status: 400 },
    );
  }

  try {
    const rate = await checkRateLimit({
      scope: "auth:reset:ip",
      identifier: extractClientIp(request),
      limit: 10,
      windowMs: RESET_WINDOW_MS,
    });
    if (!rate.allowed) {
      return rateLimitResponse(rate.retryAfterSeconds);
    }

    const updated = await resetPasswordWithToken(token, password);
    if (!updated) {
      return Response.json(
        { error: "This password reset link is invalid or has expired." },
        { status: 400 },
      );
    }

    return Response.json({ reset: true });
  } catch (error) {
    return serverError(error, "Password reset failed.");
  }
}
