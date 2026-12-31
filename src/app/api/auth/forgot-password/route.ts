import {
  createPasswordResetForEmail,
  validateEmail,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getAppBaseUrl, sendTransactionalEmail } from "@/lib/server/mailer";
import {
  checkRateLimit,
  extractClientIp,
  rateLimitResponse,
} from "@/lib/server/rate-limit";

const RESET_REQUEST_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return Response.json({ error: "Enter your email address." }, { status: 400 });
  }

  let email: string;
  try {
    email = validateEmail(body.email);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    const clientIp = extractClientIp(request);
    const [ipLimit, emailLimit] = await Promise.all([
      checkRateLimit({
        scope: "auth:forgot:ip",
        identifier: clientIp,
        limit: 10,
        windowMs: RESET_REQUEST_WINDOW_MS,
      }),
      checkRateLimit({
        scope: "auth:forgot:email",
        identifier: email,
        limit: 5,
        windowMs: RESET_REQUEST_WINDOW_MS,
      }),
    ]);

    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSeconds);
    }
    if (!emailLimit.allowed) {
      return rateLimitResponse(emailLimit.retryAfterSeconds);
    }

    const reset = await createPasswordResetForEmail(email);
    let devPreviewUrl: string | undefined;

    if (reset) {
      const resetUrl = `${getAppBaseUrl(request)}/reset-password?token=${encodeURIComponent(reset.token)}`;
      const dispatch = await sendTransactionalEmail({
        to: reset.email,
        subject: "Reset your Verve password",
        text: `Reset your Verve password by opening this link (valid for 1 hour): ${resetUrl}`,
        html: `<p>We received a request to reset your Verve password.</p><p><a href="${resetUrl}">Choose a new password</a> (valid for 1 hour).</p>`,
        actionUrl: resetUrl,
      });
      devPreviewUrl = dispatch.devPreviewUrl;
    }

    return Response.json({
      sent: true,
      ...(devPreviewUrl ? { devPreviewUrl } : {}),
    });
  } catch (error) {
    return serverError(error, "Password reset request failed.");
  }
}
