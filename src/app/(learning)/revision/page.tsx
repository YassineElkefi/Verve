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
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import { useVocabularyReview } from "@/features/vocabulary/hooks/use-vocabulary-review";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import { getContentDir, isPureRtlText } from "@/lib/bidi";
import type { ReviewRating } from "@/features/vocabulary/types/review";
import type { VocabularyItem } from "@/features/vocabulary/types/vocabulary";

const ratings: {
  value: ReviewRating;
  labelKey:
    | "revision.rating.again"
    | "revision.rating.hard"
    | "revision.rating.good"
    | "revision.rating.easy";
  descriptionKey:
    | "revision.rating.againHint"
    | "revision.rating.hardHint"
    | "revision.rating.goodHint"
    | "revision.rating.easyHint";
  className: string;
}[] = [
  {
    value: "again",
    labelKey: "revision.rating.again",
    descriptionKey: "revision.rating.againHint",
    className: "border-red-500/20 hover:bg-red-500/10",
  },
  {
    value: "hard",
    labelKey: "revision.rating.hard",
    descriptionKey: "revision.rating.hardHint",
    className: "border-orange-500/20 hover:bg-orange-500/10",
  },
  {
    value: "good",
    labelKey: "revision.rating.good",
    descriptionKey: "revision.rating.goodHint",
    className: "border-emerald-500/20 hover:bg-emerald-500/10",
  },
  {
    value: "easy",
    labelKey: "revision.rating.easy",
    descriptionKey: "revision.rating.easyHint",
    className: "border-blue-500/20 hover:bg-blue-500/10",
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1] as const;

function RevisionCard({
  card,
  language,
  languageCode,
  level,
  isSupported,
  isSpeaking,
  shouldReduceMotion,
  onSpeak,
  onRate,
}: {
  card: VocabularyItem;
  language: string;
  languageCode: string;
  level: string;
  isSupported: boolean;
  isSpeaking: boolean;
  shouldReduceMotion: boolean | null;
  onSpeak: (term: string) => void;
  onRate: (rating: ReviewRating) => void;
}) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <motion.div
      layout={!shouldReduceMotion}
      initial={
        shouldReduceMotion ? false : { opacity: 0, x: 44, scale: 0.97 }
      }
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={
        shouldReduceMotion ? undefined : { opacity: 0, x: -44, scale: 0.97 }
      }
      transition={{
        duration: shouldReduceMotion ? 0 : 0.34,
        ease: SMOOTH_EASE,
      }}
      className="w-full rounded-3xl border border-border bg-surface p-6 shadow-sm sm:p-10"
    >
      <div className="mb-10 flex items-center justify-between">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {language} · {level}
        </span>
        <span className="text-xs capitalize text-muted">
          {card.category.replace("-", " ")}
        </span>
      </div>

      <div className="min-h-52 text-center">
        <p className="text-sm font-medium text-muted">
          {t("revision.translateExpression")}
        </p>

        <h2
          dir={getContentDir(card.term, languageCode)}
          className="mt-8 text-4xl font-bold tracking-tight sm:text-5xl"
        >
          {card.term}
        </h2>

        <div className="mt-4 flex items-center justify-center gap-2">
          <p className="text-sm text-muted">{card.pronunciation}</p>
          <motion.button
            type="button"
            disabled={!isSupported}
            onClick={() => onSpeak(card.term)}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
            aria-label={t("vocabulary.listenTo", {
              term: card.term,
            })}
            title={
              isSupported
                ? t("vocabulary.listenIn", {
                    language,
                  })
                : t("lesson.audioUnsupported", {
                    language,
                  })
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Volume2
              size={17}
              className={isSpeaking ? "animate-pulse" : ""}
            />
          </motion.button>
        </div>

        <AnimatePresence initial={false}>
          {showAnswer && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, height: 0, marginTop: 0 }
              }
              animate={{ opacity: 1, height: "auto", marginTop: 32 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, height: 0, marginTop: 0 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.28,
                ease: SMOOTH_EASE,
              }}
              className="overflow-hidden border-t border-border"
            >
              <div className="pt-6">
                <p className="text-2xl font-semibold text-primary">
                  {card.translation}
                </p>

                <p
                  dir={getContentDir(card.example, languageCode)}
                  className={`mt-5 text-sm text-muted ${isPureRtlText(card.example, languageCode) ? "leading-7" : ""}`}
                >
                  {card.example}
                </p>

                <p className="mt-1 text-sm">{card.exampleTranslation}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!showAnswer ? (
        <motion.button
          type="button"
          onClick={() => {
            play("reveal");
            setShowAnswer(true);
          }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.015 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("revision.showAnswer")}
          <ArrowRight size={18} className="rtl-flip" />
        </motion.button>
      ) : (
        <div className="mt-8 space-y-3">
          <p className="mb-4 text-center text-sm font-medium">
            {t("revision.howWell")}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ratings.map((rating) => (
              <motion.button
                key={rating.value}
                type="button"
                onClick={() => onRate(rating.value)}
                whileHover={
                  shouldReduceMotion ? undefined : { y: -3, scale: 1.02 }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className={`rounded-xl border bg-background p-3 text-start transition-colors ${rating.className}`}
              >
                <p className="font-semibold">{t(rating.labelKey)}</p>
                <p className="mt-1 text-xs text-muted">
                  {t(rating.descriptionKey)}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function RevisionContent({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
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

  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionTotal, setSessionTotal] = useState<number | null>(null);

  const currentCard = dueVocabulary[0];

  function handleRating(rating: ReviewRating) {
    if (!currentCard) return;

    stop();
    play(rating === "again" || rating === "hard" ? "wrong" : "correct");
    setSessionTotal((currentTotal) =>
      currentTotal ?? dueVocabulary.length,
    );
    reviewVocabulary(currentCard.id, rating);
    setSessionReviewed((count) => count + 1);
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
            ? t("revision.loadingVocabulary")
            : activeCourse.isLoading
              ? t("vocabulary.loadingSelected")
              : t("vocabulary.loadErrorHint")}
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
            {t("revision.dashboard")}
          </Link>
          <span>/</span>
          <span className="text-foreground">{t("revision.self")}</span>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-600 dark:text-amber-300">
              <Sparkles size={14} />
              {t("revision.tag")}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              {t("revision.title")}
            </h1>
            <p className="mt-2 text-muted">{t("revision.quickReviews")}</p>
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
              <p className="text-xs text-muted">
                {t("revision.wordsReviewedToday")}
              </p>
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
            {t("revision.totalVocabulary")}
          </div>
          <p className="mt-2 text-2xl font-bold">{totalVocabulary}</p>
        </motion.div>

        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -3 }}
          className="rounded-2xl border border-border bg-surface p-4"
        >
          <div className="flex items-center gap-2 text-sm text-muted">
            <Clock size={16} />
            {t("revision.dueForRevision")}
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
              {t(
                dueVocabulary.length === 1
                  ? "revision.wordToGo"
                  : "revision.wordsToGo",
                { count: dueVocabulary.length },
              )}
            </span>
            <span className="text-muted">
              {t("revision.previouslyReviewed", {
                count: reviewedVocabulary,
              })}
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

          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              <RevisionCard
                key={`${currentCard.id}-${sessionReviewed}`}
                card={currentCard}
                language={course.language}
                languageCode={course.languageCode}
                level={course.level}
                isSupported={isSupported}
                isSpeaking={isSpeaking}
                shouldReduceMotion={shouldReduceMotion}
                onSpeak={(term) => void speak(term)}
                onRate={handleRating}
              />
            </AnimatePresence>
          </div>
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
              ? t("revision.allCaughtUp")
              : t("revision.firstReviewWaiting")}
          </h2>

          <p className="mx-auto mt-3 max-w-md text-muted">
            {totalVocabulary > 0
              ? t("revision.caughtUpHint")
              : t("revision.firstReviewHint", {
                  language: course.language,
                })}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {totalVocabulary > 0
                ? t("revision.continueLearning")
                : t("revision.startLearning")}
              <ArrowRight size={18} className="rtl-flip" />
            </Link>

            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-medium transition-colors hover:bg-surface-elevated"
            >
              <RotateCcw size={16} />
              {t("revision.refresh")}
            </button>
          </div>
        </motion.div>
      )}

      <div className="rounded-2xl border border-border bg-surface p-5">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 shrink-0 text-primary" size={20} />
          <div>
            <p className="font-semibold">{t("revision.howSpacedWorks")}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {t("revision.howSpacedBody")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RevisionPage() {
  const activeCourse = useActiveCourse();
  return (
    <AppShell>
      <RevisionContent
        key={activeCourse.activeCourseId}
        activeCourse={activeCourse}
      />
    </AppShell>
  );
}