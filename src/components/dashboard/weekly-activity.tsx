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

const activityData = [
  { day: "Mon", minutes: 15 },
  { day: "Tue", minutes: 25 },
  { day: "Wed", minutes: 10 },
  { day: "Thu", minutes: 35 },
  { day: "Fri", minutes: 20 },
  { day: "Sat", minutes: 45 },
  { day: "Sun", minutes: 0 },
];

export function WeeklyActivity() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
      className="verve-card p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold">Weekly activity</h3>
          <p className="mt-1 text-xs text-muted">
            Your learning time throughout the week
          </p>
        </div>

        <span className="rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          This week
        </span>
      </div>

      <div className="mt-6 h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={activityData}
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
              formatter={(value) => [`${value} minutes`, "Learning time"]}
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