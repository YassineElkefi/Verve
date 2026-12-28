"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useLocale } from "@/providers/locale-provider";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import type { CourseCurriculum } from "@/features/learning/types/course";

export function DashboardWelcome({
  course,
  isCourseLoading,
}: {
  course: CourseCurriculum;
  isCourseLoading: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLocale();
  const { preferences } = useUserPreferences();

  return (
    <motion.section
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
      className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
    >
      <div>
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
        >
          <Sparkles size={14} />
          {t("dashboard.nextLittleWin")}
        </motion.div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {isCourseLoading
            ? t("dashboard.welcomeBackName", { name: preferences.displayName })
            : t("dashboard.readyToGrow", {
                language: course.language,
                name: preferences.displayName,
              })}
        </h1>

        <p className="mt-2 text-sm text-muted">
          {t("dashboard.welcomeBody")}
        </p>
      </div>

      {!isCourseLoading && (
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -3, rotate: -1 }}
          className="flex w-fit items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-sm"
        >
          <span className="text-3xl">{course.flag}</span>
          <div>
            <p className="text-sm font-bold">{course.language}</p>
            <p className="text-xs text-muted">CEFR {course.level}</p>
          </div>
          <div className="ms-2 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
            {t("dashboard.active")}
          </div>
        </motion.div>
      )}
    </motion.section>
  );
}