import { removeCurrentSession } from "@/lib/server/auth";
import { serverError } from "@/lib/server/api";

export async function POST() {
  try {
    await removeCurrentSession();
    return Response.json({ success: true });
  } catch (error) {
    return serverError(error, "Account sign-out failed.");
  }
}
