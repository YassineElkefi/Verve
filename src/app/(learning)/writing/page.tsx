"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FilePenLine,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { BidiText } from "@/components/ui/bidi-text";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  evaluateWritingDraft,
  getWritingTracksForLanguage,
  type WritingTrackItem,
} from "@/features/learning/data/writing";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import {
  evaluateTypedAnswer,
  getSpecialCharactersForLanguage,
} from "@/features/learning/lib/exercise-grading";
import type { CefrLevel } from "@/features/learning/types/course";
import { getContentDir } from "@/lib/bidi";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

export default function WritingPage() {
  const activeCourse = useActiveCourse();
  return (
    <WritingStudio
      key={`${activeCourse.activeCourseId}-${activeCourse.hasLoaded}`}
      activeCourse={activeCourse}
    />
  );
}

function WritingStudio({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const course = activeCourse.course;
  const activeLevel: CefrLevel = course.level ?? "A1";
  const contentDir = getContentDir(course.languageCode);
  const specialChars = useMemo(
    () => getSpecialCharactersForLanguage(course.languageCode),
    [course.languageCode],
  );

  const [showAllLevels, setShowAllLevels] = useState(false);
  const [activeTab, setActiveTab] = useState<"composition" | "guided">("composition");

  const tasks = useMemo(
    () =>
      showAllLevels
        ? getWritingTracksForLanguage(course.languageCode)
        : getWritingTracksForLanguage(course.languageCode, activeLevel),
    [course.languageCode, activeLevel, showAllLevels],
  );

  const [selectedId, setSelectedId] = useState<string>(tasks[0]?.id ?? "");
  const currentTask: WritingTrackItem | undefined =
    tasks.find((item) => item.id === selectedId) ?? tasks[0];

  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [showModel, setShowModel] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [guidedInputs, setGuidedInputs] = useState<Record<string, string>>({});
  const [guidedStatus, setGuidedStatus] = useState<
    Record<string, "exact" | "accent" | "wrong">
  >({});

  const { speak, isSupported: isSpeechSupported } = useLanguageSpeech(
    course.languageCode,
  );

  const currentDraft = currentTask ? (drafts[currentTask.id] ?? "") : "";
  const rubric = useMemo(
    () => (currentTask ? evaluateWritingDraft(currentDraft, currentTask) : null),
    [currentDraft, currentTask],
  );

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
            <FilePenLine size={15} />
            {t("writing.tag")}
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t("writing.title")}
          </h1>
          <p className="max-w-2xl text-sm text-muted">
            {t("writing.intro", { language: course.language })}
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => {
                  play("tap");
                  setSelectedId(task.id);
                  setShowModel(false);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  currentTask?.id === task.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {task.level} · {task.title}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setShowAllLevels(false)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                !showAllLevels
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted"
              }`}
            >
              {t("grammar.activeLevelOnly", { level: activeLevel })}
            </button>
            <button
              type="button"
              onClick={() => setShowAllLevels(true)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                showAllLevels
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted"
              }`}
            >
              {t("grammar.allLevels")}
            </button>
          </div>
        </div>

        {currentTask && rubric && (
          <div className="space-y-6">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("composition")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  activeTab === "composition"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {t("writing.tabComposition")}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("guided")}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                  activeTab === "guided"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {t("writing.tabGuided")}
              </button>
            </div>

            {activeTab === "composition" ? (
              <div className="grid gap-6 lg:grid-cols-3">
                <section className="verve-card space-y-4 p-5 sm:p-6 lg:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
                        {currentTask.level}
                      </span>
                      <span className="rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-muted">
                        {t("writing.register")}: {currentTask.register}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-muted">
                      {t("writing.wordGoal", {
                        min: currentTask.minWords,
                        target: currentTask.targetWords,
                      })}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-lg font-extrabold">{currentTask.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-muted">
                      {currentTask.scenario}
                    </p>
                  </div>

                  <textarea
                    dir={contentDir}
                    rows={6}
                    value={currentDraft}
                    onChange={(event) =>
                      setDrafts((prev) => ({
                        ...prev,
                        [currentTask.id]: event.target.value,
                      }))
                    }
                    placeholder={t("writing.placeholder")}
                    className="w-full rounded-xl border border-border bg-background p-4 text-sm leading-7 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />

                  {specialChars.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {specialChars.map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() =>
                            setDrafts((prev) => ({
                              ...prev,
                              [currentTask.id]: `${prev[currentTask.id] ?? ""}${ch}`,
                            }))
                          }
                          className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-bold hover:border-primary"
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                    <span className="text-xs font-bold text-muted">
                      {t("writing.wordsCount", { count: rubric.wordCount })}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {currentDraft && (
                        <button
                          type="button"
                          onClick={() =>
                            setDrafts((prev) => ({ ...prev, [currentTask.id]: "" }))
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-foreground"
                        >
                          <RotateCcw size={13} />
                          {t("writing.clearDraft")}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowModel((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary"
                      >
                        {showModel ? <EyeOff size={14} /> : <Eye size={14} />}
                        {showModel
                          ? t("writing.hideModel")
                          : t("writing.showModel")}
                      </button>
                    </div>
                  </div>

                  {showModel && (
                    <div className="space-y-2 rounded-xl border border-primary/20 bg-primary/5 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <p dir={contentDir} className="text-sm font-semibold leading-7">
                          <BidiText
                            text={currentTask.modelAnswer}
                            languageCode={course.languageCode}
                          />
                        </p>
                        {isSpeechSupported && (
                          <button
                            type="button"
                            onClick={() => speak(currentTask.modelAnswer)}
                            aria-label={t("writing.listenModel")}
                            className="shrink-0 rounded-lg border border-border bg-surface p-2 text-primary"
                          >
                            <Volume2 size={16} />
                          </button>
                        )}
                      </div>
                      <p className="text-xs text-muted">
                        {currentTask.modelTranslation}
                      </p>
                    </div>
                  )}
                </section>

                <aside className="space-y-4">
                  <div className="verve-card space-y-3 p-5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{t("writing.readiness")}</span>
                      <span className="text-primary">{rubric.readinessPercent}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-background">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${rubric.readinessPercent}%` }}
                      />
                    </div>

                    <div className="pt-2">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
                        {t("writing.requiredPhrases")}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {currentTask.requiredPhrases.map((phrase) => {
                          const matched = rubric.matchedPhrases.includes(phrase);
                          return (
                            <span
                              key={phrase}
                              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                                matched
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-background text-muted"
                              }`}
                            >
                              {matched && <CheckCircle2 size={12} />}
                              <BidiText
                                text={phrase}
                                languageCode={course.languageCode}
                              />
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="verve-card space-y-3 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      {t("writing.checklist")}
                    </p>
                    <ul className="space-y-2">
                      {currentTask.checklist.map((item, idx) => {
                        const key = `${currentTask.id}-chk-${idx}`;
                        const checked = Boolean(checkedSteps[key]);
                        return (
                          <li key={key}>
                            <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(event) =>
                                  setCheckedSteps((prev) => ({
                                    ...prev,
                                    [key]: event.target.checked,
                                  }))
                                }
                                className="mt-1 h-4 w-4 rounded accent-primary"
                              />
                              <span
                                className={
                                  checked ? "text-muted line-through" : "text-foreground"
                                }
                              >
                                {item}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </aside>
              </div>
            ) : (
              <section className="space-y-4">
                {currentTask.guidedDrills.map((drill, idx) => {
                  const key = `${currentTask.id}-drill-${idx}`;
                  const value = guidedInputs[key] ?? "";
                  const status = guidedStatus[key];

                  return (
                    <div key={key} className="verve-card space-y-3 p-5">
                      <p className="text-sm font-bold">{drill.prompt}</p>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          dir={contentDir}
                          value={value}
                          onChange={(event) =>
                            setGuidedInputs((prev) => ({
                              ...prev,
                              [key]: event.target.value,
                            }))
                          }
                          className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const res = evaluateTypedAnswer(
                              value,
                              drill.acceptedAnswers,
                              course.languageCode,
                            );
                            play(res.isCorrect ? "correct" : "wrong");
                            setGuidedStatus((prev) => ({
                              ...prev,
                              [key]: res.isCorrect
                                ? res.accentHint
                                  ? "accent"
                                  : "exact"
                                : "wrong",
                            }));
                          }}
                          className="rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground"
                        >
                          {t("listening.checkAnswer")}
                        </button>
                      </div>

                      {specialChars.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {specialChars.map((ch) => (
                            <button
                              key={ch}
                              type="button"
                              onClick={() =>
                                setGuidedInputs((prev) => ({
                                  ...prev,
                                  [key]: `${prev[key] ?? ""}${ch}`,
                                }))
                              }
                              className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-bold hover:border-primary"
                            >
                              {ch}
                            </button>
                          ))}
                        </div>
                      )}

                      {status && (
                        <div className="space-y-1 text-xs">
                          <p
                            className={`font-bold ${
                              status === "wrong" ? "text-danger" : "text-primary"
                            }`}
                          >
                            {status === "exact"
                              ? t("listening.exactMatch")
                              : status === "accent"
                                ? `${t("listening.accentMatch")} ${drill.acceptedAnswers[0]}`
                                : `${t("listening.tryAgain")} (${drill.acceptedAnswers[0]})`}
                          </p>
                          <p className="flex items-center gap-1.5 text-muted">
                            <Sparkles size={13} className="text-primary" />
                            {drill.grammarNote}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
