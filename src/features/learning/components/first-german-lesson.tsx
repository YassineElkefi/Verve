"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";

const vocabulary = [
  {
    german: "Hallo",
    english: "Hello",
    pronunciation: "HAH-loh",
    example: "Hallo! Wie geht es dir?",
    exampleTranslation: "Hello! How are you?",
  },
  {
    german: "Guten Morgen",
    english: "Good morning",
    pronunciation: "GOO-ten MOR-gen",
    example: "Guten Morgen, Anna!",
    exampleTranslation: "Good morning, Anna!",
  },
  {
    german: "Guten Tag",
    english: "Good day / Hello",
    pronunciation: "GOO-ten TAHK",
    example: "Guten Tag! Wie geht es Ihnen?",
    exampleTranslation: "Hello! How are you? (formal)",
  },
  {
    german: "Guten Abend",
    english: "Good evening",
    pronunciation: "GOO-ten AH-bent",
    example: "Guten Abend!",
    exampleTranslation: "Good evening!",
  },
  {
    german: "Tschüss",
    english: "Bye",
    pronunciation: "CHUESS",
    example: "Tschüss! Bis morgen!",
    exampleTranslation: "Bye! See you tomorrow!",
  },
  {
    german: "Auf Wiedersehen",
    english: "Goodbye (formal)",
    pronunciation: "owf VEE-der-zay-en",
    example: "Auf Wiedersehen, Herr Müller.",
    exampleTranslation: "Goodbye, Mr. Müller.",
  },
];

const questions = [
  {
    prompt: 'What does "Guten Morgen" mean?',
    options: ["Good evening", "Good morning", "Goodbye", "Good night"],
    correct: 1,
    explanation:
      '"Guten Morgen" is used to greet someone in the morning. Remember: Morgen means morning.',
  },
  {
    prompt: 'Which expression means "Goodbye" in a formal situation?',
    options: ["Hallo", "Tschüss", "Auf Wiedersehen", "Guten Tag"],
    correct: 2,
    explanation:
      '"Auf Wiedersehen" is the formal way to say goodbye. "Tschüss" is more casual.',
  },
  {
    prompt: "You meet a friend. What is the most natural greeting?",
    options: ["Auf Wiedersehen", "Hallo", "Guten Abend", "Danke"],
    correct: 1,
    explanation:
      '"Hallo" is a friendly, everyday greeting. It works in most casual situations.',
  },
  {
    prompt: 'Complete the expression: "Guten ____" (Good evening)',
    options: ["Morgen", "Tag", "Abend", "Nacht"],
    correct: 2,
    explanation:
      '"Guten Abend" means good evening. "Gute Nacht" means good night, usually when someone is going to sleep.',
  },
];

type Stage = "learn" | "understand" | "practice" | "complete";

export function FirstGermanLesson() {
  const [stage, setStage] = useState<Stage>("learn");
  const [vocabularyIndex, setVocabularyIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const { completeLesson } = useLearningProgress();

  const currentQuestion = questions[questionIndex];
  const isCorrect = selectedAnswer === currentQuestion.correct;

  const stages: Stage[] = ["learn", "understand", "practice", "complete"];

  const stageLabels = {
    learn: "Learn",
    understand: "Understand",
    practice: "Practice",
    complete: "Complete",
  };

  const progress = ((stages.indexOf(stage) + 1) / stages.length) * 100;

  function checkAnswer() {
    if (selectedAnswer === null || checked) return;

    setChecked(true);
    setAnswers((previous) => [
      ...previous.slice(0, questionIndex),
      selectedAnswer === currentQuestion.correct,
    ]);
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
      setChecked(false);
    } else {
      const score = answers.filter(Boolean).length;
      completeLesson({
        courseId: "german-a1",
        lessonId: "lesson-1",
        score,
        totalQuestions: answers.length,
        xpEarned: score * 10,
      });
      setStage("complete");
    }
  }

  function restartLesson() {
    setStage("learn");
    setVocabularyIndex(0);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setChecked(false);
    setAnswers([]);
  }

  const correctAnswers = answers.filter(Boolean).length;

  return (
    <div className="mx-auto max-w-[900px]">
      {/* Lesson header */}
      <div className="mb-8">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/courses"
            className="flex items-center gap-2 text-sm font-medium text-muted transition hover:text-foreground"
          >
            <ArrowLeft size={17} />
            Back to course
          </Link>

          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            GERMAN A1
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-primary">
              UNIT 1 · FIRST STEPS
            </p>
            <h1 className="mt-1 text-xl font-bold sm:text-2xl">
              Hallo! Greetings and introductions
            </h1>
          </div>

          <span className="hidden text-xs font-medium text-muted sm:block">
            Lesson 1 of 20
          </span>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {stages.map((item, index) => {
                const active = item === stage;
                const completed = stages.indexOf(stage) > index;

                return (
                  <span
                    key={item}
                    className={`rounded-full px-3 py-1.5 text-[10px] font-bold transition ${
                      active
                        ? "bg-primary text-white"
                        : completed
                          ? "bg-primary/10 text-primary"
                          : "bg-background text-muted"
                    }`}
                  >
                    {stageLabels[item]}
                  </span>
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
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {stage === "learn" && (
          <motion.section
            key="learn"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-6"
          >
            <div className="verve-card p-6 sm:p-8">
              <div className="mb-6">
                <span className="text-xs font-bold tracking-wider text-primary">
                  PART 1 · VOCABULARY
                </span>

                <h2 className="mt-2 text-xl font-bold">
                  Let's learn how to greet people!
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted">
                  German greetings change depending on the time of day and
                  whether you're speaking formally or informally.
                </p>
              </div>

              <div className="rounded-2xl bg-background p-6 text-center sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  German expression
                </p>

                <h3 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {vocabulary[vocabularyIndex].german}
                </h3>

                <p className="mt-3 text-lg font-semibold text-primary">
                  {vocabulary[vocabularyIndex].english}
                </p>

                <div className="mx-auto mt-5 w-fit rounded-full border border-border px-4 py-2 text-xs text-muted">
                  Pronunciation: {vocabulary[vocabularyIndex].pronunciation}
                </div>

                <div className="mt-7 border-t border-border pt-5">
                  <p className="text-sm font-medium">
                    {vocabulary[vocabularyIndex].example}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {vocabulary[vocabularyIndex].exampleTranslation}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  disabled={vocabularyIndex === 0}
                  onClick={() => setVocabularyIndex((i) => i - 1)}
                  className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-muted transition hover:bg-background disabled:opacity-30"
                >
                  Previous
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
                    ? "Continue"
                    : "Next"}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.section>
        )}

        {stage === "understand" && (
          <motion.section
            key="understand"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="space-y-5"
          >
            <div className="verve-card p-6 sm:p-8">
              <span className="text-xs font-bold tracking-wider text-primary">
                PART 2 · UNDERSTAND
              </span>

              <h2 className="mt-2 text-xl font-bold">
                When should you use each greeting?
              </h2>

              <p className="mt-2 text-sm leading-6 text-muted">
                There are different ways to greet someone in German. Here's
                when to use them.
              </p>

              <div className="mt-7 space-y-4">
                <Explanation
                  title="Hallo"
                  subtitle="Informal · Any time"
                  description="A friendly and common greeting. Use it with friends, family and people you know."
                  example="Hallo, Anna!"
                />

                <Explanation
                  title="Guten Morgen"
                  subtitle="Morning"
                  description="Used in the morning, generally until around midday."
                  example="Guten Morgen, Herr Müller."
                />

                <Explanation
                  title="Guten Tag"
                  subtitle="Formal · During the day"
                  description="A polite daytime greeting. Especially useful when meeting someone you don't know."
                  example="Guten Tag!"
                />

                <Explanation
                  title="Guten Abend"
                  subtitle="Evening"
                  description="Used to greet someone in the evening."
                  example="Guten Abend, Frau Schmidt."
                />

                <Explanation
                  title="Tschüss / Auf Wiedersehen"
                  subtitle="Goodbye"
                  description="Tschüss is informal. Auf Wiedersehen is more formal."
                  example="Tschüss! Bis bald!"
                />
              </div>

              <div className="mt-7 rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Lightbulb size={17} className="text-amber-500" />
                  Remember this
                </div>

                <p className="mt-2 text-sm leading-6 text-muted">
                  In German, formal greetings often use titles and surnames.
                  For example, "Guten Tag, Herr Müller." With friends, simply
                  saying "Hallo!" is perfectly natural.
                </p>
              </div>

              <button
                onClick={() => setStage("practice")}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
              >
                Start practice
                <ArrowRight size={17} />
              </button>
            </div>
          </motion.section>
        )}

        {stage === "practice" && (
          <motion.section
            key="practice"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="verve-card p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-primary">
                PART 3 · PRACTICE
              </span>

              <span className="text-xs font-semibold text-muted">
                Question {questionIndex + 1} of {questions.length}
              </span>
            </div>

            <div className="mt-7">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Sparkles size={22} />
              </div>

              <h2 className="text-xl font-bold sm:text-2xl">
                {currentQuestion.prompt}
              </h2>

              <p className="mt-2 text-sm text-muted">
                Choose the correct answer.
              </p>
            </div>

            <div className="mt-7 space-y-3">
              {currentQuestion.options.map((option, index) => {
                const selected = selectedAnswer === index;
                const correct = checked && index === currentQuestion.correct;
                const incorrect = checked && selected && !isCorrect;

                return (
                  <button
                    key={option}
                    disabled={checked}
                    onClick={() => setSelectedAnswer(index)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition ${
                      correct
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-600"
                        : incorrect
                          ? "border-red-500 bg-red-500/10 text-red-500"
                          : selected
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/50 hover:bg-background"
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-background text-xs font-bold text-muted">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1">{option}</span>

                    {correct && <Check size={18} />}
                    {incorrect && <X size={18} />}
                  </button>
                );
              })}
            </div>

            {checked && (
              <div
                className={`mt-6 rounded-xl p-4 ${
                  isCorrect ? "bg-emerald-500/10" : "bg-amber-500/10"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 size={18} className="text-emerald-500" />
                      Correct answer!
                    </>
                  ) : (
                    <>
                      <Lightbulb size={18} className="text-amber-500" />
                      Not quite! Let's learn from it.
                    </>
                  )}
                </div>

                <p className="mt-2 text-sm leading-6 text-muted">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
              <button
                onClick={() => {
                  setSelectedAnswer(null);
                  setChecked(false);
                  setQuestionIndex(0);
                  setAnswers([]);
                }}
                className="flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-muted transition hover:bg-background"
              >
                <RotateCcw size={15} />
                Restart practice
              </button>

              {!checked ? (
                <button
                  disabled={selectedAnswer === null}
                  onClick={checkAnswer}
                  className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  {questionIndex === questions.length - 1
                    ? "Finish lesson"
                    : "Next question"}
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </motion.section>
        )}

        {stage === "complete" && (
          <motion.section
            key="complete"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="verve-card px-6 py-12 text-center sm:px-12"
          >
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
              <CheckCircle2 size={40} />
            </div>

            <p className="mt-7 text-xs font-bold tracking-widest text-primary">
              LESSON COMPLETED
            </p>

            <h2 className="mt-3 text-3xl font-extrabold">
              Sehr gut! 🎉
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
              Excellent work! You've taken your first steps into German. You
              now know several everyday greetings and when to use them.
            </p>

            <div className="mx-auto mt-8 grid max-w-sm grid-cols-2 gap-3">
              <div className="rounded-2xl bg-background p-5">
                <p className="text-2xl font-bold text-primary">
                  {correctAnswers}/{questions.length}
                </p>
                <p className="mt-1 text-xs text-muted">Correct answers</p>
              </div>

              <div className="rounded-2xl bg-background p-5">
                <p className="text-2xl font-bold">6</p>
                <p className="mt-1 text-xs text-muted">Expressions learned</p>
              </div>
            </div>

            <div className="mx-auto mt-8 flex max-w-sm flex-col gap-3">
              <Link
                href="/courses"
                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
              >
                Back to course
                <ArrowRight size={17} />
              </Link>

              <button
                onClick={restartLesson}
                className="flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold text-muted transition hover:bg-background"
              >
                <RotateCcw size={16} />
                Practice again
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="mt-6 text-center">
        <p className="text-xs text-muted">
          Take your time. Learning is about understanding, not rushing.
        </p>
      </div>
    </div>
  );
}

function Explanation({
  title,
  subtitle,
  description,
  example,
}: {
  title: string;
  subtitle: string;
  description: string;
  example: string;
}) {
  return (
    <div className="rounded-xl border border-border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-bold">{title}</h3>
        <span className="rounded-full bg-background px-3 py-1 text-[10px] font-semibold text-muted">
          {subtitle}
        </span>
      </div>

      <p className="mt-2 text-sm leading-6 text-muted">{description}</p>

      <p className="mt-3 rounded-lg bg-background px-3 py-2 text-sm font-medium">
        {example}
      </p>
    </div>
  );
}