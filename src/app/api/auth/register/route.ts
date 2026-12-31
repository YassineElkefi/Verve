import { MongoServerError } from "mongodb";
import {
  createEmailVerificationTokenForUser,
  registerUser,
  validateCredentials,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getAppBaseUrl, sendTransactionalEmail } from "@/lib/server/mailer";
import {
  checkRateLimit,
  extractClientIp,
  rateLimitResponse,
} from "@/lib/server/rate-limit";

const REGISTER_WINDOW_MS = 60 * 60 * 1000;

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return Response.json({ error: "Enter your account details." }, { status: 400 });
  }

  let credentials;
  try {
    credentials = validateCredentials(body);
    if (!credentials.displayName) {
      return Response.json({ error: "Enter a display name." }, { status: 400 });
    }
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid account details." },
      { status: 400 },
    );
  }

  try {
    const clientIp = extractClientIp(request);
    const rate = await checkRateLimit({
      scope: "auth:register:ip",
      identifier: clientIp,
      limit: 5,
      windowMs: REGISTER_WINDOW_MS,
    });
    if (!rate.allowed) {
      return rateLimitResponse(rate.retryAfterSeconds);
    }

    const user = await registerUser(
      credentials.email,
      credentials.password,
      credentials.displayName,
    );

    try {
      const token = await createEmailVerificationTokenForUser(user.id, user.email);
      const verifyUrl = `${getAppBaseUrl(request)}/verify-email?token=${encodeURIComponent(token)}`;
      await sendTransactionalEmail({
        to: user.email,
        subject: "Verify your Verve email address",
        text: `Welcome to Verve! Verify your email address by opening this link (valid for 24 hours): ${verifyUrl}`,
        html: `<p>Welcome to Verve!</p><p><a href="${verifyUrl}">Verify your email address</a> (valid for 24 hours).</p>`,
        actionUrl: verifyUrl,
      });
    } catch (mailError) {
      console.error("Verification email dispatch failed:", mailError);
    }

    return Response.json({ user }, { status: 201 });
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return Response.json(
        { error: "An account with that email already exists." },
        { status: 409 },
      );
    }
    return serverError(error, "Account registration failed.");
  }
}
