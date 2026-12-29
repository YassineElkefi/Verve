"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { BidiText } from "@/components/ui/bidi-text";
import { getContentDir, isPureRtlText } from "@/lib/bidi";
import { useCefrLevelName, useLocale } from "@/providers/locale-provider";
import { useActiveCourse } from "@/features/learning/components/active-course-switcher";
import {
  evaluateCoursePlacement,
  getCoursePlacementQuestions,
} from "@/features/learning/data/course-placement-tests";
import {
  countries,
  getCourseId,
} from "@/features/learning/data/countries";
import type { MessageKey } from "@/lib/i18n/dictionary";
import {
  type PlacementAnswers,
  type PlacementQuestion,
  type PlacementResult,
} from "@/features/learning/data/placement-test";
import { requestJson } from "@/lib/api-client";
import { useShuffledQuestions } from "@/features/learning/hooks/use-shuffled-questions";
import { resolveLocalizedText } from "@/features/learning/lib/localize-content";
import { useSoundEffects } from "@/providers/sound-provider";
import type { UserPreferences } from "@/features/settings/types/preferences";

const skillKeys: Record<PlacementQuestion["skill"], MessageKey> = {
  grammar: "placement.skill.grammar",
  vocabulary: "placement.skill.vocabulary",
  reading: "placement.skill.reading",
  "everyday-use": "placement.skill.everydayUse",
};

export default function PlacementTestPage() {
  const activeCourse = useActiveCourse();
  return (
    <PlacementTestSession
      key={activeCourse.country.languageSlug}
      activeCourse={activeCourse}
    />
  );
}

function PlacementTestSession({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { t } = useLocale();
  const levelName = useCefrLevelName();
  const { play } = useSoundEffects();
  const country = activeCourse.country;
  const entryCourseId = getCourseId(country.languageSlug, "A1");
  const rawQuestions = useMemo(
    () => getCoursePlacementQuestions(entryCourseId) ?? [],
    [entryCourseId],
  );
  // Shuffle on the client once per test session, then again on retake.
  const { shuffled: questions, reshuffle } =
    useShuffledQuestions(rawQuestions);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<PlacementAnswers>({});
  const [result, setResult] = useState<PlacementResult | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const entry = questions[questionIndex];
  const question = entry?.question;

  async function saveResult(testAnswers: PlacementAnswers) {
    setIsSaving(true);
    setSaveError(null);
    try {
      const response = await requestJson<{
        result: PlacementResult;
        preferences?: UserPreferences;
      }>("/api/user/placement-test", {
        method: "POST",
        body: JSON.stringify({
          language: country.languageSlug,
          answers: testAnswers,
        }),
      });
      if (response.preferences) {
        activeCourse.applyPreferences(response.preferences);
      }
      setIsSaved(true);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : t("placement.saveError"),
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
      play("complete");
      setResult(evaluateCoursePlacement(entryCourseId, nextAnswers));
      void saveResult(nextAnswers);
      return;
    }

    play("nav");
    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  }

  function restart() {
    play("tap");
    reshuffle();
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
            <ArrowLeft size={16} className="rtl-flip" />
            {t("placement.backToCourses")}
          </Link>
          <div className="mb-3 mt-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <ClipboardCheck size={15} />
            {t("placement.tag")}
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("placement.title", { language: country.language })}
          </h1>
          <p className="mt-2 text-sm text-muted">{t("placement.intro")}</p>
        </header>

        <section aria-label={t("placement.chooseCountry")}>
          <p className="mb-2 text-[10px] font-bold tracking-widest text-muted">
            {t("placement.chooseCountryAssess")}
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {countries.map((option) => {
              const isCurrent = option.id === country.id;
              const placed = activeCourse.placedLevels[option.languageSlug];
              return (
                <button
                  key={option.id}
                  type="button"
                  disabled={activeCourse.isSaving}
                  aria-pressed={isCurrent}
                  onClick={() => {
                    play("tap");
                    void activeCourse.selectCountry(option.languageSlug);
                  }}
                  className={`flex min-h-14 items-center gap-2.5 rounded-xl border px-3 py-2 text-start transition disabled:opacity-60 ${
                    isCurrent
                      ? "border-primary/40 bg-primary/10"
                      : "border-border bg-surface hover:border-primary/30"
                  }`}
                >
                  <span className="text-xl" aria-hidden="true">
                    {option.flag}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold">
                      {option.language}
                    </span>
                    <span className="block truncate text-[11px] text-muted">
                      {placed
                        ? t("placement.currently", {
                            level: placed,
                            name: levelName(placed),
                          })
                        : t("placement.notAssessed")}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {result ? (
          <section className="verve-card p-6 text-center sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <CheckCircle2 size={32} />
            </div>
            <p className="mt-5 text-xs font-bold tracking-widest text-primary">
              {t("placement.yourEstimated", { language: country.language })}
            </p>
            <p className="mt-2 text-5xl font-extrabold">{result.level}</p>
            <p className="text-sm font-semibold text-muted">
              {levelName(result.level)}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-muted">
              {t("placement.resultBody", {
                correct: result.correct,
                total: result.total,
              })}
            </p>

            <div className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-3">
              {result.scores.map(({ level, correct, total }) => (
                <div
                  key={level}
                  className={`rounded-xl border p-3 ${
                    level === result.level
                      ? "border-primary/40 bg-primary/10"
                      : "border-border bg-background"
                  }`}
                >
                  <p className="text-xs font-bold">CEFR {level}</p>
                  <p className="mt-1 text-xs text-muted">
                    {t("placement.correctOf", { correct, total })}
                  </p>
                </div>
              ))}
            </div>

            {isSaving && (
              <p role="status" className="mt-5 text-sm text-muted">
                {t("placement.saving")}
              </p>
            )}
            {isSaved && (
              <p role="status" className="mt-5 text-sm font-semibold text-primary">
                {t("placement.saved", {
                  language: country.language,
                  level: result.level,
                })}
              </p>
            )}
            {saveError && (
              <div
                role="alert"
                className="mt-5 rounded-xl bg-danger/10 p-4 text-sm text-danger"
              >
                <p>{saveError}</p>
                <button
                  type="button"
                  onClick={() => void saveResult(answers)}
                  disabled={isSaving}
                  className="mt-2 font-bold underline disabled:opacity-60"
                >
                  {t("placement.trySaving")}
                </button>
              </div>
            )}

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/courses"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
              >
                {t("placement.startLanguage", {
                  language: country.language,
                  level: result.level,
                })}
                <ArrowRight size={16} className="rtl-flip" />
              </Link>
              <button
                type="button"
                onClick={restart}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold"
              >
                <RotateCcw size={16} />
                {t("placement.retake")}
              </button>
            </div>
          </section>
        ) : question ? (
          <section className="verve-card p-5 sm:p-8">
            <div className="mb-6 flex items-center justify-between text-xs">
              <span className="font-bold text-primary">
                {t("placement.questionOf", {
                  current: questionIndex + 1,
                  total: questions.length,
                })}
              </span>
              <span className="text-muted">
                CEFR {question.band} · {t(skillKeys[question.skill])}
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

            <h2 className="mt-8 text-lg font-bold">
              <BidiText
                text={resolveLocalizedText(
                  t,
                  question.prompt,
                  question.promptKey,
                  question.promptParams,
                )}
                languageCode={country.languageCode}
              />
            </h2>
            {question.context && (
              <p
                dir={getContentDir(question.context, country.languageCode)}
                className={`mt-3 whitespace-pre-line rounded-xl bg-background px-4 py-3 text-sm font-medium text-muted ${isPureRtlText(question.context, country.languageCode) ? "text-right leading-8 [unicode-bidi:plaintext]" : "leading-6"}`}
              >
                {question.context}
              </p>
            )}

            <div className="mt-6 grid gap-3">
              {entry.options.map((option, index) => {
                const originalIndex = entry.originalIndices[index];
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      play("tap");
                      setSelectedAnswer(originalIndex);
                    }}
                    aria-pressed={selectedAnswer === originalIndex}
                    className={`min-h-12 rounded-xl border px-4 py-3 text-start text-sm font-semibold transition ${
                      selectedAnswer === originalIndex
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/40 hover:bg-background"
                    }`}
                  >
                    <BidiText text={option} languageCode={country.languageCode} />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={nextQuestion}
              disabled={selectedAnswer === null}
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {questionIndex === questions.length - 1
                ? t("placement.seeResult")
                : t("common.continue")}
              <ArrowRight size={16} className="rtl-flip" />
            </button>
          </section>
        ) : (
          <p role="alert" className="rounded-xl bg-danger/10 p-4 text-sm text-danger">
            {t("placement.noQuestions", { language: country.language })}
          </p>
        )}
      </div>
    </AppShell>
  );
}
