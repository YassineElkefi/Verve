import "server-only";

export async function readJsonObject(
  request: Request,
): Promise<Record<string, unknown> | null> {
  try {
    const value: unknown = await request.json();
    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export function serverError(error: unknown, context: string): Response {
  console.error(context, error);
  return Response.json(
    { error: "The server could not complete your request." },
    { status: 500 },
  );
}
