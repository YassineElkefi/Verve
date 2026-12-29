import { translate } from "@/lib/i18n/dictionary";
import { getActiveAppLocale } from "@/lib/i18n/locales";

export async function requestJson<T>(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<T> {
  const locale = getActiveAppLocale();
  let response: Response;
  try {
    response = await fetch(input, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init?.headers,
      },
      cache: "no-store",
    });
  } catch {
    throw new Error(translate(locale, "api.error.network"));
  }

  let body: unknown;
  try {
    body = await response.json();
  } catch {
    throw new Error(translate(locale, "api.error.invalidResponse"));
  }

  if (!response.ok) {
    const message =
      body &&
      typeof body === "object" &&
      "error" in body &&
      typeof body.error === "string"
        ? body.error
        : translate(locale, "api.error.requestFailed");
    throw new Error(message);
  }

  return body as T;
}
