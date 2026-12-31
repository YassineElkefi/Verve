import { getAuthenticatedUser } from "@/lib/server/auth";
import { serverError } from "@/lib/server/api";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) {
      return Response.json({ error: "Not signed in." }, { status: 401 });
    }
    return Response.json({ user });
  } catch (error) {
    return serverError(error, "Account status could not be loaded.");
  }
}
