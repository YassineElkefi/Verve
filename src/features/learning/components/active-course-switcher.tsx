"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Check,
  ChevronDown,
  Sparkles,
} from "lucide-react";

import {

  countries,
  getCourseId,
  getCourseLanguageSlug,
  getCourseLevel,
  getCountryForCourse,
  getVisibleLevels,
  isLevelAtOrAbove,
} from "@/features/learning/data/countries";
import { registeredCourses } from "@/features/learning/data/course-registry";
import { DEFAULT_ACTIVE_COURSE_ID } from "@/features/settings/lib/preferences-validation";
import type { PlacedLevels } from "@/features/settings/types/preferences";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { useCefrLevelName, useLocale } from "@/providers/locale-provider";

const dropdownVariants = {
  hidden: {
    opacity: 0,
    y: -12,
    scale: 0.96,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring" as const,
      stiffness: 380,
      damping: 28,
      staggerChildren: 0.035,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    filter: "blur(4px)",
    transition: {
      duration: 0.16,
      ease: "easeInOut" as const,
    },
  },
};

const optionVariants = {
  hidden: {
    opacity: 0,
    y: 10,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 450,
      damping: 25,
    },
  },
};

function resolveActiveCourseId(
  preferredId: string,
  placedLevels: PlacedLevels,
): string {
  const slug = getCourseLanguageSlug(preferredId);
  const level = getCourseLevel(preferredId);
  if (slug && level && isLevelAtOrAbove(level, placedLevels[slug])) {
    if (registeredCourses[preferredId]) return preferredId;
  }
  if (slug) {
    const fallback = getCourseId(slug, placedLevels[slug] ?? "A1");
    if (registeredCourses[fallback]) return fallback;
  }
  return DEFAULT_ACTIVE_COURSE_ID;
}

export function useActiveCourse() {
  const {
    preferences,
    isLoading,
    hasLoaded,
    error,
    savePreferences,
    applyPreferences,
  } = useUserPreferences();

  const [isSaving, setIsSaving] = useState(false);
  const placedLevels = useMemo(() => preferences.placedLevels ?? {}, [preferences.placedLevels]);
  const activeCourseId = resolveActiveCourseId(
    preferences.activeCourseId,
    placedLevels,
  );
  const country = getCountryForCourse(activeCourseId) ?? countries[0];
  const placedLevel = placedLevels[country.languageSlug];
  const visibleLevels = getVisibleLevels(placedLevel);

  const selectCourse = useCallback(
    async (courseId: string) => {
      const slug = getCourseLanguageSlug(courseId);
      const level = getCourseLevel(courseId);
      if (
        !registeredCourses[courseId] ||
        !slug ||
        !level ||
        !isLevelAtOrAbove(level, placedLevels[slug]) ||
        (courseId === activeCourseId &&
          (preferences.placedLevels ?? {})[slug] === placedLevels[slug])
      ) {
        return false;
      }

      setIsSaving(true);

      try {
        return await savePreferences({
          ...preferences,
          activeCourseId: courseId,
        });
      } finally {
        setIsSaving(false);
      }
    },
    [preferences, savePreferences, placedLevels, activeCourseId],
  );

  const selectCountry = useCallback(
    async (languageSlug: string) => {
      const target = getCourseId(languageSlug, placedLevels[languageSlug] ?? "A1");
      if (languageSlug === country.languageSlug) return true;
      return selectCourse(target);
    },
    [placedLevels, country.languageSlug, selectCourse],
  );

  const selectLevel = useCallback(
    async (level: "A1" | "A2" | "B1" | "B2" | "C1" | "C2") => {
      return selectCourse(getCourseId(country.languageSlug, level));
    },
    [country.languageSlug, selectCourse],
  );

  return {
    course: registeredCourses[activeCourseId].curriculum,
    activeCourseId,
    country,
    placedLevel,
    placedLevels,
    visibleLevels,
    selectCountry,
    selectLevel,
    isLoading,
    hasLoaded,
    isSaving,
    error,
    selectCourse,
    applyPreferences,
  };
}

export function ActiveCourseSwitcher({
  activeCourseId,
  isLoading,
  hasLoaded,
  isSaving,
  error,
  onChange,
}: {
  activeCourseId: string;
  isLoading: boolean;
  hasLoaded: boolean;
  isSaving: boolean;
  error: string | null;
  onChange: (courseId: string) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLocale();
  const levelName = useCefrLevelName();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectedCourse =
    registeredCourses[activeCourseId]?.curriculum ??
    registeredCourses[DEFAULT_ACTIVE_COURSE_ID].curriculum;
  const country = getCountryForCourse(selectedCourse.id) ?? countries[0];
  const placedLevels = useUserPreferences().preferences.placedLevels ?? {};
  const placedLevel = placedLevels[country.languageSlug];
  const visibleLevels = getVisibleLevels(placedLevel);
  const visibleCourses = visibleLevels.map(
    (level) => registeredCourses[getCourseId(country.languageSlug, level)].curriculum,
  );

  const selectedIndex = Math.max(
    visibleCourses.findIndex(({ id }) => id === activeCourseId),
    0,
  );

  useEffect(() => {
    if (!isOpen) return;

    const frame = requestAnimationFrame(() => {
      setActiveIndex(selectedIndex);
      optionRefs.current[selectedIndex]?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [isOpen, selectedIndex]);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isOpen]);

  function closeDropdown() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  function moveFocus(index: number) {
    const nextIndex = (index + visibleCourses.length) % visibleCourses.length;

    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  }

  function handleTriggerKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex(selectedIndex);
      setIsOpen(true);
    }
  }

  function handleOptionKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveFocus(index + 1);
        break;

      case "ArrowUp":
        event.preventDefault();
        moveFocus(index - 1);
        break;

      case "Home":
        event.preventDefault();
        moveFocus(0);
        break;

      case "End":
        event.preventDefault();
        moveFocus(visibleCourses.length - 1);
        break;

      case "Enter":
      case " ":
        event.preventDefault();
        onChange(visibleCourses[index].id);
        closeDropdown();
        break;

      case "Escape":
        event.preventDefault();
        closeDropdown();
        break;

      case "Tab":
        setIsOpen(false);
        break;
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-sm"
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <label
        id="active-course-label"
        className="mb-2 block text-sm font-semibold"
      >
        {t("switcher.currentlyStudying")}
      </label>

      <motion.button
        ref={triggerRef}
        type="button"
        aria-labelledby="active-course-label"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls="active-course-options"
        aria-describedby={error ? "active-course-error" : undefined}
        disabled={!hasLoaded || isSaving}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={handleTriggerKeyDown}
        whileHover={shouldReduceMotion || !hasLoaded ? undefined : { y: -1 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="group flex min-h-14 w-full items-center gap-3 rounded-2xl border border-primary/15 bg-surface px-4 py-3 text-start shadow-sm transition-colors hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-wait disabled:opacity-60"
      >
        <motion.span
          key={selectedCourse.id}
          initial={shouldReduceMotion ? false : { scale: 0.7, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl"
        >
          {hasLoaded ? selectedCourse.flag : "🌍"}
        </motion.span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold">
            {hasLoaded
              ? selectedCourse.language
              : isLoading
                ? t("switcher.loadingCourse")
                : t("switcher.courseUnavailable")}
          </span>

          <span className="mt-0.5 block text-xs text-muted">
            {hasLoaded
              ? `CEFR ${selectedCourse.level} · ${levelName(selectedCourse.level ?? "A1")}`
              : t("switcher.yourLearningPath")}
          </span>
        </span>

        <Sparkles
          size={16}
          aria-hidden="true"
          className="shrink-0 text-amber-500 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
        />

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="shrink-0 text-muted"
        >
          <ChevronDown size={17} aria-hidden="true" />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && hasLoaded && (
          <motion.div
            id="active-course-options"
            variants={dropdownVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            exit={shouldReduceMotion ? undefined : "exit"}
            className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-xl"
            style={{ transformOrigin: "top center" }}
          >
            <p className="mb-2 px-1 text-[10px] font-bold tracking-widest text-muted">
              {t("switcher.chooseCountry")}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {countries.map((option) => {
                const isCurrentCountry = option.id === country.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onChange(getCourseId(option.languageSlug, placedLevels?.[option.languageSlug] ?? "A1"));
                      closeDropdown();
                    }}
                    aria-pressed={isCurrentCountry}
                    className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition ${
                      isCurrentCountry
                        ? "bg-primary/10 text-foreground ring-1 ring-primary/30"
                        : "text-muted hover:bg-background hover:text-foreground"
                    }`}
                  >
                    <span className="text-base" aria-hidden="true">
                      {option.flag}
                    </span>
                    <span className="truncate">{option.language}</span>
                  </button>
                );
              })}
            </div>

            <p className="mb-2 mt-4 px-1 text-[10px] font-bold tracking-widest text-muted">
              {t("switcher.levels", { language: country.language })}
            </p>
            <div
              role="listbox"
              aria-labelledby="active-course-label"
              className="max-h-64 space-y-1 overflow-y-auto"
            >
              {visibleCourses.map((curriculum, index) => {
                const isSelected = curriculum.id === activeCourseId;

                return (
                  <motion.button
                    key={curriculum.id}
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={activeIndex === index ? 0 : -1}
                    variants={shouldReduceMotion ? undefined : optionVariants}
                    whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                    onFocus={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleOptionKeyDown(event, index)}
                    onClick={() => {
                      onChange(curriculum.id);
                      closeDropdown();
                    }}
                    className={`relative flex min-h-12 w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2 text-start transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                      isSelected
                        ? "text-foreground"
                        : "text-muted hover:bg-background hover:text-foreground"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="active-course-background"
                        className="absolute inset-0 rounded-xl bg-primary/10"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 35,
                        }}
                      />
                    )}

                    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-lg">
                      {curriculum.flag}
                    </span>

                    <span className="relative min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        CEFR {curriculum.level} · {levelName(curriculum.level ?? "A1")}
                      </span>
                      <span className="block text-xs text-muted">
                        {curriculum.title}
                      </span>
                    </span>

                    {isSelected && (
                      <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check size={15} strokeWidth={3} aria-hidden="true" />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {placedLevel && (
              <p className="mt-3 px-1 text-[11px] text-muted">
                {t("switcher.placedNotice", {
                  level: placedLevel,
                  language: country.language,
                })}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {isSaving && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2 text-xs text-muted"
            role="status"
          >
            {t("switcher.savingSelection")}
          </motion.p>
        )}

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            id="active-course-error"
            className="mt-2 text-xs text-red-600"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
