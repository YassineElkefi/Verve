import {
  validateAuthToken,
  verifyEmailWithToken,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import {
  checkRateLimit,
  extractClientIp,
  rateLimitResponse,
} from "@/lib/server/rate-limit";

const VERIFY_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return Response.json({ error: "Verification token is required." }, { status: 400 });
  }

  let token: string;
  try {
    token = validateAuthToken(body.token);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid verification link." },
      { status: 400 },
    );
  }

  try {
    const rate = await checkRateLimit({
      scope: "auth:verify-email:ip",
      identifier: extractClientIp(request),
      limit: 15,
      windowMs: VERIFY_WINDOW_MS,
    });
    if (!rate.allowed) {
      return rateLimitResponse(rate.retryAfterSeconds);
    }

    const result = await verifyEmailWithToken(token);
    if (!result.verified) {
      return Response.json(
        { error: "This verification link is invalid or has expired." },
        { status: 400 },
      );
    }

    return Response.json({ verified: true, email: result.email });
  } catch (error) {
    return serverError(error, "Email verification failed.");
  }
}
