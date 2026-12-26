"use client";

import { useState } from "react";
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
import { motion, AnimatePresence } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import { useGermanSpeech } from "@/features/learning/hooks/use-german-speech";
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
  const {
    dueVocabulary,
    isLoading,
    reviewVocabulary,
    totalVocabulary,
    reviewedVocabulary,
  } = useVocabularyReview();
  const { speak, stop, isSupported, isSpeaking } =
    useGermanSpeech();

  const [showAnswer, setShowAnswer] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const currentCard = dueVocabulary[0];

  function handleRating(rating: ReviewRating) {
    if (!currentCard) return;

    stop();
    reviewVocabulary(currentCard.id, rating);
    setSessionReviewed((count) => count + 1);
    setShowAnswer(false);
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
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
            <h1 className="text-3xl font-bold tracking-tight">
              Vocabulary revision
            </h1>
            <p className="mt-2 text-muted">
              Remember what you've learned, one word at a time.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card px-4 py-3">
            <p className="text-xs text-muted">Cards reviewed this session</p>
            <p className="mt-1 text-xl font-bold">{sessionReviewed}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted">
            <BookOpen size={16} />
            Total vocabulary
          </div>
          <p className="mt-2 text-2xl font-bold">{totalVocabulary}</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted">
            <Clock size={16} />
            Due for revision
          </div>
          <p className="mt-2 text-2xl font-bold">{dueVocabulary.length}</p>
        </div>
      </div>

      {currentCard ? (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {dueVocabulary.length} cards remaining
            </span>
            <span className="text-muted">
              {reviewedVocabulary} previously reviewed
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all"
              style={{
                width: `${
                  totalVocabulary > 0
                    ? (sessionReviewed /
                        (sessionReviewed + dueVocabulary.length)) *
                      100
                    : 0
                }%`,
              }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10"
            >
              <div className="mb-10 flex items-center justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  German · A1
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
                  {currentCard.german}
                </h2>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <p className="text-sm text-muted">
                    {currentCard.pronunciation}
                  </p>
                  <button
                    type="button"
                    disabled={!isSupported}
                    onClick={() => speak(currentCard.german)}
                    aria-label={`Listen to ${currentCard.german}`}
                    title={
                      isSupported
                        ? "Listen in German"
                        : "German audio is not supported by this browser"
                    }
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Volume2
                      size={17}
                      className={isSpeaking ? "animate-pulse" : ""}
                    />
                  </button>
                </div>

                {showAnswer && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 border-t border-border pt-6"
                  >
                    <p className="text-2xl font-semibold text-primary">
                      {currentCard.english}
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
                <button
                  onClick={() => setShowAnswer(true)}
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Show answer
                  <ArrowRight size={18} />
                </button>
              ) : (
                <div className="mt-8 space-y-3">
                  <p className="mb-4 text-center text-sm font-medium">
                    How well did you remember?
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {ratings.map((rating) => (
                      <button
                        key={rating.value}
                        onClick={() => handleRating(rating.value)}
                        className={`rounded-xl border bg-background p-3 text-left transition-colors ${rating.className}`}
                      >
                        <p className="font-semibold">{rating.label}</p>
                        <p className="mt-1 text-xs text-muted">
                          {rating.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </>
      ) : (
        <div className="rounded-3xl border border-border bg-card px-6 py-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Check size={30} />
          </div>

          <h2 className="mt-6 text-2xl font-bold">
            You're all caught up!
          </h2>

          <p className="mx-auto mt-3 max-w-md text-muted">
            You've reviewed every vocabulary item currently due. New cards
            will appear here as you continue learning.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Continue learning
              <ArrowRight size={18} />
            </Link>

            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium transition-colors hover:bg-secondary"
            >
              <RotateCcw size={16} />
              Refresh
            </button>
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-border bg-card p-5">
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