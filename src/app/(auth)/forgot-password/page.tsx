"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Mail } from "lucide-react";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { requestJson } from "@/lib/api-client";
import { useLocale } from "@/providers/locale-provider";

export default function ForgotPasswordPage() {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [devPreviewUrl, setDevPreviewUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      const result = await requestJson<{ sent: boolean; devPreviewUrl?: string }>(
        "/api/auth/forgot-password",
        {
          method: "POST",
          body: JSON.stringify({ email }),
        },
      );
      setSent(true);
      setDevPreviewUrl(result.devPreviewUrl ?? null);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : t("api.error.requestFailed"),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mb-6 flex w-full max-w-md items-center justify-between">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-foreground">
          <ArrowLeft size={16} className="rtl-flip" />
          {t("auth.backToSignIn")}
        </Link>
        <div className="w-36">
          <LocaleSwitcher compact />
        </div>
      </div>

      <div className="verve-card w-full max-w-md p-6 sm:p-8">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Mail size={20} />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {t("auth.forgotTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {t("auth.forgotBody")}
        </p>

        {sent ? (
          <div className="mt-6 space-y-4">
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-foreground"
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
              <p>{t("auth.resetSent")}</p>
            </div>
            {devPreviewUrl && (
              <div className="rounded-xl border border-border bg-background p-3 text-xs">
                <p className="font-semibold text-muted">{t("auth.devPreviewLink")}:</p>
                <a
                  href={devPreviewUrl}
                  className="mt-1 block break-all font-medium text-primary hover:underline"
                >
                  {devPreviewUrl}
                </a>
              </div>
            )}
            <Link
              href="/login"
              className="flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              {t("auth.backToSignIn")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="forgot-email" className="mb-2 block text-sm font-semibold">
                {t("auth.email")}
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                maxLength={254}
                placeholder={t("auth.emailPlaceholder")}
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            {error && (
              <p role="alert" className="rounded-xl border border-danger/20 bg-danger/10 p-3 text-sm text-danger">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
            >
              {isSubmitting ? t("auth.oneMoment") : t("auth.sendResetLink")}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
