"use client";

import { BookOpen, Clock3, Flame, Headphones, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/providers/locale-provider";

export function LearningShowcase() {
  const reduce = useReducedMotion();
  const { t } = useLocale();
  const float = (
    distance: number,
    duration: number,
    delay = 0,
    rotation = 0,
  ) => ({
    animate: reduce
      ? undefined
      : {
          y: [0, distance, 0],
          rotate: [rotation, rotation + 2, rotation],
        },
    transition: { duration, delay, repeat: Infinity, ease: "easeInOut" as const },
  });

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-2 h-[150px] w-full max-w-md sm:mt-8 sm:h-[280px] lg:h-[310px]"
    >
      <motion.div
        {...float(-7, 4.2, 0, -5)}
        className="absolute start-[2%] top-1 z-10 w-[58%] rounded-2xl border border-border bg-surface p-2.5 shadow-xl shadow-foreground/10 sm:start-[6%] sm:top-6 sm:p-4"
      >
        <p className="text-[10px] font-bold uppercase tracking-wider text-primary sm:text-[11px]">
          🇩🇪 {t("auth.showcaseToday")}
        </p>
        <p className="mt-1.5 text-xl font-extrabold sm:mt-2 sm:text-3xl">Hallo! 👋</p>
        <p className="mt-0.5 text-xs text-muted">{t("auth.hello")}</p>
      </motion.div>

      <motion.div
        {...float(7, 4.8, 0.3, 4)}
        className="absolute end-[1%] top-[52px] z-20 w-[59%] rounded-2xl bg-[#173F32] p-2.5 text-white shadow-xl shadow-[#173F32]/25 sm:end-[4%] sm:top-28 sm:p-4"
      >
        <div className="flex items-center justify-between gap-1 text-[10px] text-emerald-100">
          <span className="flex items-center gap-1">
            <BookOpen size={13} /> {t("auth.showcaseLevel")}
          </span>
          <span className="flex items-center gap-1">
            <Clock3 size={12} /> {t("auth.showcaseMinutes", { count: 5 })}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-bold sm:mt-3 sm:text-sm">
          {t("auth.oneStepCloser")}
        </p>
        <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15 sm:mt-3">
          <motion.div
            initial={reduce ? false : { width: "10%" }}
            animate={{ width: "68%" }}
            transition={{
              duration: reduce ? 0 : 1.1,
              delay: reduce ? 0 : 0.3,
            }}
            className="h-full rounded-full bg-emerald-300"
          />
        </div>
      </motion.div>

      <motion.div
        {...float(-5, 3.8, 0.6, 3)}
        className="absolute bottom-1 start-[5%] z-30 flex items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-2 shadow-lg shadow-foreground/10 sm:start-[11%] sm:px-4 sm:py-2.5"
      >
        <Flame size={17} className="fill-orange-400 text-orange-500" />
        <span className="text-xs font-bold">
          {t("auth.showcaseStreak", { count: 3 })}
        </span>
      </motion.div>

      <motion.div
        {...float(5, 3.5, 0.9, -4)}
        className="absolute end-[2%] top-2 z-30 flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1.5 shadow-lg shadow-foreground/10 sm:end-[8%] sm:top-5 sm:px-3"
      >
        <Sparkles size={13} className="text-primary" />
        <span className="text-[10px] font-extrabold sm:text-xs">
          {t("common.xp", { count: 10 })}
        </span>
      </motion.div>

      <motion.div
        {...float(-4, 4.4, 0.8, 2)}
        className="absolute bottom-0 end-[7%] z-10 hidden items-center gap-2 rounded-full border border-border bg-surface py-1.5 ps-1.5 pe-4 shadow-lg shadow-foreground/10 sm:flex"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/20">
          <Headphones size={15} className="text-amber-700 dark:text-amber-200" />
        </span>
        <span className="text-xs font-bold">{t("auth.listenAndLearn")}</span>
      </motion.div>
    </div>
  );
}
