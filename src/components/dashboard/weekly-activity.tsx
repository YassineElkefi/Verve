"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/providers/locale-provider";

const activityData = [
  { dayIndex: 1, minutes: 15 },
  { dayIndex: 2, minutes: 25 },
  { dayIndex: 3, minutes: 10 },
  { dayIndex: 4, minutes: 35 },
  { dayIndex: 5, minutes: 20 },
  { dayIndex: 6, minutes: 45 },
  { dayIndex: 7, minutes: 0 },
];

export function WeeklyActivity() {
  const shouldReduceMotion = useReducedMotion();
  const { t, locale } = useLocale();
  const dayFormatter = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const data = activityData.map((entry) => ({
    day: dayFormatter.format(new Date(Date.UTC(2024, 0, entry.dayIndex))),
    minutes: entry.minutes,
  }));

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
      className="verve-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold">{t("weekly.title")}</h3>
          <p className="mt-1 text-xs text-muted">
            {t("weekly.subtitle")}
          </p>
        </div>

        <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          {t("weekly.thisWeek")}
        </span>
      </div>

      <div className="mt-6 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 4, left: -24, bottom: 0 }}
          >
            <CartesianGrid
              stroke="var(--border)"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--muted)", fontSize: 11 }}
              tickFormatter={(value) => `${value}m`}
            />

            <Tooltip
              cursor={{ fill: "var(--background)" }}
              contentStyle={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                color: "var(--foreground)",
                fontSize: "12px",
              }}
              formatter={(value) => [
                t("weekly.minutesValue", { count: Number(value) }),
                t("weekly.learningTime"),
              ]}
            />

            <Bar
              dataKey="minutes"
              fill="var(--primary)"
              radius={[6, 6, 0, 0]}
              maxBarSize={34}
              isAnimationActive={!shouldReduceMotion}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.section>
  );
}