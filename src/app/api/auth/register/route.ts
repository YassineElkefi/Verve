import { MongoServerError } from "mongodb";
import {
  registerUser,
  validateCredentials,
} from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";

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
    const user = await registerUser(
      credentials.email,
      credentials.password,
      credentials.displayName,
    );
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
