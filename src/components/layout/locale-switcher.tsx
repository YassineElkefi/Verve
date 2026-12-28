
"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Globe } from "lucide-react";

import { useLocale } from "@/providers/locale-provider";
import {
  locales,
  localeMetadata,
  type AppLocale,
} from "@/lib/i18n/locales";

const localeFlags: Record<AppLocale, string> = {
  en: "🇬🇧",
  fr: "🇫🇷",
  ar: "🇸🇦",
  es: "🇪🇸",
};

export function LocaleSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { locale, setLocale, t } = useLocale();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const current = localeMetadata[locale];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const selectLocale = (nextLocale: AppLocale) => {
    if (nextLocale !== locale) {
      setLocale(nextLocale);
    }

    setOpen(false);
  };

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 420, damping: 30 };

  return (
    <div
      ref={containerRef}
      className={`relative ${compact ? "w-full" : "w-full"}`}
    >
      {/* Trigger */}
      <motion.button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        aria-label={t("nav.language")}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`
          group relative flex w-full items-center gap-3 rounded-xl
          border border-border bg-background text-foreground
          transition-colors duration-200
          hover:border-primary/40 hover:bg-surface
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-primary/50
          ${compact ? "h-11 px-3" : "px-3.5 py-3"}
        `}
      >
        {/* Animated globe */}
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={transition}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15"
        >
          <Globe size={17} strokeWidth={2} />
        </motion.span>

        {/* Current locale */}
        <span
          className="flex min-w-0 flex-1 items-center gap-2 text-start"
          dir="ltr"
        >
          <span className="text-lg leading-none">
            {localeFlags[locale]}
          </span>

          <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5">
            {!compact && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted">
                {t("nav.language")}
              </span>
            )}

            <span
              dir={current.dir}
              className="truncate text-xs font-bold text-foreground"
            >
              {current.nativeLabel}
            </span>
          </span>
        </span>

        {/* Locale code */}
        <span className="rounded-md bg-surface px-1.5 py-1 text-[9px] font-black tracking-wider text-muted">
          {current.short}
        </span>

        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={transition}
          className="shrink-0 text-muted"
        >
          <ChevronDown size={15} />
        </motion.span>

        {/* Active indicator */}
        <motion.span
          initial={false}
          animate={{ scaleX: open ? 1 : 0, opacity: open ? 1 : 0 }}
          className="absolute inset-x-3 bottom-0 h-0.5 origin-center rounded-full bg-primary"
        />
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -6, scale: 0.97 }
            }
            transition={transition}
            style={{ transformOrigin: "top center" }}
            className={`
              absolute start-0 top-full z-50 mt-2
              overflow-hidden rounded-2xl border border-border
              bg-surface p-1.5 shadow-xl shadow-black/10
              ${compact ? "min-w-[220px]" : "w-full"}
            `}
          >
            {/* Dropdown heading */}
            <div className="flex items-center justify-between px-2.5 py-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-muted">
                {t("nav.language")}
              </span>

              <span className="text-[10px] font-semibold text-muted">
                {locales.length} languages
              </span>
            </div>

            <div
              role="listbox"
              aria-label={t("nav.language")}
              aria-activedescendant={`locale-option-${locale}`}
              className="space-y-1"
            >
              {locales.map((option, index) => {
                const metadata = localeMetadata[option];
                const selected = option === locale;

                return (
                  <motion.button
                    key={option}
                    id={`locale-option-${option}`}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => selectLocale(option)}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, x: -6 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      ...transition,
                      delay: shouldReduceMotion ? 0 : index * 0.045,
                    }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { x: 3 }
                    }
                    whileTap={
                      shouldReduceMotion
                        ? undefined
                        : { scale: 0.98 }
                    }
                    className={`
                      relative flex w-full items-center gap-3
                      overflow-hidden rounded-xl px-2.5 py-2.5
                      text-start transition-colors duration-150
                      focus-visible:outline-none focus-visible:ring-2
                      focus-visible:ring-primary/50
                      ${
                        selected
                          ? "bg-primary/10 text-primary"
                          : "text-foreground hover:bg-background"
                      }
                    `}
                  >
                    {/* Animated selected background */}
                    {selected && (
                      <motion.span
                        layoutId="verve-locale-highlight"
                        transition={transition}
                        className="absolute inset-0 rounded-xl bg-primary/10"
                      />
                    )}

                    <span
                      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-xl shadow-sm"
                    >
                      {localeFlags[option]}
                    </span>

                    <span
                      dir={metadata.dir}
                      className="relative flex min-w-0 flex-1 flex-col gap-0.5"
                    >
                      <span className="truncate text-xs font-bold">
                        {metadata.nativeLabel}
                      </span>

                      <span className="text-[10px] font-medium text-muted">
                        {metadata.label}
                      </span>
                    </span>

                    <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                      <AnimatePresence mode="wait" initial={false}>
                        {selected ? (
                          <motion.span
                            key="selected"
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 45 }}
                            transition={transition}
                            className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground"
                          >
                            <Check size={12} strokeWidth={3} />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="code"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-[9px] font-black tracking-wider text-muted"
                          >
                            {metadata.short}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="mt-1 border-t border-border px-2.5 py-2">
              <p className="text-center text-[9px] font-medium text-muted">
                Learn a language. Open a world. ✨
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
