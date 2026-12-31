"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookText,
  CheckCircle2,
  Search,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { BidiText } from "@/components/ui/bidi-text";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  GRAMMAR_CATEGORIES,
  getGrammarTopicsForLanguage,
  type GrammarCategory,
  type GrammarTopic,
} from "@/features/learning/data/grammar";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import type { CefrLevel } from "@/features/learning/types/course";
import { getContentDir } from "@/lib/bidi";
import type { MessageKey } from "@/lib/i18n/dictionary";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

const categoryLabelKey: Record<GrammarCategory, MessageKey> = {
  foundations: "grammar.cat.foundations",
  "word-order": "grammar.cat.word-order",
  "nouns-articles": "grammar.cat.nouns-articles",
  "verbs-tenses": "grammar.cat.verbs-tenses",
  "pronouns-cases": "grammar.cat.pronouns-cases",
  "connectors-style": "grammar.cat.connectors-style",
};

export default function GrammarPage() {
  const activeCourse = useActiveCourse();
  return (
    <GrammarGuide
      key={`${activeCourse.activeCourseId}-${activeCourse.hasLoaded}`}
      activeCourse={activeCourse}
    />
  );
}

function GrammarGuide({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const course = activeCourse.course;
  const activeLevel: CefrLevel = course.level ?? "A1";
  const contentDir = getContentDir(course.languageCode);

  const [showAllLevels, setShowAllLevels] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<GrammarCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const { speak, isSupported: isSpeechSupported } = useLanguageSpeech(
    course.languageCode,
  );

  const allLanguageTopics = useMemo(
    () => getGrammarTopicsForLanguage(course.languageCode),
    [course.languageCode],
  );

  const filteredTopics = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return allLanguageTopics.filter((topic) => {
      if (!showAllLevels && topic.level !== activeLevel) return false;
      if (selectedCategory !== "all" && topic.category !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        topic.title,
        topic.summary,
        topic.pattern ?? "",
        ...topic.rules,
        ...topic.examples.map((ex) => `${ex.sentence} ${ex.translation}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [allLanguageTopics, showAllLevels, activeLevel, selectedCategory, query]);

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl space-y-6">
        <ActiveCourseSwitcher
          activeCourseId={activeCourse.activeCourseId}
          isLoading={activeCourse.isLoading}
          hasLoaded={activeCourse.hasLoaded}
          isSaving={activeCourse.isSaving}
          error={activeCourse.error}
          onChange={activeCourse.selectCourse}
        />

        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <BookText size={15} />
            {t("grammar.tag")}
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t("grammar.title")}
          </h1>
          <p className="max-w-2xl text-sm text-muted">
            {t("grammar.intro", { language: course.language })}
          </p>
        </header>

        <section className="verve-card space-y-4 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("grammar.searchPlaceholder")}
                className="w-full rounded-xl border border-border bg-background py-2.5 pe-4 ps-10 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => {
                  play("tap");
                  setShowAllLevels(true);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  showAllLevels
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted hover:text-foreground"
                }`}
              >
                {t("grammar.allLevels")}
              </button>
              <button
                type="button"
                onClick={() => {
                  play("tap");
                  setShowAllLevels(false);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  !showAllLevels
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted hover:text-foreground"
                }`}
              >
                {t("grammar.activeLevelOnly", { level: activeLevel })}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                play("tap");
                setSelectedCategory("all");
              }}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted hover:text-foreground"
              }`}
            >
              {t("grammar.allCategories")}
            </button>
            {GRAMMAR_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  play("tap");
                  setSelectedCategory(category);
                }}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted hover:text-foreground"
                }`}
              >
                {t(categoryLabelKey[category])}
              </button>
            ))}
          </div>
        </section>

        {filteredTopics.length === 0 ? (
          <div className="verve-card p-8 text-center text-sm text-muted">
            {t("grammar.noResults")}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredTopics.map((topic) => (
              <GrammarTopicCard
                key={topic.id}
                topic={topic}
                contentDir={contentDir}
                isSpeechSupported={isSpeechSupported}
                onSpeak={speak}
                answers={answers}
                onAnswer={(checkKey, optionIndex, isCorrect) => {
                  play(isCorrect ? "correct" : "wrong");
                  setAnswers((prev) => ({ ...prev, [checkKey]: optionIndex }));
                }}
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}

function GrammarTopicCard({
  topic,
  contentDir,
  isSpeechSupported,
  onSpeak,
  answers,
  onAnswer,
}: {
  topic: GrammarTopic;
  contentDir: "rtl" | "auto" | undefined;
  isSpeechSupported: boolean;
  onSpeak: (text: string) => void;
  answers: Record<string, number>;
  onAnswer: (checkKey: string, optionIndex: number, isCorrect: boolean) => void;
}) {
  const { t } = useLocale();

  return (
    <article className="verve-card space-y-5 p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
              {topic.level}
            </span>
            <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-muted">
              {t(categoryLabelKey[topic.category])}
            </span>
          </div>
          <h2 className="text-lg font-extrabold tracking-tight sm:text-xl">
            {topic.title}
          </h2>
          <p className="text-sm leading-6 text-muted">{topic.summary}</p>
        </div>
      </div>

      {topic.pattern && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-3.5">
          <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            {t("grammar.pattern")}
          </p>
          <p className="font-mono text-xs font-semibold text-foreground sm:text-sm">
            {topic.pattern}
          </p>
        </div>
      )}

      <div>
        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
          {t("grammar.keyRules")}
        </h3>
        <ul className="space-y-2 text-sm leading-6">
          {topic.rules.map((rule) => (
            <li key={rule} className="flex items-start gap-2.5">
              <Sparkles size={15} className="mt-1 shrink-0 text-primary" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      {topic.tables && topic.tables.length > 0 && (
        <div className="space-y-4">
          {topic.tables.map((table) => (
            <div
              key={table.title}
              className="overflow-x-auto rounded-xl border border-border"
            >
              <div className="border-b border-border bg-background/60 px-4 py-2 text-xs font-bold text-foreground">
                {table.title}
              </div>
              <table className="w-full text-start text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border bg-background/30 text-muted">
                    {table.headers.map((header) => (
                      <th key={header} className="px-4 py-2 text-start font-semibold">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, rowIndex) => (
                    <tr
                      key={`${table.title}-${rowIndex}`}
                      className="border-b border-border/60 last:border-none"
                    >
                      {row.map((cell, cellIndex) => (
                        <td key={`${rowIndex}-${cellIndex}`} className="px-4 py-2">
                          <BidiText text={cell} languageCode={topic.languageCode} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}

      <div>
        <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted">
          {t("grammar.examples")}
        </h3>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {topic.examples.map((example) => (
            <div
              key={example.sentence}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-background/60 p-3.5"
            >
              <div className="space-y-1">
                <p dir={contentDir} className="text-sm font-bold text-foreground">
                  <BidiText text={example.sentence} languageCode={topic.languageCode} />
                </p>
                <p className="text-xs text-muted">{example.translation}</p>
                {example.note && (
                  <p className="text-[11px] font-medium text-primary">
                    {example.note}
                  </p>
                )}
              </div>
              {isSpeechSupported && (
                <button
                  type="button"
                  onClick={() => onSpeak(example.sentence)}
                  aria-label={example.sentence}
                  className="shrink-0 rounded-lg border border-border bg-surface p-2 text-muted transition hover:border-primary/40 hover:text-primary"
                >
                  <Volume2 size={16} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {topic.commonMistakes.length > 0 && (
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            <AlertTriangle size={14} />
            {t("grammar.commonMistakes")}
          </div>
          <div className="space-y-2.5 text-xs sm:text-sm">
            {topic.commonMistakes.map((mistake) => (
              <div key={mistake.wrong} className="space-y-1">
                <p>
                  <span className="font-bold text-danger">{t("grammar.avoid")}:</span>{" "}
                  <span className="line-through opacity-80">
                    <BidiText text={mistake.wrong} languageCode={topic.languageCode} />
                  </span>
                </p>
                <p>
                  <span className="font-bold text-primary">{t("grammar.useInstead")}:</span>{" "}
                  <span className="font-semibold">
                    <BidiText text={mistake.right} languageCode={topic.languageCode} />
                  </span>
                </p>
                <p className="text-xs text-muted">{mistake.why}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {topic.quickChecks.length > 0 && (
        <div className="space-y-3 border-t border-border pt-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
            {t("grammar.quickCheck")}
          </h3>
          {topic.quickChecks.map((check, index) => {
            const checkKey = `${topic.id}-check-${index}`;
            const chosen = answers[checkKey];
            const answered = chosen !== undefined;
            const isCorrect = chosen === check.correct;

            return (
              <div
                key={checkKey}
                className="space-y-2.5 rounded-xl border border-border bg-background/50 p-4"
              >
                <p className="text-sm font-semibold">{check.prompt}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {check.options.map((option, optionIndex) => {
                    const isPicked = chosen === optionIndex;
                    const isRightOption = optionIndex === check.correct;
                    let stateClass =
                      "border-border bg-surface hover:border-primary/40";
                    if (answered) {
                      if (isRightOption) {
                        stateClass = "border-primary bg-primary/10 text-primary";
                      } else if (isPicked) {
                        stateClass = "border-danger bg-danger/10 text-danger";
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          onAnswer(checkKey, optionIndex, optionIndex === check.correct)
                        }
                        className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-semibold transition sm:text-sm ${stateClass}`}
                      >
                        <BidiText text={option} languageCode={topic.languageCode} />
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`flex items-start gap-2 rounded-lg p-2.5 text-xs ${
                      isCorrect
                        ? "bg-primary/10 text-primary"
                        : "bg-danger/10 text-danger"
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
                    ) : (
                      <XCircle size={15} className="mt-0.5 shrink-0" />
                    )}
                    <div>
                      <span className="font-bold">
                        {isCorrect ? t("grammar.correct") : t("grammar.tryAgain")}
                      </span>{" "}
                      <span className="text-foreground">{check.explanation}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
