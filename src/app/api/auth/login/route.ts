import {
  authenticateUser,
  validateCredentials,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import {
  checkRateLimit,
  extractClientIp,
  rateLimitResponse,
} from "@/lib/server/rate-limit";

const LOGIN_WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return Response.json({ error: "Enter your email and password." }, { status: 400 });
  }

  let credentials;
  try {
    credentials = validateCredentials(body);
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Invalid sign-in details." },
      { status: 400 },
    );
  }

  try {
    const clientIp = extractClientIp(request);
    const [ipLimit, accountLimit] = await Promise.all([
      checkRateLimit({
        scope: "auth:login:ip",
        identifier: clientIp,
        limit: 20,
        windowMs: LOGIN_WINDOW_MS,
      }),
      checkRateLimit({
        scope: "auth:login:email",
        identifier: `${clientIp}:${credentials.email}`,
        limit: 10,
        windowMs: LOGIN_WINDOW_MS,
      }),
    ]);

    if (!ipLimit.allowed) {
      return rateLimitResponse(ipLimit.retryAfterSeconds);
    }
    if (!accountLimit.allowed) {
      return rateLimitResponse(accountLimit.retryAfterSeconds);
    }

    const user = await authenticateUser(credentials.email, credentials.password);
    if (!user) {
      return Response.json(
        { error: "Email or password is incorrect." },
        { status: 401 },
      );
    }
    return Response.json({ user });
  } catch (error) {
    return serverError(error, "Account sign-in failed.");
  }
}
