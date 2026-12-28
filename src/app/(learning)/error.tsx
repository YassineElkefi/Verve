"use client";

import { useEffect } from "react";
import Link from "next/link";
import { TriangleAlert } from "lucide-react";

import { useLocale } from "@/providers/locale-provider";

export default function LearningError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const { t } = useLocale();

  useEffect(() => {
    console.error("Learning page failed to render:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-5 text-foreground">
      <section
        role="alert"
        className="w-full max-w-md rounded-3xl border border-border bg-surface p-7 text-center"
      >
        <TriangleAlert size={30} className="mx-auto text-danger" aria-hidden="true" />
        <h1 className="mt-4 text-xl font-bold">{t("error.title")}</h1>
        <p className="mt-2 text-sm text-muted">{t("error.body")}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={retry}
            className="min-h-11 flex-1 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
          >
            {t("error.tryAgain")}
          </button>
          <Link
            href="/dashboard"
            className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-border px-4 py-3 text-sm font-semibold"
          >
            {t("error.goDashboard")}
          </Link>
        </div>
      </section>
    </main>
  );
}
