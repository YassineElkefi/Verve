"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Flame,
  Repeat2,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useLocale } from "@/providers/locale-provider";
import { useAchievements } from "@/features/gamification/hooks/use-achievements";

const iconByName = {
  book: BookOpen,
  sparkles: Sparkles,
  brain: Brain,
  repeat: Repeat2,
  flame: Flame,
  zap: Zap,
};

export default function AchievementsPage() {
  const { t, locale } = useLocale();
  const { achievements, isLoading, error } = useAchievements();
  const unlockedCount = achievements.filter(
    (achievement) => achievement.unlockedAt,
  ).length;

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <header>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
            <Trophy size={15} />
            {t("achievements.tag")}
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("achievements.title")}
          </h1>
          <p className="mt-2 text-sm text-muted">{t("achievements.body")}</p>
        </header>

        {error && (
          <p role="alert" className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
            {error}
          </p>
        )}

        <section
          aria-label={t("achievements.summary")}
          className="verve-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <div>
            <p className="text-sm font-semibold text-muted">
              {t("achievements.unlocked")}
            </p>
            <p className="mt-1 text-3xl font-extrabold">
              {isLoading ? "—" : `${unlockedCount} / ${achievements.length}`}
            </p>
          </div>
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-background sm:max-w-sm"
            role="progressbar"
            aria-label={t("achievements.unlocked")}
            aria-valuemin={0}
            aria-valuemax={achievements.length}
            aria-valuenow={isLoading ? 0 : unlockedCount}
          >
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-500"
              style={{
                width: `${achievements.length ? (unlockedCount / achievements.length) * 100 : 0}%`,
              }}
            />
          </div>
        </section>

        <section
          aria-label={t("achievements.milestones")}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {achievements.map((achievement) => {
            const Icon = iconByName[achievement.icon];
            const isUnlocked = Boolean(achievement.unlockedAt);

            return (
              <article
                key={achievement.id}
                className={`verve-card flex min-h-52 flex-col p-5 ${
                  isUnlocked ? "border-primary/30" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      isUnlocked
                        ? "bg-primary/10 text-primary"
                        : "bg-background text-muted"
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
                      {achievement.category}
                    </p>
                    <h2 className="mt-1 font-bold">{achievement.name}</h2>
                  </div>
                  {isUnlocked && (
                    <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
                      {t("achievements.unlockedLabel")}
                    </span>
                  )}
                </div>

                <p className="mt-4 flex-1 text-sm text-muted">
                  {achievement.description}
                </p>

                <div className="mt-4">
                  <div className="mb-2 flex justify-between gap-3 text-xs">
                    <span className="font-medium text-muted">
                      {achievement.current} / {achievement.target}
                    </span>
                    <span className="text-muted">
                      {isUnlocked
                        ? t("achievements.milestoneReached")
                        : t("achievements.toGo", {
                            count: Math.max(
                              0,
                              achievement.target - achievement.current,
                            ),
                          })}
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-background"
                    role="progressbar"
                    aria-label={t("achievements.progressAria", {
                      name: achievement.name,
                    })}
                    aria-valuemin={0}
                    aria-valuemax={achievement.target}
                    aria-valuenow={achievement.current}
                  >
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-500"
                      style={{ width: `${achievement.percentage}%` }}
                    />
                  </div>
                </div>

                {achievement.unlockedAt && (
                  <p className="mt-3 text-[11px] text-muted">
                    {t("achievements.unlockedOn", {
                      date: new Date(achievement.unlockedAt).toLocaleDateString(
                        locale,
                        { month: "short", day: "numeric", year: "numeric" },
                      ),
                    })}
                  </p>
                )}
              </article>
            );
          })}
        </section>

        {!isLoading && unlockedCount === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-6 text-center sm:p-8">
            <Trophy size={28} className="mx-auto text-accent" aria-hidden="true" />
            <p className="mt-3 font-semibold">
              {t("achievements.firstClose")}
            </p>
            <p className="mt-1 text-sm text-muted">
              {t("achievements.firstStepsHint")}
            </p>
            <Link
              href="/courses"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
            >
              {t("achievements.exploreLessons")}{" "}
              <ArrowRight size={16} className="rtl-flip" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
