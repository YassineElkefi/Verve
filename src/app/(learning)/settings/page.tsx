"use client";

import { useState, type FormEvent } from "react";
import { Check, Globe, Settings2, Target, UserRound, Volume2, VolumeX } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { useTheme } from "@/providers/theme-provider";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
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
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <UserRound size={19} />
              </div>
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
      </div>
    </AppShell>
  );
}
