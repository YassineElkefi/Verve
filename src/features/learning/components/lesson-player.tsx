
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  FileText,
  Headphones,
  Keyboard,
  Lightbulb,
  Link2,
  Mic,
  Puzzle,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
} from "lucide-react";

import {
  CompletionBadge,
  ConfettiCelebration,
  SuccessBurst,
} from "@/features/learning/components/celebration";
import { TypingExercise } from "@/features/learning/components/exercises/typing-exercise";
import {
  WordBankExercise,
  getWordBankValues,
} from "@/features/learning/components/exercises/word-bank-exercise";
import { DictationExercise } from "@/features/learning/components/exercises/dictation-exercise";
import { MatchingExercise } from "@/features/learning/components/exercises/matching-exercise";
import {
  evaluateTypedAnswer,
  isCorrectWordBankAnswer,
} from "@/features/learning/lib/exercise-grading";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import { useSpeechRecognition } from "@/features/learning/hooks/use-german-speech-recognition";
import { useShuffledQuestions } from "../hooks/use-shuffled-questions";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import type { AppLocale } from "@/lib/i18n/locales";
import type { MessageKey } from "@/lib/i18n/dictionary";
import type { LessonContent } from "@/features/learning/types/lesson-content";
import type { VocabularyItem } from "@/features/vocabulary/types/vocabulary";
import {
  localizeLanguageName,
  resolveLocalizedText,
} from "@/features/learning/lib/localize-content";
import { BidiText } from "@/components/ui/bidi-text";
import { getContentDir, isPureRtlText } from "@/lib/bidi";

type Stage = "learn" | "understand" | "practice" | "speak" | "complete";

interface LessonPlayerProps {
  lesson: LessonContent;
  languageName: string;
}

const appLocaleSpeechCode: Record<AppLocale, string> = {
  en: "en-GB",
  fr: "fr-FR",
  ar: "ar-SA",
  es: "es-ES",
};

const stages: Stage[] = [
  "learn",
  "understand",
  "practice",
  "speak",
  "complete",
];

const stageKeys: Record<Stage, "lesson.stage.learn" | "lesson.stage.understand" | "lesson.stage.practice" | "lesson.stage.speak" | "lesson.stage.complete"> = {
  learn: "lesson.stage.learn",
  understand: "lesson.stage.understand",
  practice: "lesson.stage.practice",
  speak: "lesson.stage.speak",
  complete: "lesson.stage.complete",
};

function normalizeSpeech(text: string, languageCode: string) {
  return text
    .toLocaleLowerCase(languageCode)
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .replace(/\s+/g, " ");
}

const TARGET_SCRIPT_MARKERS: Record<string, RegExp> = {
  "de-DE": /[äöüß]/i,
  "es-ES": /[ñáéíóúü¿¡]/i,
  "fr-FR": /[àâçéèêëîïôùûœ]/i,
  "it-IT": /[àèéìíîòóùú]/i,
  "ru-RU": /[а-яё]/i,
};

/** Speak target-language options in the course voice and English glosses in English. */
function getOptionSpeechLanguage(
  option: string,
  lessonLanguageCode: string,
  vocabulary: readonly VocabularyItem[],
): string {
  if (lessonLanguageCode.startsWith("en")) return "en-GB";
  const normalized = option.trim().toLocaleLowerCase(lessonLanguageCode);
  const terms = vocabulary.map((item) =>
    item.term.toLocaleLowerCase(lessonLanguageCode),
  );
  const meanings = vocabulary.map((item) => item.translation.toLocaleLowerCase("en-GB"));
  if (terms.includes(normalized)) return lessonLanguageCode;
  if (meanings.includes(normalized)) return "en-GB";
  if (TARGET_SCRIPT_MARKERS[lessonLanguageCode]?.test(option)) {
    return lessonLanguageCode;
  }
  const termWords = new Set(
    terms.flatMap((term) => term.split(/[^\p{L}]+/u).filter((word) => word.length > 2)),
  );
  const optionWords = normalized.split(/[^\p{L}]+/u);
  if (optionWords.some((word) => word.length > 2 && termWords.has(word))) {
    return lessonLanguageCode;
  }
  return "en-GB";
}

export function LessonPlayer({ lesson, languageName }: LessonPlayerProps) {
  const { locale, t } = useLocale();
  const { play } = useSoundEffects();
  const shouldReduceMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>("learn");
  const [vocabularyIndex, setVocabularyIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [typedAnswer, setTypedAnswer] = useState("");
  const [typingAccentHint, setTypingAccentHint] = useState(false);
  const [selectedWordIndices, setSelectedWordIndices] = useState<number[]>([]);
  const [practiceAttempt, setPracticeAttempt] = useState(0);
  const [checked, setChecked] = useState(false);
  const [checkedResult, setCheckedResult] = useState<boolean | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showSpeakingAnswer, setShowSpeakingAnswer] = useState(false);
  const [showSourceTranslation, setShowSourceTranslation] = useState(false);
  const [practiceSourceToggle, setPracticeSourceToggle] = useState<{
    questionIndex: number;
    open: boolean;
  } | null>(null);
  const localizedLanguageName = localizeLanguageName(t, languageName);

  const { completeLesson } = useLearningProgress();
  const languageCode = lesson.vocabulary[0]?.languageCode ?? "de-DE";
  const {
    speak,
    stop: stopSpeech,
    isSupported,
    isSpeaking,
  } = useLanguageSpeech(languageCode);
  const {
    isSupported: isRecognitionSupported,
    isListening,
    hasResult,
    transcript,
    error: recognitionError,
    start: startRecognition,
    stop: stopRecognition,
    reset: resetRecognition,
  } = useSpeechRecognition(languageCode, locale);

  const vocabulary = lesson.vocabulary;
  const questions = lesson.questions;
  const speakingExercise = lesson.speakingExercise;
  // Randomize answer order on the client once per lesson/attempt so it stays stable while answering.
  const { shuffled: shuffledQuestions, reshuffle } =
    useShuffledQuestions(questions);

  const currentVocabulary = vocabulary[vocabularyIndex];
  const currentEntry = shuffledQuestions[questionIndex];
  const currentQuestion = currentEntry?.question;
  const currentFormat = currentQuestion?.format ?? "multiple-choice";
  const listeningText =
    currentFormat === "multiple-choice" ? currentQuestion?.audioText : undefined;
  const showPracticeSource =
    practiceSourceToggle && practiceSourceToggle.questionIndex === questionIndex
      ? practiceSourceToggle.open
      : currentQuestion?.exerciseType === "comprehension";
  const transcriptMatchesSpeakingAnswer = speakingExercise.expectedAnswers.some(
    (answer) =>
      normalizeSpeech(transcript, languageCode) ===
      normalizeSpeech(answer, languageCode),
  );
  const speakingCorrect =
    hasResult && Boolean(transcript) && transcriptMatchesSpeakingAnswer;

  const localizedSpeakingPrompt = resolveLocalizedText(
    t,
    speakingExercise.prompt,
    speakingExercise.promptKey,
    speakingExercise.promptParams,
  );
  const localizedSpeakingInstruction = t("lesson.speakingInstruction", {
    language: localizedLanguageName,
  });
  const localizedQuestionPrompt = currentQuestion
    ? resolveLocalizedText(
        t,
        currentQuestion.prompt,
        currentQuestion.promptKey,
        currentQuestion.promptParams,
      )
    : "";
  const localizedQuestionExplanation = currentQuestion
    ? resolveLocalizedText(
        t,
        currentQuestion.explanation,
        currentQuestion.explanationKey,
        currentQuestion.explanationParams,
      )
    : "";
  const localizedCompletionMessage = resolveLocalizedText(
    t,
    lesson.completionMessage,
    lesson.completionMessageKey,
    lesson.completionMessageParams,
  );

  const isCorrect =
    checkedResult ??
    (currentFormat === "multiple-choice" &&
      selectedAnswer === currentQuestion?.correct);

  const canCheckAnswer =
    currentFormat === "multiple-choice"
      ? selectedAnswer !== null
      : currentFormat === "typing" || currentFormat === "dictation"
        ? typedAnswer.trim().length > 0
        : currentFormat === "word-bank"
          ? selectedWordIndices.length > 0
          : false;

  const progress = ((stages.indexOf(stage) + 1) / stages.length) * 100;
  const correctAnswers = answers.filter(Boolean).length;
  const [xpDisplay, setXpDisplay] = useState(0);

  const earnedXp = correctAnswers * 10;
  const displayedXp =
    shouldReduceMotion || earnedXp === 0 ? earnedXp : xpDisplay;

  const previousStage = useRef(stage);
  useEffect(() => {
    if (previousStage.current !== stage) {
      previousStage.current = stage;
      if (stage !== "complete") play("nav");
    }
  }, [stage, play]);

  const celebratedTranscript = useRef<string | null>(null);
  useEffect(() => {
    if (!speakingCorrect || celebratedTranscript.current === transcript) return;
    celebratedTranscript.current = transcript;
    play("correct");
  }, [speakingCorrect, transcript, play]);

  useEffect(() => {
    if (stage !== "complete" || shouldReduceMotion || earnedXp === 0) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / 850);
      setXpDisplay(Math.round(earnedXp * (1 - Math.pow(1 - ratio, 3))));
      if (ratio < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [stage, earnedXp, shouldReduceMotion]);

  function resetQuestionInputs() {
    setSelectedAnswer(null);
    setTypedAnswer("");
    setTypingAccentHint(false);
    setSelectedWordIndices([]);
    setChecked(false);
    setCheckedResult(null);
  }

  function recordQuestionResult(correct: boolean) {
    setChecked(true);
    setCheckedResult(correct);
    setAnswers((previous) => [...previous.slice(0, questionIndex), correct]);
  }

  function checkAnswer() {
    if (checked || !currentQuestion) return;

    if (currentFormat === "multiple-choice") {
      if (selectedAnswer === null) return;
      const correct = selectedAnswer === currentQuestion.correct;
      play(correct ? "correct" : "wrong");
      recordQuestionResult(correct);
      return;
    }

    if (currentFormat === "typing" || currentFormat === "dictation") {
      if (!typedAnswer.trim() || !currentQuestion.acceptedAnswers?.length) return;
      const evalLang = currentQuestion.typingLanguageCode ?? languageCode;
      const result = evaluateTypedAnswer(
        typedAnswer,
        currentQuestion.acceptedAnswers,
        evalLang,
      );
      setTypingAccentHint(result.accentHint);
      play(result.isCorrect ? "correct" : "wrong");
      recordQuestionResult(result.isCorrect);
      return;
    }

    if (currentFormat === "word-bank") {
      if (!selectedWordIndices.length || !currentQuestion.wordBankTokens?.length) {
        return;
      }
      const chosenTokens = getWordBankValues(
        currentQuestion.wordBankTokens,
        currentQuestion.wordBankDistractors ?? [],
        selectedWordIndices,
        practiceAttempt,
        true,
      );
      const correct = isCorrectWordBankAnswer(
        chosenTokens,
        currentQuestion.wordBankTokens,
      );
      play(correct ? "correct" : "wrong");
      recordQuestionResult(correct);
    }
  }

  function handleMatchingComplete(perfectMatch: boolean) {
    if (checked) return;
    recordQuestionResult(perfectMatch);
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
      resetQuestionInputs();
      return;
    }

    resetRecognition();
    setStage("speak");
  }

  function finishLesson() {
    play("complete");
    stopSpeech();
    celebratedTranscript.current = null;
    resetRecognition();
    setXpDisplay(0);
    const score = answers.filter(Boolean).length;

    completeLesson({
      courseId: lesson.courseId,
      lessonId: lesson.id,
      score,
      totalQuestions: questions.length,
      xpEarned: score * 10,
    });

    setStage("complete");
  }

  function restartPractice() {
    play("tap");
    reshuffle();
    setPracticeAttempt((current) => current + 1);
    setQuestionIndex(0);
    resetQuestionInputs();
    setAnswers([]);
  }

  function restartLesson() {
    stopSpeech();
    resetRecognition();
    setXpDisplay(0);
    setStage("learn");
    setVocabularyIndex(0);
    setShowSpeakingAnswer(false);
    setShowSourceTranslation(false);
    setPracticeSourceToggle(null);
    restartPractice();
  }

  function handleRecognitionToggle() {
    play("record");
    if (isListening) {
      stopRecognition();
      return;
    }

    celebratedTranscript.current = null;
    stopSpeech();
    startRecognition();
  }

  if (!currentVocabulary || !currentQuestion) {
    return (
      <div className="mx-auto max-w-[900px]">
        <div className="verve-card p-8 text-center">
          <h1 className="text-xl font-bold">
            {t("lesson.contentUnavailable")}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {t("lesson.contentUnavailableBody")}
          </p>
          <Link
            href="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
          >
            {t("lesson.backToCourses")}
            <ArrowRight size={17} className="rtl-flip" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[900px]">
      {/* Lesson header */}
      <div className="mb-8">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/courses"
            className="flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
          >
            <ArrowLeft size={17} className="rtl-flip" />
            {t("lesson.backToCourse")}
          </Link>

          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            {lesson.courseId.toUpperCase()}
          </span>
        </div>

        <div>
          <p className="text-xs font-semibold text-primary">
            {lesson.unitTitle.toUpperCase()}
          </p>
          <h1 className="mt-1 text-xl font-bold sm:text-2xl">
            {lesson.title}
          </h1>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {stages.map((item, index) => {
                const active = item === stage;
                const completed = stages.indexOf(stage) > index;

                return (
                  <motion.span
                    key={item}
                    animate={
                      shouldReduceMotion || !active ? undefined : { scale: 1.04 }
                    }
                    className={`rounded-full px-3 py-1.5 text-[10px] font-bold transition ${
                      active
                        ? "bg-primary text-white"
                        : completed
                          ? "bg-primary/10 text-primary"
                          : "bg-background text-muted"
                    }`}
                  >
                    {t(stageKeys[item])}
                  </motion.span>
                );
              })}
            </div>

            <span className="shrink-0 text-xs font-semibold text-muted">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-background">
            <motion.div
              className="h-full rounded-full bg-primary"
              animate={{ width: `${progress}%` }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* LEARN */}
        {stage === "learn" && (
          <motion.section
            key="learn"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="space-y-6"
          >
            <div className="verve-card p-6 sm:p-8">
              <div className="mb-6">
                <span className="text-xs font-bold tracking-wider text-primary">
                  {t("lesson.partVocabulary")}
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  {t("lesson.learnTitle")}
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {lesson.introduction}
                </p>
              </div>

              <div className="rounded-2xl bg-background p-6 text-center sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  {t("lesson.expression", { language: localizedLanguageName })}
                </p>

                <h3 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {currentVocabulary.term}
                </h3>

                <button
                  type="button"
                  disabled={!isSupported}
                  onClick={() => speak(currentVocabulary.term)}
                  aria-label={t("lesson.listenToTerm", {
                    term: currentVocabulary.term,
                  })}
                  title={
                    isSupported
                      ? t("lesson.listenInLanguage", {
                          language: localizedLanguageName,
                        })
                      : t("lesson.audioUnsupported", {
                          language: localizedLanguageName,
                        })
                  }
                  className="mx-auto mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Volume2
                    size={18}
                    className={isSpeaking ? "animate-pulse" : ""}
                  />
                </button>

                <p className="mt-3 text-lg font-semibold text-primary">
                  {currentVocabulary.translation}
                </p>

                {currentVocabulary.pronunciation && (
                  <div className="mx-auto mt-5 w-fit rounded-full border border-border px-4 py-2 text-xs text-muted">
                    {t("lesson.pronunciation", {
                      pronunciation: currentVocabulary.pronunciation,
                    })}
                  </div>
                )}

                <div className="mt-7 border-t border-border pt-5">
                  <div className="flex items-start justify-center gap-2">
                    <p
                      dir={getContentDir(currentVocabulary.example, languageCode)}
                      className={`text-sm font-medium ${isPureRtlText(currentVocabulary.example, languageCode) ? "leading-7" : ""}`}
                    >
                      {currentVocabulary.example}
                    </p>
                    <button
                      type="button"
                      disabled={!isSupported}
                      onClick={() => speak(currentVocabulary.example)}
                      aria-label={t("lesson.listenToExample")}
                      title={t("lesson.listenToExampleShort")}
                      className="mt-[-2px] shrink-0 rounded-lg p-1.5 text-primary transition hover:bg-primary/10 disabled:opacity-40"
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {currentVocabulary.exampleTranslation}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  disabled={vocabularyIndex === 0}
                  onClick={() => setVocabularyIndex((i) => i - 1)}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-background disabled:opacity-30"
                >
                  {t("common.previous")}
                </button>

                <span className="text-xs font-semibold text-muted">
                  {vocabularyIndex + 1} / {vocabulary.length}
                </span>

                <button
                  onClick={() => {
                    if (vocabularyIndex < vocabulary.length - 1) {
                      setVocabularyIndex((i) => i + 1);
                    } else {
                      setStage("understand");
                    }
                  }}
                  className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90"
                >
                  {vocabularyIndex === vocabulary.length - 1
                    ? t("common.continue")
                    : t("common.next")}
                  <ArrowRight size={16} className="rtl-flip" />
                </button>
              </div>
            </div>
          </motion.section>
        )}

        {/* UNDERSTAND */}
        {stage === "understand" && (
          <motion.section
            key="understand"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="space-y-5"
          >
            <div className="verve-card p-6 sm:p-8">
              <span className="text-xs font-bold tracking-wider text-primary">
                {t("lesson.partUnderstand")}
              </span>

              <h2 className="mt-2 text-xl font-bold">
                {t("lesson.understandTitle")}
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted">
                {t("lesson.understandBody")}
              </p>

              <div className="mt-7 space-y-4">
                {lesson.explanations.map((explanation, index) => (
                  <div
                    key={`${explanation.title}-${index}`}
                    className="rounded-xl border border-border p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold">
                        {resolveLocalizedText(
                          t,
                          explanation.title,
                          explanation.titleKey,
                          explanation.titleParams,
                        )}
                      </h3>
                      <span className="rounded-full bg-background px-3 py-1 text-[10px] font-semibold text-muted">
                        {resolveLocalizedText(
                          t,
                          explanation.subtitle,
                          explanation.subtitleKey,
                          explanation.subtitleParams,
                        )}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-muted">
                      {resolveLocalizedText(
                        t,
                        explanation.description,
                        explanation.descriptionKey,
                        explanation.descriptionParams,
                      )}
                    </p>

                    <p
                      dir={getContentDir(explanation.example, languageCode)}
                      className={`mt-3 rounded-lg bg-background px-3 py-2 text-sm font-medium ${isPureRtlText(explanation.example, languageCode) ? "text-right leading-7" : ""}`}
                    >
                      <BidiText
                        text={explanation.example}
                        languageCode={languageCode}
                      />
                    </p>
                  </div>
                ))}
              </div>

              {lesson.authenticMaterial && (
                <div className="mt-7 rounded-2xl border border-primary/20 bg-primary/[0.04] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-primary">
                      <FileText size={15} />
                      <span>{t("lesson.authentic.tag")}</span>
                    </div>
                    <span className="rounded-full bg-surface px-3 py-1 text-[10px] font-semibold text-muted">
                      {t(
                        `lesson.authentic.kind.${lesson.authenticMaterial.kind}` as MessageKey,
                      )}{" "}
                      · {lesson.authenticMaterial.sourceLabel}
                    </span>
                  </div>

                  <h3
                    dir={getContentDir(lesson.authenticMaterial.title, languageCode)}
                    className={`mt-3 text-base font-bold ${isPureRtlText(lesson.authenticMaterial.title, languageCode) ? "text-right leading-7" : ""}`}
                  >
                    {lesson.authenticMaterial.title}
                  </h3>

                  <p
                    dir={getContentDir(lesson.authenticMaterial.body, languageCode)}
                    className={`mt-2 whitespace-pre-line text-sm ${isPureRtlText(lesson.authenticMaterial.body, languageCode) ? "text-right leading-8 [unicode-bidi:plaintext]" : "leading-7"}`}
                  >
                    {lesson.authenticMaterial.body}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={!isSupported}
                      onClick={() => speak(lesson.authenticMaterial!.body)}
                      className="inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-surface px-3.5 py-2 text-xs font-bold text-primary transition hover:bg-primary/10 disabled:opacity-40"
                    >
                      <Volume2
                        size={15}
                        className={isSpeaking ? "animate-pulse" : ""}
                      />
                      {t("lesson.authentic.listen")}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setShowSourceTranslation((visible) => !visible)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <Eye size={14} />
                      {showSourceTranslation
                        ? t("lesson.authentic.hideTranslation")
                        : t("lesson.authentic.showTranslation")}
                    </button>
                  </div>

                  {showSourceTranslation && (
                    <p className="mt-3 rounded-xl bg-surface p-3 text-xs leading-6 text-muted">
                      {lesson.authenticMaterial.translation}
                    </p>
                  )}

                  {lesson.authenticMaterial.registerNote && (
                    <div className="mt-3 rounded-xl border border-border bg-surface/80 p-3 text-xs leading-5 text-muted">
                      <span className="font-bold text-foreground">
                        {t("lesson.authentic.registerNote")}:{" "}
                      </span>
                      {lesson.authenticMaterial.registerNote}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-7 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Lightbulb size={17} className="text-amber-500" />
                  {t("lesson.rememberThis")}
                </div>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {lesson.reminder}
                </p>
              </div>

              <button
                onClick={() => setStage("practice")}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
              >
                {t("lesson.startPractice")}
                <ArrowRight size={17} className="rtl-flip" />
              </button>
            </div>
          </motion.section>
        )}

        {/* PRACTICE */}
        {stage === "practice" && (
          <motion.section
            key="practice"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="verve-card p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-primary">
                {t("lesson.partPractice")}
              </span>

              <span className="text-xs font-semibold text-muted">
                {t("lesson.questionOf", {
                  current: questionIndex + 1,
                  total: questions.length,
                })}
              </span>
            </div>

            <div className="mt-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {currentFormat === "typing" ? (
                      <Keyboard size={22} />
                    ) : currentFormat === "word-bank" ? (
                      <Puzzle size={22} />
                    ) : currentFormat === "dictation" ? (
                      <Headphones size={22} />
                    ) : currentFormat === "matching" ? (
                      <Link2 size={22} />
                    ) : (
                      <Sparkles size={22} />
                    )}
                  </div>
                  {currentQuestion.exerciseType ? (
                    <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                      {t(
                        `lesson.exerciseType.${currentQuestion.exerciseType}` as MessageKey,
                      )}
                    </span>
                  ) : (
                    currentFormat !== "multiple-choice" && (
                      <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">
                        {t(`lesson.format.${currentFormat}` as MessageKey)}
                      </span>
                    )
                  )}
                </div>

                {lesson.authenticMaterial && (
                  <button
                    type="button"
                    onClick={() =>
                      setPracticeSourceToggle({
                        questionIndex,
                        open: !showPracticeSource,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary/5"
                  >
                    <FileText size={14} />
                    {showPracticeSource
                      ? t("lesson.authentic.hideSource")
                      : t("lesson.authentic.viewSource")}
                  </button>
                )}
              </div>

              {lesson.authenticMaterial && showPracticeSource && (
                <div className="mb-5 rounded-xl border border-primary/20 bg-primary/[0.04] p-4 text-sm leading-6">
                  <p
                    dir={getContentDir(lesson.authenticMaterial.title, languageCode)}
                    className={`text-[11px] font-bold text-primary ${isPureRtlText(lesson.authenticMaterial.title, languageCode) ? "text-right" : ""}`}
                  >
                    {lesson.authenticMaterial.title} ·{" "}
                    {lesson.authenticMaterial.sourceLabel}
                  </p>
                  <p
                    dir={getContentDir(lesson.authenticMaterial.body, languageCode)}
                    className={`mt-1.5 whitespace-pre-line ${isPureRtlText(lesson.authenticMaterial.body, languageCode) ? "text-right leading-8 [unicode-bidi:plaintext]" : ""}`}
                  >
                    {lesson.authenticMaterial.body}
                  </p>
                </div>
              )}

              <h2 className="text-xl font-bold sm:text-2xl">
                <BidiText
                  text={localizedQuestionPrompt}
                  languageCode={languageCode}
                />
              </h2>

              <p className="mt-2 text-sm text-muted">
                {currentFormat === "typing"
                  ? t("lesson.typing.instruction")
                  : currentFormat === "word-bank"
                    ? t("lesson.wordBank.instruction")
                    : currentFormat === "dictation"
                      ? t("lesson.dictation.instruction")
                      : currentFormat === "matching"
                        ? t("lesson.matching.instruction")
                        : listeningText
                          ? t("lesson.listenAndChoose")
                          : t("lesson.chooseAnswer")}
              </p>

              {listeningText && (
                <div className="mt-5 flex flex-col items-center rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center">
                  <span className="text-xs font-bold tracking-wider text-primary">
                    {t("lesson.listeningPractice")}
                  </span>
                  <button
                    type="button"
                    disabled={!isSupported}
                    onClick={() => speak(listeningText)}
                    aria-label={
                      isSpeaking
                        ? t("lesson.replayAudio", {
                            language: localizedLanguageName,
                          })
                        : t("lesson.listenToAudio", {
                            language: localizedLanguageName,
                          })
                    }
                    title={
                      isSupported
                        ? t("lesson.playAudio", {
                            language: localizedLanguageName,
                          })
                        : t("lesson.audioUnavailable")
                    }
                    className="mt-3 flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Volume2
                      size={18}
                      className={isSpeaking ? "animate-pulse" : ""}
                    />
                    {isSpeaking
                      ? t("lesson.replayButton")
                      : t("lesson.playButton")}
                  </button>
                  {!isSupported && (
                    <p className="mt-2 text-xs text-muted">
                      {t("lesson.audioUnavailable")}
                    </p>
                  )}
                </div>
              )}
            </div>

            {currentFormat === "multiple-choice" && (
              <div className="mt-7 space-y-3">
                {currentEntry.options.map((option, index) => {
                  const originalIndex = currentEntry.originalIndices[index];
                  const selected = selectedAnswer === originalIndex;
                  const correct =
                    checked && originalIndex === currentQuestion.correct;
                  const incorrect = checked && selected && !isCorrect;

                  return (
                    <motion.button
                      key={option}
                      type="button"
                      disabled={checked}
                      onClick={() => {
                        play("tap");
                        setSelectedAnswer(originalIndex);
                        if (isSupported) {
                          void speak(
                            option,
                            getOptionSpeechLanguage(option, languageCode, vocabulary),
                          );
                        }
                      }}
                      whileHover={
                        shouldReduceMotion || checked ? undefined : { x: 3 }
                      }
                      whileTap={
                        shouldReduceMotion || checked ? undefined : { scale: 0.99 }
                      }
                      animate={
                        shouldReduceMotion || !incorrect
                          ? undefined
                          : { x: [0, -6, 5, -3, 0] }
                      }
                      transition={{ duration: 0.35 }}
                      aria-label={t("lesson.option", {
                        letter: String.fromCharCode(65 + index),
                        option,
                      })}
                      className={`flex w-full items-center gap-3 rounded-xl border p-4 text-start text-sm font-semibold transition ${
                        correct
                          ? "border-emerald-500 bg-emerald-500/10 text-emerald-600"
                          : incorrect
                            ? "border-red-500 bg-red-500/10 text-red-500"
                            : selected
                              ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                              : "border-border hover:border-primary/50 hover:bg-background"
                      }`}
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background text-xs font-bold text-muted">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span
                        dir={getContentDir(option, languageCode)}
                        className={`flex-1 ${isPureRtlText(option, languageCode) ? "text-right leading-7" : ""}`}
                      >
                        <BidiText text={option} languageCode={languageCode} />
                      </span>

                      {selected && !checked && (
                        <Volume2
                          size={16}
                          className={`shrink-0 text-primary ${isSpeaking ? "animate-pulse" : ""}`}
                          aria-hidden="true"
                        />
                      )}
                      {correct && <Check size={18} />}
                      {incorrect && <X size={18} />}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {currentFormat === "typing" && (
              <TypingExercise
                key={`typing-${questionIndex}-${practiceAttempt}`}
                value={typedAnswer}
                onChange={setTypedAnswer}
                onSubmit={checkAnswer}
                checked={checked}
                isCorrect={isCorrect}
                accentHint={typingAccentHint}
                expectedAnswer={currentQuestion.acceptedAnswers?.[0] ?? ""}
                hint={currentQuestion.hint}
                languageCode={currentQuestion.typingLanguageCode ?? languageCode}
                localizedLanguageName={localizedLanguageName}
                isSpeechSupported={isSupported}
                isSpeaking={isSpeaking}
                onSpeak={(text, lang) => void speak(text, lang)}
              />
            )}

            {currentFormat === "dictation" && (
              <DictationExercise
                key={`dictation-${questionIndex}-${practiceAttempt}`}
                audioText={currentQuestion.audioText ?? ""}
                value={typedAnswer}
                onChange={setTypedAnswer}
                onSubmit={checkAnswer}
                checked={checked}
                isCorrect={isCorrect}
                accentHint={typingAccentHint}
                expectedAnswer={
                  currentQuestion.acceptedAnswers?.[0] ??
                  currentQuestion.audioText ??
                  ""
                }
                hint={currentQuestion.hint}
                languageCode={currentQuestion.typingLanguageCode ?? languageCode}
                localizedLanguageName={localizedLanguageName}
                isSpeechSupported={isSupported}
                isSpeaking={isSpeaking}
                onSpeak={(text, lang, options) => void speak(text, lang, options)}
              />
            )}

            {currentFormat === "word-bank" && (
              <WordBankExercise
                key={`word-bank-${questionIndex}-${practiceAttempt}`}
                tokens={currentQuestion.wordBankTokens ?? []}
                distractors={currentQuestion.wordBankDistractors ?? []}
                selectedIndices={selectedWordIndices}
                onChangeSelected={setSelectedWordIndices}
                checked={checked}
                isCorrect={isCorrect}
                languageCode={
                  currentQuestion.wordBankLanguageCode ?? languageCode
                }
                attempt={practiceAttempt}
                isSpeechSupported={isSupported}
                isSpeaking={isSpeaking}
                onSpeak={(text, lang) => void speak(text, lang)}
              />
            )}

            {currentFormat === "matching" && (
              <MatchingExercise
                key={`matching-${questionIndex}-${practiceAttempt}`}
                pairs={currentQuestion.pairs ?? []}
                languageCode={languageCode}
                attempt={practiceAttempt}
                checked={checked}
                onComplete={handleMatchingComplete}
                isSpeechSupported={isSupported}
                onSpeak={(text, lang) => void speak(text, lang)}
              />
            )}

            {checked && (
              <motion.div
                key={isCorrect ? "correct" : "incorrect"}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 8, scale: isCorrect ? 0.97 : 1 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 26 }}
                className={`mt-6 flex items-start gap-3 rounded-xl p-4 ${
                  isCorrect ? "bg-emerald-500/10" : "bg-amber-500/10"
                }`}
              >
                {isCorrect && <SuccessBurst compact />}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        {t("lesson.correctAnswer")}
                      </>
                    ) : (
                      <>
                        <Lightbulb size={18} className="text-amber-500" />
                        {t("lesson.notQuite")}
                      </>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    <BidiText
                      text={localizedQuestionExplanation}
                      languageCode={languageCode}
                    />
                  </p>
                </div>
              </motion.div>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <button
                onClick={restartPractice}
                className="flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted transition hover:bg-background"
              >
                <RotateCcw size={15} />
                {t("lesson.restartPractice")}
              </button>

              {!checked ? (
                currentFormat !== "matching" && (
                  <button
                    disabled={!canCheckAnswer}
                    onClick={checkAnswer}
                    className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t("lesson.checkAnswer")}
                  </button>
                )
              ) : (
                <button
                  onClick={nextQuestion}
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  {questionIndex === questions.length - 1
                    ? t("lesson.continueToSpeaking")
                    : t("lesson.nextQuestion")}
                  <ArrowRight size={16} className="rtl-flip" />
                </button>
              )}
            </div>
          </motion.section>
        )}

        {/* SPEAK */}
        {stage === "speak" && (
          <motion.section
            key="speak"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="verve-card p-6 sm:p-8"
          >
            <span className="text-xs font-bold tracking-wider text-primary">
              {t("lesson.partSpeaking")}
            </span>

            <h2 className="mt-2 text-xl font-bold">
              {t("lesson.yourTurn", { language: localizedLanguageName })}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {t("lesson.speakingIntro")}
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              {t("lesson.speakingPrivacy")}
            </p>

            <div className="mt-7 rounded-2xl bg-background p-6 text-center sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                {t("lesson.speakingTask")}
              </p>
              <p className="mt-3 text-xl font-bold">{localizedSpeakingPrompt}</p>
              <p className="mt-2 text-sm text-muted">
                {localizedSpeakingInstruction}
              </p>
              <button
                type="button"
                disabled={!isSupported}
                onClick={() =>
                  speak(localizedSpeakingPrompt, appLocaleSpeechCode[locale])
                }
                aria-label={t("lesson.listenToTask")}
                className="mx-auto mt-4 inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40"
                title={
                  isSupported
                    ? t("lesson.listenToTask")
                    : t("lesson.audioUnavailable")
                }
              >
                <Volume2
                  size={17}
                  className={isSpeaking ? "animate-pulse" : ""}
                />
                {t("lesson.listenToTask")}
              </button>
            </div>

            {isRecognitionSupported ? (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={handleRecognitionToggle}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition hover:opacity-90 ${
                    isListening ? "bg-red-500" : "bg-primary"
                  }`}
                  aria-live="polite"
                >
                  {isListening ? <Square size={17} /> : <Mic size={18} />}
                  {isListening
                    ? t("lesson.stopRecording")
                    : t("lesson.recordAnswer")}
                </button>
                {isListening && (
                  <p className="mt-2 text-sm font-medium text-primary">
                    {t("lesson.listeningSpeak", {
                      language: localizedLanguageName,
                    })}
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm leading-6 text-muted">
                {t("lesson.recognitionUnavailable")}
              </div>
            )}

            {recognitionError && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-red-500/10 p-4 text-sm leading-6 text-red-600 dark:text-red-300"
              >
                {recognitionError}
              </p>
            )}

            {speakingCorrect && (
              <motion.div
                role="status"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-500/10 p-4 text-emerald-600 dark:text-emerald-300"
              >
                <SuccessBurst compact />
                <CheckCircle2 size={20} className="shrink-0" />
                <p className="text-sm font-bold">{t("lesson.speakingCorrect")}</p>
              </motion.div>
            )}

            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  play("reveal");
                  setShowSpeakingAnswer((visible) => !visible);
                }}
                className="inline-flex items-center gap-2 rounded-lg px-1 py-2 text-sm font-semibold text-primary hover:underline"
              >
                <Eye size={16} />
                {showSpeakingAnswer
                  ? t("lesson.hideExpected")
                  : t("lesson.showExpected")}
              </button>
              {showSpeakingAnswer && (
                <div className="mt-2 rounded-xl border border-border p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {t("lesson.speakingExpectedAnswers", {
                      language: localizedLanguageName,
                    })}
                  </p>
                  <ul className="mt-2 space-y-2 text-lg font-bold">
                    {speakingExercise.expectedAnswers.map((answer) => (
                      <li
                        key={answer}
                        dir={getContentDir(answer, languageCode)}
                        className={isPureRtlText(answer, languageCode) ? "text-right" : ""}
                      >
                        {answer}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={finishLesson}
                className="rounded-xl border border-border px-5 py-3 text-sm font-semibold text-muted transition hover:bg-background"
              >
                {t("lesson.skipSpeaking")}
              </button>
              <button
                type="button"
                onClick={finishLesson}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                {t("lesson.finishLesson")}
                <ArrowRight size={16} className="rtl-flip" />
              </button>
            </div>
          </motion.section>
        )}

        {/* COMPLETE */}
        {stage === "complete" && (
          <motion.section
            key="complete"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
            className="verve-card relative overflow-hidden px-6 py-12 text-center sm:px-12"
          >
            <ConfettiCelebration />

            <div className="relative z-10">
              <CompletionBadge />

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-7 text-xs font-bold tracking-widest text-primary"
              >
                {t("lesson.completed")}
              </motion.p>

              <motion.h2
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.2 }}
                className="mt-3 text-3xl font-extrabold"
              >
                {t("lesson.cheer")}
              </motion.h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
                {localizedCompletionMessage}
              </p>

              <div className="mx-auto mt-8 grid max-w-lg grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    label: t("lesson.correctAnswersStat"),
                    value: `${correctAnswers}/${questions.length}`,
                    className: "bg-background",
                    valueClassName: "text-2xl font-bold text-primary",
                  },
                  {
                    label: t("lesson.expressionsStat"),
                    value: `${vocabulary.length}`,
                    className: "bg-background",
                    valueClassName: "text-2xl font-bold",
                  },
                  {
                    label: t("lesson.earnedXpStat"),
                    value: `+${displayedXp} XP`,
                    className: "border border-amber-500/15 bg-amber-500/5",
                    valueClassName:
                      "text-2xl font-extrabold text-amber-600 dark:text-amber-300",
                  },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                      delay: 0.25 + index * 0.08,
                    }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    className={`rounded-2xl p-5 ${stat.className}`}
                  >
                    <p className={stat.valueClassName}>{stat.value}</p>
                    <p className="mt-1 text-xs text-muted">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mx-auto mt-8 flex max-w-sm flex-col gap-3"
              >
                <Link
                  href="/courses"
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
                >
                  {t("lesson.backToCourse")}
                  <ArrowRight size={17} className="rtl-flip" />
                </Link>

                <button
                  onClick={restartLesson}
                  className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold text-muted transition hover:bg-background"
                >
                  <RotateCcw size={16} />
                  {t("lesson.practiceAgain")}
                </button>
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="mt-6 text-center">
        <p className="text-xs text-muted">
          {t("lesson.footer")}
        </p>
      </div>
    </div>
  );
}
