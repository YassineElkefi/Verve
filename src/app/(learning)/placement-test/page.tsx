"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  evaluateCoursePlacement,
  getCoursePlacementQuestions,
} from "@/features/learning/data/course-placement-tests";
import {
  type PlacementAnswers,
  type PlacementResult,
} from "@/features/learning/data/placement-test";
import { requestJson } from "@/lib/api-client";

export default function PlacementTestPage() {
  const activeCourse = useActiveCourse();
  return (
    <PlacementTestSession
      key={activeCourse.activeCourseId}
      activeCourse={activeCourse}
    />
  );
}

function PlacementTestSession({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const course = activeCourse.course;
  const questions = getCoursePlacementQuestions(activeCourse.activeCourseId) ?? [];
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<PlacementAnswers>({});
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const question = questions[questionIndex];

  async function saveResult(testAnswers: PlacementAnswers) {
    setIsSaving(true);
    setSaveError(null);
    try {
      await requestJson<{ result: PlacementResult }>(
        "/api/user/placement-test",
        {
          method: "POST",
          body: JSON.stringify({
            courseId: activeCourse.activeCourseId,
            answers: testAnswers,
          }),
        },
      );
      setIsSaved(true);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Your placement result could not be saved.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  function nextQuestion() {
    if (!question || selectedAnswer === null) return;

    const nextAnswers = { ...answers, [question.id]: selectedAnswer };
    setAnswers(nextAnswers);

    if (questionIndex === questions.length - 1) {
      setResult(evaluateCoursePlacement(activeCourse.activeCourseId, nextAnswers));
      void saveResult(nextAnswers);
      return;
    }

    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  }

  function restart() {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers({});
    setResult(null);
    setIsSaved(false);
    setSaveError(null);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-3xl space-y-8">
        <header>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Back to courses
          </Link>
          <div className="mb-3 mt-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <ClipboardCheck size={15} />
            PLACEMENT TEST
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Find your {course.language} level
          </h1>
          <p className="mt-2 text-sm text-muted">
            {course.id === "german-a1"
              ? "Answer 24 short questions across grammar, vocabulary, reading and everyday language."
              : `Check your familiarity with ${course.language} A1 using questions from your course lessons. Higher levels are not assessed yet.`}
          </p>
        </header>

        <ActiveCourseSwitcher
          activeCourseId={activeCourse.activeCourseId}
          isLoading={activeCourse.isLoading}
          hasLoaded={activeCourse.hasLoaded}
          isSaving={activeCourse.isSaving}
          error={activeCourse.error}
          onChange={(courseId) => void activeCourse.selectCourse(courseId)}
        />

        {!activeCourse.hasLoaded ? (
          <div className="verve-card p-8 text-center text-sm text-muted" role="status">
            {activeCourse.isLoading
              ? "Loading your selected language..."
              : "Your selected course could not be loaded. Try refreshing the page."}
          </div>
        ) : result ? (
          <section className="verve-card p-6 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 size={32} />
            </div>
            <p className="mt-5 text-xs font-bold tracking-widest text-primary">
              {course.id === "german-a1"
                ? "YOUR ESTIMATED LEVEL"
                : "YOUR A1 COURSE CHECK"}
            </p>
            <p className="mt-2 text-5xl font-extrabold">{result.level}</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
              You answered {result.correct} of {result.total} questions
              correctly.{" "}
              {course.id === "german-a1"
                ? "Level estimates require at least 3 of 4 correct at each preceding level. This is a starting estimate, not an official certification."
                : `This check covers ${course.language} A1 course content only. It does not estimate levels above A1.`}
            </p>

            <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-3">
              {result.scores.map(({ level, correct, total }) => (
                <div
                  key={level}
                  className="rounded-xl border border-border bg-background p-3"
                >
                  <p className="text-xs font-bold">CEFR {level}</p>
                  <p className="mt-1 text-xs text-muted">
                    {correct}/{total} correct
                  </p>
                </div>
              ))}
            </div>

            {isSaving && (
              <p role="status" className="mt-5 text-sm text-muted">
                Saving your result to your account...
              </p>
            )}
            {isSaved && (
              <p role="status" className="mt-5 text-sm font-semibold text-primary">
                Your placement result is saved to your account.
              </p>
            )}
            {saveError && (
              <div role="alert" className="mt-5 rounded-xl bg-danger/10 p-4 text-sm text-danger">
                <p>{saveError}</p>
                <button
                  type="button"
                  onClick={() => void saveResult(answers)}
                  disabled={isSaving}
                  className="mt-2 font-bold underline disabled:opacity-60"
                >
                  Try saving again
                </button>
              </div>
            )}

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/courses"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
              >
                Return to courses
                <ArrowRight size={16} />
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold"
              >
                <RotateCcw size={16} />
                Retake test
              </button>
            </div>
          </section>
        ) : question ? (
          <section className="verve-card p-5 sm:p-8">
            <div className="mb-6 flex items-center justify-between text-xs">
              <span className="font-bold text-primary">
                Question {questionIndex + 1} of {questions.length}
              </span>
              <span className="text-muted">
                CEFR {question.band} · {question.skill.replace("-", " ")}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-background">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${((questionIndex + 1) / questions.length) * 100}%`,
                }}
              />
            </div>

            <h2 className="mt-8 text-lg font-bold">{question.prompt}</h2>
            {question.context && (
              <p className="mt-3 rounded-xl bg-background px-4 py-3 text-sm font-medium text-muted">
                {question.context}
              </p>
            )}

            <div className="mt-6 grid gap-3">
              {question.options.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSelectedAnswer(index)}
                  aria-pressed={selectedAnswer === index}
                  className={`min-h-12 rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                    selectedAnswer === index
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/40 hover:bg-background"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={nextQuestion}
              disabled={selectedAnswer === null}
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {questionIndex === questions.length - 1
                ? "See result"
                : "Continue"}
              <ArrowRight size={16} />
            </button>
          </section>
        ) : (
          <p role="alert" className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
            No placement questions are available for {course.language}.
          </p>
        )}
      </div>
    </AppShell>
  );
}
