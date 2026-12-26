import {
  authenticateUser,
  validateCredentials,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";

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
