"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MailCheck, XCircle } from "lucide-react";

import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { requestJson } from "@/lib/api-client";
import { useLocale } from "@/providers/locale-provider";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const { t } = useLocale();
  const token = searchParams.get("token")?.trim() ?? "";

  const [status, setStatus] = useState<"verifying" | "success" | "error">(
    token ? "verifying" : "error",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(
    token ? null : t("auth.missingToken"),
  );

  useEffect(() => {
    if (!token) return;
    let cancelled = false;

    requestJson<{ verified: boolean }>("/api/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ token }),
    })
      .then(() => {
        if (!cancelled) setStatus("success");
      })
      .catch((reason) => {
        if (!cancelled) {
          setStatus("error");
          setErrorMessage(
            reason instanceof Error ? reason.message : t("auth.verifyFailed"),
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [token, t]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12">
      <div className="mb-6 flex w-full max-w-md justify-end">
        <div className="w-36">
          <LocaleSwitcher compact />
        </div>
      </div>

      <div className="verve-card w-full max-w-md p-6 text-center sm:p-8">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          {status === "success" ? (
            <CheckCircle2 size={24} />
          ) : status === "error" ? (
            <XCircle size={24} className="text-danger" />
          ) : (
            <MailCheck size={24} />
          )}
        </div>

        <h1 className="text-2xl font-extrabold tracking-tight">
          {t("auth.verifyTitle")}
        </h1>

        <p className="mt-3 text-sm leading-6 text-muted">
          {status === "verifying"
            ? t("auth.verifying")
            : status === "success"
              ? t("auth.verifySuccess")
              : (errorMessage ?? t("auth.verifyFailed"))}
        </p>

        {status !== "verifying" && (
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/dashboard"
              className="flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground"
            >
              {t("auth.goToDashboard")}
            </Link>
            <Link
              href="/login"
              className="flex w-full items-center justify-center rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted hover:text-foreground"
            >
              {t("auth.backToSignIn")}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <VerifyEmailContent />
    </Suspense>
  );
}
