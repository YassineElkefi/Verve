import {
  BookOpen,
  Flame,
  Target,
  Zap,
  ArrowUpRight,
  CalendarDays,
  Trophy,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { DashboardWelcome } from "@/components/dashboard/dashboard-welcome";
import { StatCard } from "@/components/dashboard/stat-card";
import { LearningCard } from "@/components/dashboard/learning-card";
import { WeeklyActivity } from "@/components/dashboard/weekly-activity";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-[1250px] space-y-8">
        <DashboardWelcome />

        {/* Learning statistics */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-bold">Your overview</h2>
            <span className="text-xs text-muted">All time</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total experience"
              value="240 XP"
              description="+40 XP this week"
              icon={Zap}
              iconColor="#D99B25"
              iconBackground="#F5B94220"
            />

            <StatCard
              label="Learning streak"
              value="5 days"
              description="You're building a habit!"
              icon={Flame}
              iconColor="#E87942"
              iconBackground="#E8794220"
            />

            <StatCard
              label="Words learned"
              value="32"
              description="Keep expanding your vocabulary"
              icon={BookOpen}
              iconColor="#398CE5"
              iconBackground="#398CE520"
            />

            <StatCard
              label="Learning progress"
              value="18%"
              description="German A1 course"
              icon={Target}
              iconColor="#10B981"
              iconBackground="#10B98120"
            />
          </div>
        </section>

        {/* Continue learning */}
        <LearningCard />

        {/* Activity and learning goals */}
        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
          <WeeklyActivity />

          <div className="verve-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Your weekly goals</h3>
                <p className="mt-1 text-xs text-muted">
                  Small steps, big progress.
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Target size={20} />
              </div>
            </div>

            <div className="mt-7 space-y-6">
              <GoalItem
                label="Learning time"
                current="2h 30m"
                target="3h"
                percentage={83}
              />

              <GoalItem
                label="New vocabulary"
                current="32 words"
                target="40 words"
                percentage={80}
              />

              <GoalItem
                label="Lessons completed"
                current="4 lessons"
                target="5 lessons"
                percentage={80}
              />
            </div>

            <div className="mt-7 flex items-center gap-3 rounded-xl bg-primary/5 p-4">
              <CalendarDays size={19} className="shrink-0 text-primary" />
              <p className="text-xs leading-5 text-muted">
                You're making great progress. Just a little more to reach your
                weekly goals!
              </p>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="verve-card flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <Trophy size={24} />
            </div>

            <div>
              <h3 className="font-bold">Your achievements</h3>
              <p className="mt-1 text-xs text-muted">
                Celebrate every milestone along your journey.
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3">
            Explore achievements
            <ArrowUpRight size={17} />
          </button>
        </section>

        <p className="pb-4 text-center text-xs text-muted">
          Keep going. Fluency is built one day at a time.
        </p>
      </div>
    </AppShell>
  );
}

function GoalItem({
  label,
  current,
  target,
  percentage,
}: {
  label: string;
  current: string;
  target: string;
  percentage: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted">
          <span className="font-semibold text-foreground">{current}</span>
          {" / "}
          {target}
        </span>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-background"
        role="progressbar"
        aria-label={label}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}