"use client";

import Link from "next/link";
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, KeyRound } from "lucide-react";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { requestJson } from "@/lib/api-client";
import { useLocale } from "@/providers/locale-provider";

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const { t } = useLocale();
  const token = searchParams.get("token")?.trim() ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!token) {
      setError(t("auth.missingToken"));
      return;
    }
    if (password !== confirmPassword) {
      setError(t("auth.passwordsMismatch"));
      return;
    }

    setIsSubmitting(true);
    try {
      await requestJson<{ reset: boolean }>("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      });
      setCompleted(true);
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
          <KeyRound size={20} />
        </div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {t("auth.resetTitle")}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {t("auth.resetBody")}
        </p>

        {completed ? (
          <div className="mt-6 space-y-4">
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-foreground"
            >
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-primary" />
              <p>{t("auth.passwordUpdated")}</p>
            </div>
            <Link
              href="/login"
              className="flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              {t("auth.signIn")}
            </Link>
          </div>
        ) : !token ? (
          <div className="mt-6 space-y-4">
            <p role="alert" className="rounded-xl border border-danger/20 bg-danger/10 p-3 text-sm text-danger">
              {t("auth.missingToken")}
            </p>
            <Link
              href="/forgot-password"
              className="flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              {t("auth.sendResetLink")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="new-password" className="mb-2 block text-sm font-semibold">
                {t("auth.newPassword")}
              </label>
              <input
                id="new-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
                placeholder={t("auth.atLeast12")}
                required
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <div>
              <label htmlFor="confirm-password" className="mb-2 block text-sm font-semibold">
                {t("auth.confirmPassword")}
              </label>
              <input
                id="confirm-password"
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                autoComplete="new-password"
                minLength={12}
                maxLength={128}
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
              {isSubmitting ? t("auth.oneMoment") : t("auth.updatePassword")}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
