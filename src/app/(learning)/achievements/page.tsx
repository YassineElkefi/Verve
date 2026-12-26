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
            MILESTONES
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Your achievements
          </h1>
          <p className="mt-2 text-sm text-muted">
            Every milestone is earned from your lessons, reviews, and progress.
          </p>
        </header>

        {error && (
          <p role="alert" className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
            {error}
          </p>
        )}

        <section
          aria-label="Achievement summary"
          className="verve-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
        >
          <div>
            <p className="text-sm font-semibold text-muted">
              Achievements unlocked
            </p>
            <p className="mt-1 text-3xl font-extrabold">
              {isLoading ? "—" : `${unlockedCount} / ${achievements.length}`}
            </p>
          </div>
          <div
            className="h-3 w-full overflow-hidden rounded-full bg-background sm:max-w-sm"
            role="progressbar"
            aria-label="Achievements unlocked"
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
          aria-label="Achievement milestones"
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
                      Unlocked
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
                        ? "Milestone reached"
                        : `${Math.max(0, achievement.target - achievement.current)} to go`}
                    </span>
                  </div>
                  <div
                    className="h-2 overflow-hidden rounded-full bg-background"
                    role="progressbar"
                    aria-label={`${achievement.name} progress`}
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
                    Unlocked{" "}
                    {new Date(achievement.unlockedAt).toLocaleDateString(
                      undefined,
                      { month: "short", day: "numeric", year: "numeric" },
                    )}
                  </p>
                )}
              </article>
            );
          })}
        </section>

        {!isLoading && unlockedCount === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-6 text-center sm:p-8">
            <Trophy size={28} className="mx-auto text-accent" aria-hidden="true" />
            <p className="mt-3 font-semibold">Your first milestone is close</p>
            <p className="mt-1 text-sm text-muted">
              Complete a lesson to earn First Steps.
            </p>
            <Link
              href="/courses"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground"
            >
              Explore lessons <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
