"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import type { ReviewRating } from "@/features/vocabulary/types/review";

const ratings: {
  value: ReviewRating;
  label: string;
  description: string;
  className: string;
}[] = [
  {
    value: "again",
    label: "Again",
    description: "I didn't remember",
    className: "border-red-500/20 hover:bg-red-500/10",
  },
  {
    value: "hard",
    label: "Hard",
    description: "It was difficult",
    className: "border-orange-500/20 hover:bg-orange-500/10",
  },
  {
    value: "good",
    label: "Good",
    description: "I remembered",
    className: "border-emerald-500/20 hover:bg-emerald-500/10",
  },
  {
    value: "easy",
    label: "Easy",
    description: "I knew it immediately",
    className: "border-blue-500/20 hover:bg-blue-500/10",
  },
];

function RevisionContent() {
  const activeCourse = useActiveCourse();
  const course = activeCourse.course;
  const shouldReduceMotion = useReducedMotion();
  const {
    dueVocabulary,
    isLoading,
    error,
    reviewVocabulary,
    totalVocabulary,
    reviewedVocabulary,
    reviewedToday,
  } = useVocabularyReview(activeCourse.activeCourseId);
  const { speak, stop, isSupported, isSpeaking } = useLanguageSpeech(
    course.languageCode,
  );

  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionTotal, setSessionTotal] = useState<number | null>(null);

  useEffect(() => {
    stop();
    setShowAnswer(false);
    setSessionReviewed(0);
    setSessionTotal(null);
  }, [activeCourse.activeCourseId, stop]);

  const currentCard = dueVocabulary[0];

  function handleRating(rating: ReviewRating) {
    if (!currentCard) return;

    stop();
    setSessionTotal((currentTotal) =>
      currentTotal ?? dueVocabulary.length,
    );
    reviewVocabulary(currentCard.id, rating);
    setSessionReviewed((count) => count + 1);
    setShowAnswer(false);
  }

  if (!activeCourse.hasLoaded || isLoading) {
    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <ActiveCourseSwitcher
          activeCourseId={activeCourse.activeCourseId}
          isLoading={activeCourse.isLoading}
          hasLoaded={activeCourse.hasLoaded}
          isSaving={activeCourse.isSaving}
          error={activeCourse.error}
          onChange={(courseId) => void activeCourse.selectCourse(courseId)}
        />
        <div className="verve-card p-8 text-center text-sm text-muted" role="status">
          {activeCourse.hasLoaded
            ? "Loading your vocabulary..."
            : activeCourse.isLoading
              ? "Loading your selected language..."
              : "Your selected course could not be loaded. Try refreshing the page."}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
      >
        <div className="mb-3 flex items-center gap-2 text-sm text-muted">
          <Link
            href="/dashboard"
            className="transition-colors hover:text-foreground"
          >
            Dashboard
          </Link>
          <span>/</span>
          <span className="text-foreground">Revision</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-300">
              <Sparkles size={14} />
              YOUR DAILY BRAIN BOOST
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Review &amp; shine
            </h1>
            <p className="mt-2 text-muted">
              A few quick reviews make your new words stick.
            </p>
          </div>

          <ActiveCourseSwitcher
            activeCourseId={activeCourse.activeCourseId}
            isLoading={activeCourse.isLoading}
            hasLoaded={activeCourse.hasLoaded}
            isSaving={activeCourse.isSaving}
            error={activeCourse.error}
            onChange={(courseId) => void activeCourse.selectCourse(courseId)}
          />

          <div className="flex items-center gap-3 rounded-2xl border border-amber-500/15 bg-gradient-to-r from-amber-500/10 to-primary/5 px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300">
              <Sparkles size={19} />
            </div>
            <div>
              <p className="text-xs text-muted">Words reviewed today</p>
              <p className="mt-0.5 text-xl font-extrabold">{reviewedToday}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          className="rounded-2xl border border-border bg-surface p-4"
        >
          <div className="flex items-center gap-2 text-sm text-muted">
            <BookOpen size={16} />
            Total vocabulary
          </div>
          <p className="mt-2 text-2xl font-bold">{totalVocabulary}</p>
        </motion.div>

        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          className="rounded-2xl border border-border bg-surface p-4"
        >
          <div className="flex items-center gap-2 text-sm text-muted">
            <Clock size={16} />
            Due for revision
          </div>
          <p className="mt-2 text-2xl font-bold">{dueVocabulary.length}</p>
        </motion.div>
      </div>

      {currentCard ? (
        <>
          {error && (
            <p role="alert" className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
              {error}
            </p>
          )}
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {dueVocabulary.length} {dueVocabulary.length === 1 ? "word" : "words"} to go
            </span>
            <span className="text-muted">
              {reviewedVocabulary} previously reviewed
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-border">
            <motion.div
              initial={shouldReduceMotion ? false : { width: 0 }}
              animate={{
                width: `${
                  sessionTotal
                    ? Math.min(100, (sessionReviewed / sessionTotal) * 100)
                    : 0
                }%`,
              }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45 }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-300"
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              className="rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-10"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {course.language} · {course.level}
                </span>
                <span className="text-xs capitalize text-muted">
                  {currentCard.category.replace("-", " ")}
                </span>
              </div>

              <div className="min-h-52 text-center">
                <p className="text-sm font-medium text-muted">
                  Translate this expression
                </p>

                <h2 className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl">
                  {currentCard.term}
                </h2>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <p className="text-sm text-muted">
                    {currentCard.pronunciation}
                  </p>
                  <motion.button
                    type="button"
                    disabled={!isSupported}
                    onClick={() => speak(currentCard.term)}
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                    aria-label={`Listen to ${currentCard.term}`}
                    title={
                      isSupported
                        ? `Listen in ${course.language}`
                        : `${course.language} audio is not supported by this browser`
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Volume2
                      size={17}
                      className={isSpeaking ? "animate-pulse" : ""}
                    />
                  </motion.button>
                </div>

                {showAnswer && (
                  <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 border-t border-border pt-6"
                  >
                    <p className="text-2xl font-semibold text-primary">
                      {currentCard.translation}
                    </p>

                    <p className="mt-5 text-sm text-muted">
                      {currentCard.example}
                    </p>

                    <p className="mt-1 text-sm">
                      {currentCard.exampleTranslation}
                    </p>
                  </motion.div>
                )}
              </div>

              {!showAnswer ? (
                <motion.button
                  onClick={() => setShowAnswer(true)}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Show answer
                  <ArrowRight size={18} />
                </motion.button>
              ) : (
                <div className="mt-8 space-y-3">
                  <p className="mb-4 text-center text-sm font-medium">
                    How well did you remember?
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {ratings.map((rating) => (
                      <motion.button
                        key={rating.value}
                        onClick={() => handleRating(rating.value)}
                        whileHover={
                          shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }
                        }
                        whileTap={
                          shouldReduceMotion ? undefined : { scale: 0.97 }
                        }
                        className={`rounded-xl border bg-background p-3 text-left transition-colors ${rating.className}`}
                      >
                        <p className="font-semibold">{rating.label}</p>
                        <p className="mt-1 text-xs text-muted">
                          {rating.description}
                        </p>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-border bg-surface px-6 py-14 text-center"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary"
          >
            <Check size={30} />
          </motion.div>

          <h2 className="mt-6 text-2xl font-bold">
            {totalVocabulary > 0
              ? "You're all caught up!"
              : "Your first review is waiting!"}
          </h2>

          <p className="mx-auto mt-3 max-w-md text-muted">
            {totalVocabulary > 0
              ? "You've reviewed every vocabulary item currently due. New cards will appear here as you continue learning."
              : `Finish your first ${course.language} lesson to unlock vocabulary cards for review.`}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {totalVocabulary > 0 ? "Continue learning" : "Start learning"}
              <ArrowRight size={18} />
            </Link>

            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium transition-colors hover:bg-surface-elevated"
            >
              <RotateCcw size={16} />
              Refresh
            </button>
          </div>
        </motion.div>
      )}

      <div className="rounded-2xl border border-border bg-surface p-5">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 shrink-0 text-primary" size={20} />
          <div>
            <p className="font-semibold">How spaced repetition works</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Words you find difficult return sooner. Words you remember
              easily return after longer intervals. This helps strengthen
              your memory over time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RevisionPage() {
  return (
    <AppShell>
      <RevisionContent />
    </AppShell>
  );
}