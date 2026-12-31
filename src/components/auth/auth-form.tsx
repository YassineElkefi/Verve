"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/providers/locale-provider";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { requestJson } from "@/lib/api-client";
import { resetAccountData } from "@/lib/account-client";
import { LearningShowcase } from "./learning-showcase";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLocale();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await requestJson(`/api/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
          ...(isRegister ? { displayName } : {}),
        }),
      });
      resetAccountData();
      const requestedPath = searchParams.get("next");
      const destination =
        requestedPath?.startsWith("/") &&
        !requestedPath.startsWith("//") &&
        !requestedPath.includes("\\")
          ? requestedPath
          : "/dashboard";
      router.replace(destination);
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : t("auth.signInError"),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-40 -top-44 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 -end-40 h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid min-h-screen max-w-[1440px] lg:grid-cols-2">
        <section className="flex flex-col px-5 pb-0 pt-6 sm:px-10 sm:pb-3 sm:pt-10 lg:min-h-screen lg:px-12 lg:pb-10 xl:px-16">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20">
                <span
                  className="select-none text-[32px] font-bold leading-none tracking-[-0.06em]"
                  style={{ fontFamily: "var(--font-fredoka)" }}
                >
                  V
                </span>
              </span>
              <span className="text-[25px] font-extrabold tracking-tight">
                verve<span className="text-primary">.</span>
              </span>
            </Link>
            <div className="w-36 sm:w-44">
              <LocaleSwitcher compact />
            </div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
            className="mt-4 max-w-xl sm:mt-12 lg:mt-20"
          >
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-primary sm:mb-4 sm:text-xs"
            >
              <Sparkles size={14} />
              {t("auth.nextLittleWin")}
            </motion.div>
            <h1 className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.5rem]">
              {t("auth.heroTitle")}
            </h1>
            <p className="mt-3 hidden max-w-md text-xs leading-5 text-muted sm:mt-4 sm:block sm:text-base sm:leading-7">
              {t("auth.heroBody")}
            </p>
          </motion.div>

          <LearningShowcase />

          <p className="hidden items-center gap-2 text-xs font-medium text-muted lg:flex">
            <Check size={15} className="text-primary" />
            {t("auth.heroFooter")}
          </p>
        </section>

        <section className="flex items-center justify-center px-4 pb-10 pt-3 sm:px-8 sm:pb-12 lg:bg-gradient-to-br lg:from-surface/30 lg:to-background/20 lg:px-10 lg:py-14 xl:px-16">
          <motion.div
            key={mode}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.38 }}
            className="verve-card relative w-full max-w-[470px] overflow-hidden p-6 shadow-[0_24px_80px_rgba(24,68,52,0.09)] sm:p-8 lg:p-9"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-emerald-300 to-accent" />

            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-primary">
                <Sparkles size={13} />
                {isRegister ? t("auth.storyStarts") : t("auth.welcomeBackTag")}
              </span>
              <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-bold text-muted">
                {t("auth.germanA1")}
              </span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              {isRegister ? t("auth.officialTitle") : t("auth.returnTitle")}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {isRegister ? t("auth.officialBody") : t("auth.returnBody")}
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {isRegister && (
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
                >
                  <label
                    htmlFor="display-name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    {t("auth.displayName")}
                  </label>
                  <input
                    id="display-name"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                    maxLength={30}
                    autoComplete="name"
                    placeholder={t("auth.yourName")}
                    required
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </motion.div>
              )}
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  {t("auth.email")}
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  maxLength={254}
                  placeholder={t("auth.emailPlaceholder")}
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold"
                  >
                    {t("auth.password")}
                  </label>
                  {!isRegister && (
                    <Link
                      href="/forgot-password"
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      {t("auth.forgotPasswordLink")}
                    </Link>
                  )}
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={isRegister ? "new-password" : "current-password"}
                  minLength={12}
                  maxLength={128}
                  placeholder={isRegister ? t("auth.atLeast12") : t("auth.yourPassword")}
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm outline-none transition placeholder:text-muted/70 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
                {isRegister && (
                  <p className="mt-2 text-xs text-muted">
                    {t("auth.passwordHint")}
                  </p>
                )}
              </div>

              {error && (
                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="rounded-xl border border-danger/20 bg-danger/10 p-3 text-sm text-danger"
                >
                  {error}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.01 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/15 transition disabled:cursor-wait disabled:opacity-60"
              >
                {isSubmitting
                  ? t("auth.oneMoment")
                  : isRegister
                    ? t("auth.createMyAccount")
                    : t("auth.letsGetLearning")}
                {!isSubmitting && <ArrowRight size={17} className="rtl-flip" />}
              </motion.button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted">
                {t("auth.tinySteps")}
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <p className="text-center text-sm text-muted">
              {isRegister ? t("auth.alreadyPart") : t("auth.newAround")}{" "}
              <Link
                href={isRegister ? "/login" : "/register"}
                className="font-bold text-primary transition-colors hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                {isRegister ? t("auth.signIn") : t("auth.createAccount")}
              </Link>
            </p>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
