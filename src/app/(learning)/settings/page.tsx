"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, CheckCircle2, Globe, MailCheck, Settings2, ShieldCheck, Target, Volume2, VolumeX } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { UserAvatar } from "@/components/ui/user-avatar";
import { requestJson } from "@/lib/api-client";
import { useTheme } from "@/providers/theme-provider";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { AVATAR_OPTIONS } from "@/features/settings/lib/avatars";
import type { UserPreferences } from "@/features/settings/types/preferences";

const lessonGoals = [1, 3, 5, 7, 10, 14];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { t } = useLocale();
  const { soundEnabled, setSoundEnabled, play } = useSoundEffects();
  const { preferences, isLoading, error, savePreferences } =
    useUserPreferences();
  const [draft, setDraft] = useState<UserPreferences | null>(null);
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [accountInfo, setAccountInfo] = useState<{
    email: string;
    emailVerified: boolean;
  } | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<string | null>(null);
  const [verifyDevUrl, setVerifyDevUrl] = useState<string | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    let cancelled = false;
    requestJson<{ user: { email: string; emailVerified: boolean } }>(
      "/api/auth/me",
    )
      .then((res) => {
        if (!cancelled) setAccountInfo(res.user);
      })
      .catch(() => {
        // Non-blocking if unauthenticated or offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleResendVerification() {
    setVerifyError(null);
    setVerifyStatus(null);
    setVerifyDevUrl(null);
    setIsResending(true);
    try {
      const result = await requestJson<{
        sent?: boolean;
        alreadyVerified?: boolean;
        devPreviewUrl?: string;
      }>("/api/auth/verify-email/resend", { method: "POST" });
      if (result.alreadyVerified) {
        setAccountInfo((prev) => (prev ? { ...prev, emailVerified: true } : prev));
      } else {
        setVerifyStatus(t("settings.verificationSent"));
        setVerifyDevUrl(result.devPreviewUrl ?? null);
      }
    } catch (reason) {
      setVerifyError(
        reason instanceof Error ? reason.message : t("api.error.requestFailed"),
      );
    } finally {
      setIsResending(false);
    }
  }

  const formPreferences = draft ?? preferences;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    try {
      const didSave = await savePreferences({
        ...formPreferences,
        soundEnabled,
      });
      setSaved(didSave);
      if (didSave) {
        play("save");
        setDraft(null);
      } else {
        play("error");
      }
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-8">
        <header>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <Settings2 size={15} />
            {t("settings.tag")}
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("settings.title")}
          </h1>
          <p className="mt-2 text-sm text-muted">{t("settings.intro")}</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section
            aria-labelledby="profile-heading"
            className="verve-card space-y-5 p-5 sm:p-7"
          >
            <div className="flex items-center gap-4">
              <UserAvatar
                avatarId={formPreferences.avatarId}
                displayName={formPreferences.displayName}
                size="lg"
                className="ring-4 ring-primary/15"
              />
              <div>
                <h2 id="profile-heading" className="font-bold">
                  {t("settings.profile")}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {t("settings.profileBody")}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-1 text-sm font-semibold">
                {t("settings.avatar")}
              </p>
              <p className="mb-3 text-xs text-muted">
                {t("settings.avatarHint")}
              </p>
              <div
                role="radiogroup"
                aria-label={t("settings.avatar")}
                className="grid grid-cols-4 gap-2.5 sm:grid-cols-6"
              >
                {AVATAR_OPTIONS.map((option) => {
                  const selected = formPreferences.avatarId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={option.label}
                      title={option.label}
                      disabled={isLoading || isSaving}
                      onClick={() => {
                        play("tap");
                        setDraft({
                          ...formPreferences,
                          avatarId: option.id,
                        });
                        setSaved(false);
                      }}
                      className={`group flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition disabled:opacity-60 ${
                        selected
                          ? "border-primary bg-primary/10 shadow-sm ring-2 ring-primary/20"
                          : "border-border bg-background/60 hover:border-primary/40 hover:bg-background"
                      }`}
                    >
                      <UserAvatar
                        avatarId={option.id}
                        size="md"
                        className="transition-transform group-hover:scale-105"
                      />
                      <span className="max-w-full truncate text-[11px] font-semibold text-foreground/80">
                        {option.label.split(" ")[1] ?? option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="display-name"
                className="mb-2 block text-sm font-semibold"
              >
                {t("settings.displayName")}
              </label>
              <input
                id="display-name"
                value={formPreferences.displayName}
                onChange={(event) => {
                  setDraft({
                    ...formPreferences,
                    displayName: event.target.value,
                  });
                  setSaved(false);
                }}
                maxLength={30}
                required
                disabled={isLoading || isSaving}
                autoComplete="name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-60"
              />
              <p className="mt-2 text-xs text-muted">{t("settings.nameHint")}</p>
            </div>
          </section>

          <section
            aria-labelledby="goal-heading"
            className="verve-card space-y-5 p-5 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-300">
                <Target size={19} />
              </div>
              <div>
                <h2 id="goal-heading" className="font-bold">
                  {t("settings.learningGoals")}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {t("settings.goalsBody")}
                </p>
              </div>
            </div>

            <div>
              <label
                htmlFor="weekly-goal"
                className="mb-2 block text-sm font-semibold"
              >
                {t("settings.weeklyGoal")}
              </label>
              <select
                id="weekly-goal"
                value={formPreferences.weeklyLessonGoal}
                onChange={(event) => {
                  setDraft({
                    ...formPreferences,
                    weeklyLessonGoal: Number(event.target.value),
                  });
                  setSaved(false);
                }}
                disabled={isLoading || isSaving}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
              >
                {lessonGoals.map((goal) => (
                  <option key={goal} value={goal}>
                    {t(
                      goal === 1
                        ? "settings.lessonSingular"
                        : "settings.lessonPlural",
                      { count: goal },
                    )}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-muted">
                {t("settings.weekCounting")}
              </p>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-semibold">
                {t("settings.learningFocus")}
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {(
                  [
                    ["balanced", t("settings.focusBalanced")],
                    ["lessons", t("settings.focusLessons")],
                    ["vocabulary", t("settings.focusVocabulary")],
                  ] as const
                ).map(([value, label]) => (
                  <label
                    key={value}
                    className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border px-3 py-2.5 text-sm transition ${
                      formPreferences.learningFocus === value
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border text-muted hover:bg-background"
                    }`}
                  >
                    <input
                      type="radio"
                      name="learning-focus"
                      value={value}
                      checked={formPreferences.learningFocus === value}
                      disabled={isLoading || isSaving}
                      onChange={() => {
                        setDraft({ ...formPreferences, learningFocus: value });
                        setSaved(false);
                      }}
                      className="accent-primary"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          <section
            aria-labelledby="language-heading"
            className="verve-card space-y-4 p-5 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Globe size={19} />
              </div>
              <div>
                <h2 id="language-heading" className="font-bold">
                  {t("settings.appLanguage")}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {t("settings.appLanguageBody")}
                </p>
              </div>
            </div>
            <LocaleSwitcher />
          </section>

          <section
            aria-labelledby="appearance-heading"
            className="verve-card space-y-4 p-5 sm:p-7"
          >
            <div>
              <h2 id="appearance-heading" className="font-bold">
                {t("settings.appearance")}
              </h2>
              <p className="mt-1 text-xs text-muted">
                {t("settings.appearanceBody")}
              </p>
            </div>
            <div className="flex flex-wrap gap-2" aria-label={t("settings.colorTheme")}>
              {(["light", "dark"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={theme === option}
                  onClick={() => setTheme(option)}
                  className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold capitalize transition ${
                    theme === option
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted hover:bg-background"
                  }`}
                >
                  {t(option === "light" ? "settings.themeLight" : "settings.themeDark")}
                </button>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="sound-heading"
            className="verve-card space-y-4 p-5 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {soundEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}
              </div>
              <div>
                <h2 id="sound-heading" className="font-bold">
                  {t("settings.sound")}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {t("settings.soundBody")}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2" aria-label={t("settings.sound")}>
              {(
                [
                  [true, t("settings.soundOn")],
                  [false, t("settings.soundOff")],
                ] as const
              ).map(([enabled, label]) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={soundEnabled === enabled}
                  onClick={() => setSoundEnabled(enabled)}
                  className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                    soundEnabled === enabled
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted hover:bg-background"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </section>

          {error && (
            <p role="alert" className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
              {error}
            </p>
          )}

          {saved && (
            <p role="status" className="flex items-center gap-2 text-sm font-medium text-primary">
              <Check size={17} aria-hidden="true" />
              {t("settings.saved")}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading || isSaving}
              className="min-h-11 w-full rounded-xl bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              {t("settings.save")}
            </button>
          </div>
        </form>

        {accountInfo && (
          <section
            aria-labelledby="account-security-heading"
            className="verve-card space-y-4 p-5 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ShieldCheck size={19} />
              </div>
              <div>
                <h2 id="account-security-heading" className="font-bold">
                  {t("settings.accountSecurity")}
                </h2>
                <p className="mt-1 text-xs text-muted">
                  {t("settings.accountSecurityBody")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background/70 p-4">
              <div>
                <p className="text-sm font-semibold">{accountInfo.email}</p>
                <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold">
                  {accountInfo.emailVerified ? (
                    <span className="inline-flex items-center gap-1 text-primary">
                      <CheckCircle2 size={14} />
                      {t("settings.emailVerified")}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                      <MailCheck size={14} />
                      {t("settings.emailUnverified")}
                    </span>
                  )}
                </div>
              </div>

              {!accountInfo.emailVerified && (
                <button
                  type="button"
                  disabled={isResending}
                  onClick={handleResendVerification}
                  className="min-h-10 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-bold text-primary transition hover:bg-primary/15 disabled:opacity-60"
                >
                  {isResending ? t("auth.oneMoment") : t("settings.resendVerification")}
                </button>
              )}
            </div>

            {verifyStatus && (
              <p role="status" className="text-xs font-medium text-primary">
                {verifyStatus}
              </p>
            )}
            {verifyDevUrl && (
              <div className="rounded-xl border border-border bg-background p-3 text-xs">
                <p className="font-semibold text-muted">{t("auth.devPreviewLink")}:</p>
                <a
                  href={verifyDevUrl}
                  className="mt-1 block break-all font-medium text-primary hover:underline"
                >
                  {verifyDevUrl}
                </a>
              </div>
            )}
            {verifyError && (
              <p role="alert" className="rounded-xl bg-danger/10 p-3 text-xs text-danger">
                {verifyError}
              </p>
            )}
          </section>
        )}
      </div>
    </AppShell>
  );
}
