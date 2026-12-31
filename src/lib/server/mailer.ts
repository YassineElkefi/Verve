import "server-only";

export interface TransactionalEmailPayload {
  to: string;
  subject: string;
  text: string;
  html: string;
  actionUrl: string;
}

export interface EmailDispatchResult {
  delivered: boolean;
  devPreviewUrl?: string;
}

export function getAppBaseUrl(request?: Request): string {
  const configured =
    process.env.APP_URL?.trim() || process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (request) {
    try {
      const parsed = new URL(request.url);
      return `${parsed.protocol}//${parsed.host}`;
    } catch {
      // Fallback below
    }
  }
  return "http://localhost:3000";
}

export async function sendTransactionalEmail(
  payload: TransactionalEmailPayload,
): Promise<EmailDispatchResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim() || "Verve <no-reply@verve.app>";

  if (apiKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [payload.to],
          subject: payload.subject,
          text: payload.text,
          html: payload.html,
        }),
      });
      if (response.ok) {
        return { delivered: true };
      }
      console.error(
        "[verve mailer] Provider rejected email:",
        response.status,
        await response.text().catch(() => ""),
      );
    } catch (error) {
      console.error("[verve mailer] Email delivery failed:", error);
    }
  }

  console.info(
    `[verve mailer] Local/fallback email to ${payload.to} | ${payload.subject} | ${payload.actionUrl}`,
  );

  return {
    delivered: false,
    devPreviewUrl:
      process.env.NODE_ENV !== "production" ? payload.actionUrl : undefined,
  };
}
