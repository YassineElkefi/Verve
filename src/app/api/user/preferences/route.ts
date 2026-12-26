import { ObjectId } from "mongodb";
import { normalizePreferences } from "@/features/settings/lib/preferences-validation";
import type { UserPreferences } from "@/features/settings/types/preferences";
import { getAuthenticatedUser } from "@/lib/server/auth";
import { readJsonObject, serverError } from "@/lib/server/api";
import { getDatabase } from "@/lib/server/mongodb";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to access your preferences." }, { status: 401 });
    }
    return Response.json({ preferences: user.preferences });
  } catch (error) {
    return serverError(error, "Preferences could not be loaded.");
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Sign in to save your preferences." }, { status: 401 });
    }

    const body = await readJsonObject(request);
    let preferences: UserPreferences;
    try {
      preferences = normalizePreferences(body?.preferences);
    } catch (error) {
      return Response.json(
        { error: error instanceof Error ? error.message : "Preferences are invalid." },
        { status: 400 },
      );
    }

    const database = await getDatabase();
    const result = await database.collection("users").updateOne(
      { _id: new ObjectId(user.id) },
      { $set: { preferences } },
    );
    if (result.matchedCount !== 1) {
      return Response.json({ error: "Account was not found." }, { status: 404 });
    }
    return Response.json({ preferences });
  } catch (error) {
    return serverError(error, "Preferences could not be saved.");
  }
}
