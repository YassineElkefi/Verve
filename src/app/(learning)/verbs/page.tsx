"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Info,
  PenLine,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import { BidiText } from "@/components/ui/bidi-text";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  CompletionBadge,
  ConfettiCelebration,
  SuccessBurst,
} from "@/features/learning/components/celebration";
import { getCourseId } from "@/features/learning/data/countries";
import {
  buildVerbPracticeQuestions,
  getAllTensesForLanguage,
  getTensesForLevel,
  getVerbsForLanguage,
  isCorrectConjugation,
  type VerbPracticeQuestion,
} from "@/features/learning/data/verbs";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import type { CefrLevel } from "@/features/learning/types/course";
import { getContentDir, isPureRtlText, isRtlLanguage } from "@/lib/bidi";
import { useCefrLevelName, useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

export default function VerbsPage() {
  const activeCourse = useActiveCourse();
  return (
    <VerbsLab
      key={`${activeCourse.activeCourseId}-${activeCourse.hasLoaded}`}
      activeCourse={activeCourse}
    />
  );
}

function VerbsLab({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { t } = useLocale();
  const levelName = useCefrLevelName();
  const { play } = useSoundEffects();
  const shouldReduceMotion = useReducedMotion();
  const course = activeCourse.course;
  const activeLevel: CefrLevel = course.level ?? "A1";
  const [showAllLevels, setShowAllLevels] = useState(false);

  const tenses = useMemo(
    () =>
      showAllLevels
        ? getAllTensesForLanguage(course.languageCode)
        : getTensesForLevel(course.languageCode, activeLevel),
    [course.languageCode, activeLevel, showAllLevels],
  );
  const verbs = useMemo(
    () => getVerbsForLanguage(course.languageCode),
    [course.languageCode],
  );
  const { speak, isSupported: isSpeechSupported } = useLanguageSpeech(
    course.languageCode,
  );

  const [mode, setMode] = useState<"study" | "practice">("study");
  const [selectedVerbId, setSelectedVerbId] = useState(verbs[0]?.id ?? "");
  const [studyTenseId, setStudyTenseId] = useState(tenses[0]?.id ?? "");

  // Practice drill state (initialized on demand to stay SSR/prerender-safe)
  const [practiceTenseId, setPracticeTenseId] = useState<string>("all");
  const [inputMode, setInputMode] = useState<"choice" | "type">("choice");
  const [questions, setQuestions] = useState<VerbPracticeQuestion[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const selectedVerb =
    verbs.find((item) => item.id === selectedVerbId) ?? verbs[0];
  const activeStudyTense =
    tenses.find((item) => item.id === studyTenseId) ?? tenses[0];
  const currentQuestion = questions[questionIndex];
  const isArabic = isRtlLanguage(course.languageCode);

  function startNewDrill(nextTenseId: string = practiceTenseId) {
    play("tap");
    setPracticeTenseId(nextTenseId);
    setQuestions(buildVerbPracticeQuestions(verbs, tenses, nextTenseId, 10));
    setQuestionIndex(0);
    setTypedAnswer("");
    setSelectedOption(null);
    setResult(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  }

  function submitChoice(option: string) {
    if (!currentQuestion || result !== null) return;
    setSelectedOption(option);
    const isCorrect = isCorrectConjugation(
      option,
      currentQuestion.expected,
      course.languageCode,
    );
    play(isCorrect ? "correct" : "wrong");
    setResult(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
    if (isSpeechSupported) {
      void speak(currentQuestion.expected, course.languageCode);
    }
  }

  function submitTyped() {
    if (!currentQuestion || !typedAnswer.trim() || result !== null) return;
    const isCorrect = isCorrectConjugation(
      typedAnswer,
      currentQuestion.expected,
      course.languageCode,
    );
    play(isCorrect ? "correct" : "wrong");
    setResult(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
    if (isSpeechSupported) {
      void speak(currentQuestion.expected, course.languageCode);
    }
  }

  function nextQuestion() {
    if (questionIndex >= questions.length - 1) {
      play("complete");
      setFinished(true);
      return;
    }
    play("nav");
    setQuestionIndex((idx) => idx + 1);
    setTypedAnswer("");
    setSelectedOption(null);
    setResult(null);
  }

  if (!activeCourse.hasLoaded || !selectedVerb || !activeStudyTense) {
    return (
      <AppShell>
        <div className="mx-auto max-w-6xl space-y-6">
          <ActiveCourseSwitcher
            activeCourseId={activeCourse.activeCourseId}
            isLoading={activeCourse.isLoading}
            hasLoaded={activeCourse.hasLoaded}
            isSaving={activeCourse.isSaving}
            error={activeCourse.error}
            onChange={(courseId) => void activeCourse.selectCourse(courseId)}
          />
          <div className="verve-card p-8 text-center text-sm text-muted">
            {t("vocabulary.loadingSelected")}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
              <PenLine size={15} />
              {t("verbs.tag")} · {activeLevel}
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t("verbs.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              {t("verbs.intro", { language: course.language })} ({activeLevel} ·{" "}
              {levelName(activeLevel)})
            </p>
          </div>

          <div className="inline-flex w-fit rounded-xl border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => {
                play("tap");
                setMode("study");
              }}
              aria-pressed={mode === "study"}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mode === "study"
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <BookOpen size={14} />
              {t("verbs.modeStudy")}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("practice");
                if (questions.length === 0) {
                  startNewDrill(practiceTenseId);
                } else {
                  play("tap");
                }
              }}
              aria-pressed={mode === "practice"}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition ${
                mode === "practice"
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Sparkles size={14} />
              {t("verbs.modePractice")}
            </button>
          </div>
        </header>

        <ActiveCourseSwitcher
          activeCourseId={activeCourse.activeCourseId}
          isLoading={activeCourse.isLoading}
          hasLoaded={activeCourse.hasLoaded}
          isSaving={activeCourse.isSaving}
          error={activeCourse.error}
          onChange={(courseId) => void activeCourse.selectCourse(courseId)}
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="me-1 text-xs font-bold tracking-wider text-muted">
            {t("conversations.tiers")}
          </span>
          {activeCourse.visibleLevels.map((level) => (
            <button
              key={level}
              type="button"
              disabled={activeCourse.isSaving}
              onClick={() => {
                play("tap");
                setShowAllLevels(false);
                void activeCourse.selectCourse(
                  getCourseId(activeCourse.country.languageSlug, level),
                );
              }}
              aria-pressed={!showAllLevels && level === activeLevel}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
                !showAllLevels && level === activeLevel
                  ? "bg-primary text-white shadow-sm"
                  : "border border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {level}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              play("tap");
              setShowAllLevels(true);
            }}
            aria-pressed={showAllLevels}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
              showAllLevels
                ? "bg-primary text-white shadow-sm"
                : "border border-border bg-surface text-muted hover:border-primary/40 hover:text-foreground"
            }`}
          >
            {t("verbs.allTenses")}
          </button>
        </div>

        {mode === "study" ? (
          <div className="grid gap-6 lg:grid-cols-[290px_1fr]">
            <div className="space-y-2.5">
              {verbs.map((verb) => {
                const active = verb.id === selectedVerb.id;
                return (
                  <button
                    key={verb.id}
                    type="button"
                    onClick={() => {
                      play("tap");
                      setSelectedVerbId(verb.id);
                    }}
                    aria-pressed={active}
                    className={`flex w-full items-center justify-between gap-2 rounded-2xl border p-4 text-start transition ${
                      active
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-surface hover:border-primary/35"
                    }`}
                  >
                    <div className="min-w-0">
                      <p
                        dir={getContentDir(verb.infinitive, course.languageCode)}
                        className="text-base font-bold"
                      >
                        {verb.infinitive}
                      </p>
                      <p className="mt-0.5 text-xs text-muted">{verb.meaning}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                        verb.regular
                          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                          : "bg-amber-500/10 text-amber-700 dark:text-amber-300"
                      }`}
                    >
                      {verb.regular ? t("verbs.regular") : t("verbs.irregular")}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.section
              key={`${selectedVerb.id}-${activeStudyTense.id}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="verve-card space-y-6 p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2
                      dir={getContentDir(
                        selectedVerb.infinitive,
                        course.languageCode,
                      )}
                      className="text-2xl font-extrabold"
                    >
                      {selectedVerb.infinitive}
                    </h2>
                    {isSpeechSupported && (
                      <button
                        type="button"
                        onClick={() =>
                          void speak(
                            selectedVerb.infinitive,
                            course.languageCode,
                          )
                        }
                        aria-label={t("vocabulary.listenTo", {
                          term: selectedVerb.infinitive,
                        })}
                        className="rounded-lg p-1.5 text-primary transition hover:bg-primary/10"
                      >
                        <Volume2 size={18} />
                      </button>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted">
                    {selectedVerb.meaning} · {course.language} (
                    {activeStudyTense.level})
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tenses.map((tense) => (
                    <button
                      key={tense.id}
                      type="button"
                      onClick={() => {
                        play("tap");
                        setStudyTenseId(tense.id);
                      }}
                      aria-pressed={activeStudyTense.id === tense.id}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        activeStudyTense.id === tense.id
                          ? "bg-primary text-white shadow-sm"
                          : "border border-border bg-background text-muted hover:text-foreground"
                      }`}
                    >
                      {tense.nativeLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-border bg-background/60 px-4 py-3 text-xs">
                <Info size={15} className="mt-0.5 shrink-0 text-primary" />
                <div>
                  <p className="font-bold text-foreground">
                    {activeStudyTense.nativeLabel} · {activeStudyTense.label}
                  </p>
                  <p className="mt-0.5 leading-5 text-muted">
                    {activeStudyTense.usage}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {(selectedVerb.conjugations[activeStudyTense.id] ?? []).map(
                  (row) => (
                    <div
                      key={`${selectedVerb.id}-${activeStudyTense.id}-${row.pronoun}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background/60 px-4 py-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p
                          dir={getContentDir(row.pronoun, course.languageCode)}
                          className="text-xs font-semibold text-muted"
                        >
                          <BidiText
                            text={row.pronoun}
                            languageCode={course.languageCode}
                          />
                        </p>
                        <p
                          dir={getContentDir(row.form, course.languageCode)}
                          className={`mt-0.5 text-base font-bold text-foreground ${isPureRtlText(row.form, course.languageCode) ? "text-right" : ""}`}
                        >
                          {row.form}
                        </p>
                      </div>
                      {isSpeechSupported && !row.form.includes("(") && (
                        <button
                          type="button"
                          onClick={() =>
                            void speak(row.form, course.languageCode)
                          }
                          aria-label={t("vocabulary.listenTo", {
                            term: row.form,
                          })}
                          className="shrink-0 rounded-lg p-2 text-primary transition hover:bg-primary/10"
                        >
                          <Volume2 size={16} />
                        </button>
                      )}
                    </div>
                  ),
                )}
              </div>

              <div className="rounded-2xl border border-primary/15 bg-primary/5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-primary">
                    {t("verbs.inContext")}
                  </p>
                  {isSpeechSupported && (
                    <button
                      type="button"
                      onClick={() =>
                        void speak(
                          selectedVerb.example.sentence,
                          course.languageCode,
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-primary hover:bg-primary/10"
                    >
                      <Volume2 size={14} />
                      {t("conversations.listen")}
                    </button>
                  )}
                </div>
                <p
                  dir={getContentDir(
                    selectedVerb.example.sentence,
                    course.languageCode,
                  )}
                  className={`mt-1.5 text-sm font-bold ${isPureRtlText(selectedVerb.example.sentence, course.languageCode) ? "text-right leading-7" : ""}`}
                >
                  {selectedVerb.example.sentence}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {selectedVerb.example.translation}
                </p>
              </div>
            </motion.section>
          </div>
        ) : (
          <section className="verve-card relative overflow-hidden p-6 sm:p-8">
            {finished && <ConfettiCelebration />}

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => startNewDrill("all")}
                  aria-pressed={practiceTenseId === "all"}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    practiceTenseId === "all"
                      ? "bg-primary text-white shadow-sm"
                      : "border border-border bg-background text-muted hover:text-foreground"
                  }`}
                >
                  {t("verbs.allTenses")} (
                  {showAllLevels ? "A1–C2" : activeLevel})
                </button>
                {tenses.map((tense) => (
                  <button
                    key={tense.id}
                    type="button"
                    onClick={() => startNewDrill(tense.id)}
                    aria-pressed={practiceTenseId === tense.id}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                      practiceTenseId === tense.id
                        ? "bg-primary text-white shadow-sm"
                        : "border border-border bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {tense.nativeLabel}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    play("tap");
                    setInputMode((m) => (m === "choice" ? "type" : "choice"));
                  }}
                  className="rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
                >
                  {inputMode === "choice"
                    ? t("verbs.switchToType")
                    : t("verbs.switchToChoice")}
                </button>
                {streak > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-600 dark:text-amber-300">
                    <Flame size={13} />
                    {streak}
                  </span>
                )}
              </div>
            </div>

            {finished ? (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 mx-auto max-w-md py-10 text-center"
              >
                <CompletionBadge />
                <h2 className="mt-5 text-xl font-extrabold">
                  {t("verbs.drillComplete")}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {t("verbs.drillScore", {
                    score,
                    total: questions.length,
                    language: `${course.language} ${activeLevel}`,
                  })}
                </p>
                <button
                  type="button"
                  onClick={() => startNewDrill(practiceTenseId)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  <RotateCcw size={15} />
                  {t("verbs.practiceAgain")}
                </button>
              </motion.div>
            ) : currentQuestion ? (
              <div className="relative z-10 mx-auto mt-6 max-w-2xl space-y-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-primary">
                    {t("verbs.questionOf", {
                      current: questionIndex + 1,
                      total: questions.length,
                    })}
                  </span>
                  <span className="font-semibold text-muted">
                    {t("verbs.scoreLabel", { score })}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-background">
                  <motion.div
                    className="h-full rounded-full bg-primary"
                    animate={{
                      width: `${((questionIndex + (result ? 1 : 0)) / questions.length) * 100}%`,
                    }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
                  />
                </div>

                <div className="rounded-2xl border border-border bg-background/60 p-6 text-center">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                    {currentQuestion.tense.nativeLabel} ·{" "}
                    {currentQuestion.tense.label}
                  </span>
                  <h2
                    dir={getContentDir(
                      currentQuestion.verb.infinitive,
                      course.languageCode,
                    )}
                    className="mt-3 text-2xl font-extrabold"
                  >
                    {currentQuestion.verb.infinitive}
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    {currentQuestion.verb.meaning}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-foreground">
                    <BidiText
                      text={t("verbs.conjugateFor", {
                        pronoun: currentQuestion.pronoun,
                      })}
                      languageCode={course.languageCode}
                    />
                  </p>
                </div>

                {inputMode === "choice" ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {currentQuestion.options.map((option) => {
                      const isPicked = selectedOption === option;
                      const isAnswer = option === currentQuestion.expected;
                      let stateClass =
                        "border-border bg-surface hover:border-primary/40";
                      if (result !== null) {
                        if (isAnswer) {
                          stateClass =
                            "border-primary bg-primary/10 text-primary";
                        } else if (isPicked) {
                          stateClass =
                            "border-danger bg-danger/10 text-danger";
                        } else {
                          stateClass = "border-border bg-surface opacity-60";
                        }
                      }
                      return (
                        <button
                          key={option}
                          type="button"
                          dir={getContentDir(option, course.languageCode)}
                          disabled={result !== null}
                          onClick={() => submitChoice(option)}
                          className={`rounded-2xl border px-4 py-4 text-base font-bold transition ${stateClass}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      dir={isArabic ? "rtl" : undefined}
                      value={typedAnswer}
                      disabled={result !== null}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && typedAnswer.trim()) {
                          e.preventDefault();
                          submitTyped();
                        }
                      }}
                      placeholder={t("verbs.typePlaceholder")}
                      className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-base font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-70"
                    />
                    {result === null && (
                      <button
                        type="button"
                        disabled={!typedAnswer.trim()}
                        onClick={submitTyped}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {t("verbs.checkAnswer")}
                        <ArrowRight size={15} className="rtl-flip" />
                      </button>
                    )}
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {result === "correct" && (
                    <motion.div
                      key="correct"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-between gap-3 rounded-xl bg-primary/10 p-4 text-sm text-primary"
                    >
                      <div className="flex items-center gap-3">
                        <SuccessBurst compact />
                        <p className="flex items-center gap-1.5 font-bold">
                          <CheckCircle2 size={16} />
                          <BidiText
                            text={t("verbs.correctFeedback", {
                              answer: currentQuestion.expected,
                            })}
                            languageCode={course.languageCode}
                          />
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={nextQuestion}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white"
                      >
                        {questionIndex === questions.length - 1
                          ? t("verbs.finishDrill")
                          : t("common.continue")}
                        <ArrowRight size={14} className="rtl-flip" />
                      </button>
                    </motion.div>
                  )}

                  {result === "wrong" && (
                    <motion.div
                      key="wrong"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center justify-between gap-3 rounded-xl bg-danger/10 p-4 text-sm text-danger"
                    >
                      <p className="flex items-center gap-2 font-semibold">
                        <XCircle size={16} className="shrink-0" />
                        <BidiText
                          text={t("verbs.wrongFeedback", {
                            answer: currentQuestion.expected,
                          })}
                          languageCode={course.languageCode}
                        />
                      </p>
                      <button
                        type="button"
                        onClick={nextQuestion}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-foreground px-4 py-2 text-xs font-bold text-background"
                      >
                        {questionIndex === questions.length - 1
                          ? t("verbs.finishDrill")
                          : t("common.continue")}
                        <ArrowRight size={14} className="rtl-flip" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : null}
          </section>
        )}
      </div>
    </AppShell>
  );
}
