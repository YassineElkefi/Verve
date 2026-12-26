"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Sparkles } from "lucide-react";
import { registeredCourses } from "@/features/learning/data/course-registry";
import { DEFAULT_ACTIVE_COURSE_ID } from "@/features/settings/lib/preferences-validation";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";

const listVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 420,
      damping: 24,
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
  exit: { opacity: 0, y: -8, scale: 0.95, transition: { duration: 0.12 } },
};

const tileVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.8 },
  show: {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 500, damping: 18 },
  },
  hover: {
    scale: 1.02,
    x: 3,
    transition: { type: "spring" as const, stiffness: 400, damping: 12 },
  },
  tap: { scale: 0.94 },
};

const flagVariants = {
  hover: {
    rotate: [0, -14, 12, -8, 0],
    scale: 1.18,
    transition: { duration: 0.5 },
  },
};

export function useActiveCourse() {
  const { preferences, isLoading, hasLoaded, error, savePreferences } =
    useUserPreferences();
  const [isSaving, setIsSaving] = useState(false);
  const activeCourseId = registeredCourses[preferences.activeCourseId]
    ? preferences.activeCourseId
    : DEFAULT_ACTIVE_COURSE_ID;

  const selectCourse = useCallback(
    async (courseId: string) => {
      if (!registeredCourses[courseId]) {
        return false;
      }

      setIsSaving(true);
      try {
        return await savePreferences({ ...preferences, activeCourseId: courseId });
      } finally {
        setIsSaving(false);
      }
    },
    [preferences, savePreferences],
  );

  return {
    course: registeredCourses[activeCourseId].curriculum,
    activeCourseId,
    isLoading,
    hasLoaded,
    isSaving,
    error,
    selectCourse,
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
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const courses = Object.values(registeredCourses);
  const selectedIndex = Math.max(
    courses.findIndex(({ curriculum }) => curriculum.id === activeCourseId),
    0,
  );

  useEffect(() => {
    if (!isOpen) return;
    setActiveIndex(selectedIndex);
    optionRefs.current[selectedIndex]?.focus();
  }, [isOpen, selectedIndex]);

  useEffect(() => {
    if (!isOpen) return;
    function closeOnOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [isOpen]);

  function moveFocus(index: number) {
    const nextIndex = (index + courses.length) % courses.length;
    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  }

  function handleTriggerKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp" ||
      event.key === "Enter" ||
      event.key === " "
    ) {
      event.preventDefault();
      setActiveIndex(selectedIndex);
      setIsOpen(true);
    }
  }

  function handleOptionKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(index + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      moveFocus(0);
    } else if (event.key === "End") {
      event.preventDefault();
      moveFocus(courses.length - 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-sm"
      onBlur={(event) => {
        const nextTarget = event.relatedTarget;
        if (
          !(nextTarget instanceof Node) ||
          !event.currentTarget.contains(nextTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <label
        id="active-course-label"
        className="mb-2 block text-sm font-semibold"
      >
        Currently studying
      </label>
      <button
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
        className="group flex min-h-14 w-full items-center gap-3 rounded-2xl border border-primary/15 bg-surface px-4 py-3 text-left shadow-sm transition hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-wait disabled:opacity-60"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl">
          {hasLoaded
            ? registeredCourses[activeCourseId].curriculum.flag
            : "🌍"}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold">
            {hasLoaded
              ? registeredCourses[activeCourseId].curriculum.language
              : isLoading
                ? "Loading your course..."
                : "Course unavailable"}
          </span>
          <span className="mt-0.5 block text-xs text-muted">
            {hasLoaded
              ? `CEFR ${registeredCourses[activeCourseId].curriculum.level} · your active course`
              : "Your learning path"}
          </span>
        </span>
        <Sparkles
          size={16}
          aria-hidden="true"
          className="text-amber-500 transition-transform group-hover:rotate-12"
        />
        <ChevronDown
          size={17}
          aria-hidden="true"
          className={`shrink-0 text-muted transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && hasLoaded && (
          <motion.div
            id="active-course-options"
            role="listbox"
            aria-labelledby="active-course-label"
            variants={listVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="show"
            exit={shouldReduceMotion ? undefined : "exit"}
            className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-y-auto overflow-x-hidden rounded-2xl border border-border bg-surface p-2 shadow-xl"
          >
            {courses.map(({ curriculum }, index) => {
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
                  variants={shouldReduceMotion ? undefined : tileVariants}
                  whileHover={shouldReduceMotion ? undefined : "hover"}
                  whileFocus={shouldReduceMotion ? undefined : "hover"}
                  whileTap={shouldReduceMotion ? undefined : "tap"}
                  onKeyDown={(event) => handleOptionKeyDown(event, index)}
                  onClick={() => {
                    onChange(curriculum.id);
                    setIsOpen(false);
                    triggerRef.current?.focus();
                  }}
                  className={`relative flex min-h-14 w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                    isSelected
                      ? "bg-primary/10 text-foreground"
                      : "text-muted hover:bg-background hover:text-foreground"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-course-option"
                      className="absolute inset-0 rounded-xl bg-primary/10"
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.18,
                      }}
                    />
                  )}
                  <motion.span
                    variants={shouldReduceMotion ? undefined : flagVariants}
                    className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-lg"
                  >
                    {curriculum.flag}
                  </motion.span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {curriculum.language}
                    </span>
                    <span className="block text-xs text-muted">
                      CEFR {curriculum.level}
                    </span>
                  </span>
                  {isSelected && (
                    <motion.span
                      initial={shouldReduceMotion ? false : { scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 14,
                        delay: 0.2,
                      }}
                      className="relative text-primary"
                    >
                      <Check size={17} aria-hidden="true" />
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {isSaving && (
        <p className="mt-2 text-xs text-muted" role="status">
          Saving your course selection...
        </p>
      )}
      {error && (
        <p id="active-course-error" className="mt-2 text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}