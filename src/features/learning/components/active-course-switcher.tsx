
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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

import { registeredCourses } from "@/features/learning/data/course-registry";
import { DEFAULT_ACTIVE_COURSE_ID } from "@/features/settings/lib/preferences-validation";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";

const courses = Object.values(registeredCourses);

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
      staggerChildren: 0.045,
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

export function useActiveCourse() {
  const {
    preferences,
    isLoading,
    hasLoaded,
    error,
    savePreferences,
  } = useUserPreferences();

  const [isSaving, setIsSaving] = useState(false);

  const activeCourseId = registeredCourses[preferences.activeCourseId]
    ? preferences.activeCourseId
    : DEFAULT_ACTIVE_COURSE_ID;

  const selectCourse = useCallback(
    async (courseId: string) => {
      if (
        !registeredCourses[courseId] ||
        courseId === activeCourseId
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
    [preferences, savePreferences, activeCourseId],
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

  const selectedIndex = Math.max(
    courses.findIndex(
      ({ curriculum }) => curriculum.id === activeCourseId,
    ),
    0,
  );

  const selectedCourse = courses[selectedIndex].curriculum;

  useEffect(() => {
    if (!isOpen) return;

    setActiveIndex(selectedIndex);

    requestAnimationFrame(() => {
      optionRefs.current[selectedIndex]?.focus();
    });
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
    const nextIndex = (index + courses.length) % courses.length;

    setActiveIndex(nextIndex);
    optionRefs.current[nextIndex]?.focus();
  }

  function handleTriggerKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) {
    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowUp"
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
        moveFocus(courses.length - 1);
        break;

      case "Enter":
      case " ":
        event.preventDefault();
        onChange(courses[index].curriculum.id);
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
        Currently studying
      </label>

      {/* Trigger */}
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
        whileHover={
          shouldReduceMotion || !hasLoaded
            ? undefined
            : { y: -1 }
        }
        whileTap={
          shouldReduceMotion ? undefined : { scale: 0.985 }
        }
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className="group flex min-h-14 w-full items-center gap-3 rounded-2xl border border-primary/15 bg-surface px-4 py-3 text-left shadow-sm transition-colors hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-wait disabled:opacity-60"
      >
        <motion.span
          key={selectedCourse.id}
          initial={
            shouldReduceMotion
              ? false
              : { scale: 0.7, rotate: -12 }
          }
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 15,
          }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xl"
        >
          {hasLoaded ? selectedCourse.flag : "🌍"}
        </motion.span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-bold">
            {hasLoaded
              ? selectedCourse.language
              : isLoading
                ? "Loading your course..."
                : "Course unavailable"}
          </span>

          <span className="mt-0.5 block text-xs text-muted">
            {hasLoaded
              ? `CEFR ${selectedCourse.level} · your active course`
              : "Your learning path"}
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

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && hasLoaded && (
          <motion.div
            id="active-course-options"
            role="listbox"
            aria-labelledby="active-course-label"
            variants={dropdownVariants}
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            exit={shouldReduceMotion ? undefined : "exit"}
            className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-y-auto overflow-x-hidden rounded-2xl border border-border bg-surface p-2 shadow-xl"
            style={{ transformOrigin: "top center" }}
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
                  variants={
                    shouldReduceMotion ? undefined : optionVariants
                  }
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { x: 3, scale: 1.01 }
                  }
                  whileTap={
                    shouldReduceMotion
                      ? undefined
                      : { scale: 0.98 }
                  }
                  onFocus={() => setActiveIndex(index)}
                  onKeyDown={(event) =>
                    handleOptionKeyDown(event, index)
                  }
                  onClick={() => {
                    onChange(curriculum.id);
                    closeDropdown();
                  }}
                  className={`relative flex min-h-14 w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 ${
                    isSelected
                      ? "text-foreground"
                      : "text-muted hover:bg-background hover:text-foreground"
                  }`}
                >
                  {/* Animated selection background */}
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

                  {/* Flag */}
                  <motion.span
                    animate={
                      isSelected && !shouldReduceMotion
                        ? { scale: [1, 1.12, 1] }
                        : { scale: 1 }
                    }
                    transition={{
                      duration: 0.4,
                      ease: "easeOut",
                    }}
                    className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-lg"
                  >
                    {curriculum.flag}
                  </motion.span>

                  {/* Course details */}
                  <span className="relative min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {curriculum.language}
                    </span>

                    <span className="block text-xs text-muted">
                      CEFR {curriculum.level}
                    </span>
                  </span>

                  {/* Selection indicator */}
                  <AnimatePresence mode="wait">
                    {isSelected && (
                      <motion.span
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.5, rotate: -45 }
                        }
                        animate={{
                          opacity: 1,
                          scale: 1,
                          rotate: 0,
                        }}
                        exit={{
                          opacity: 0,
                          scale: 0.5,
                          rotate: 45,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 18,
                        }}
                        className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary"
                      >
                        <Check size={15} strokeWidth={3} aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status */}
      <AnimatePresence mode="wait">
        {isSaving && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2 text-xs text-muted"
            role="status"
          >
            Saving your course selection...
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
