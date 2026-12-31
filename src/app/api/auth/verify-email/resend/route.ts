import {
  createEmailVerificationTokenForUser,
  getAuthenticatedUser,
} from "@/lib/server/auth";
import { serverError } from "@/lib/server/api";
import { getAppBaseUrl, sendTransactionalEmail } from "@/lib/server/mailer";
import {
  checkRateLimit,
  extractClientIp,
  rateLimitResponse,
} from "@/lib/server/rate-limit";

const RESEND_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to verify your email." }, { status: 401 });
    }
    if (user.emailVerified) {
      return Response.json({ alreadyVerified: true });
    }

    const rate = await checkRateLimit({
      scope: "auth:verify-resend",
      identifier: `${user.id}:${extractClientIp(request)}`,
      limit: 3,
      windowMs: RESEND_WINDOW_MS,
    });
    if (!rate.allowed) {
      return rateLimitResponse(rate.retryAfterSeconds);
    }

    const token = await createEmailVerificationTokenForUser(user.id, user.email);
    const verifyUrl = `${getAppBaseUrl(request)}/verify-email?token=${encodeURIComponent(token)}`;
    const dispatch = await sendTransactionalEmail({
      to: user.email,
      subject: "Verify your Verve email address",
      text: `Verify your Verve email address by opening this link (valid for 24 hours): ${verifyUrl}`,
      html: `<p>Verify your Verve email address:</p><p><a href="${verifyUrl}">Verify email</a> (valid for 24 hours).</p>`,
      actionUrl: verifyUrl,
    });

    return Response.json({
      sent: true,
      delivered: dispatch.delivered,
      ...(dispatch.devPreviewUrl ? { devPreviewUrl: dispatch.devPreviewUrl } : {}),
    });
  } catch (error) {
    return serverError(error, "Verification email could not be sent.");
  }
}
