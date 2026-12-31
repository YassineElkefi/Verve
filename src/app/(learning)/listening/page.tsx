"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Square,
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
  getListeningTracksForLanguage,
  type ListeningTrackItem,
} from "@/features/learning/data/listening";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import {
  evaluateTypedAnswer,
  getSpecialCharactersForLanguage,
} from "@/features/learning/lib/exercise-grading";
import type { CefrLevel } from "@/features/learning/types/course";
import { getContentDir } from "@/lib/bidi";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

export default function ListeningPage() {
  const activeCourse = useActiveCourse();
  return (
    <ListeningLab
      key={`${activeCourse.activeCourseId}-${activeCourse.hasLoaded}`}
      activeCourse={activeCourse}
    />
  );
}

function ListeningLab({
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
  const [activeTab, setActiveTab] = useState<"comprehension" | "dictation">(
    "comprehension",
  );

  const tracks = useMemo(
    () =>
      showAllLevels
        ? getListeningTracksForLanguage(course.languageCode)
        : getListeningTracksForLanguage(course.languageCode, activeLevel),
    [course.languageCode, activeLevel, showAllLevels],
  );

  const [selectedId, setSelectedId] = useState<string>(tracks[0]?.id ?? "");
  const currentTrack: ListeningTrackItem | undefined =
    tracks.find((item) => item.id === selectedId) ?? tracks[0];

  const [showTranscript, setShowTranscript] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [dictationInputs, setDictationInputs] = useState<Record<string, string>>({});
  const [dictationStatus, setDictationStatus] = useState<
    Record<string, "exact" | "accent" | "wrong">
  >({});
  const [revealedDictation, setRevealedDictation] = useState<Record<string, boolean>>({});

  const { speak, stop, isSpeaking } = useLanguageSpeech(course.languageCode);

  function checkDictation(key: string, accepted: string[]) {
    const input = dictationInputs[key] ?? "";
    const result = evaluateTypedAnswer(input, accepted, course.languageCode);
    if (result.isCorrect) {
      play("correct");
      setDictationStatus((prev) => ({
        ...prev,
        [key]: result.accentHint ? "accent" : "exact",
      }));
    } else {
      play("wrong");
      setDictationStatus((prev) => ({ ...prev, [key]: "wrong" }));
    }
  }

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
            <Headphones size={15} />
            {t("listening.tag")}
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            {t("listening.title")}
          </h1>
          <p className="max-w-2xl text-sm text-muted">
            {t("listening.intro", { language: course.language })}
          </p>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {tracks.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  play("tap");
                  stop();
                  setSelectedId(track.id);
                  setShowTranscript(false);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  currentTrack?.id === track.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {track.level} · {track.title}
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

        {currentTrack && (
          <div className="space-y-6">
            <section className="verve-card space-y-4 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-extrabold text-primary">
                    {currentTrack.level}
                  </span>
                  <h2 className="mt-1.5 text-xl font-extrabold">
                    {currentTrack.title}
                  </h2>
                  <p className="text-xs text-muted">{currentTrack.context}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => speak(currentTrack.transcript, course.languageCode, { rate: 1 })}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition hover:opacity-90"
                  >
                    <Play size={14} />
                    {t("listening.playNormal")}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speak(currentTrack.transcript, course.languageCode, { rate: 0.78 })
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-4 py-2.5 text-xs font-bold text-primary transition hover:bg-primary/15"
                  >
                    <Volume2 size={14} />
                    {t("listening.playSlow")}
                  </button>
                  {isSpeaking && (
                    <button
                      type="button"
                      onClick={stop}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border px-3.5 py-2.5 text-xs font-bold text-muted hover:text-foreground"
                    >
                      <Square size={13} />
                      {t("listening.stopAudio")}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("comprehension")}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      activeTab === "comprehension"
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {t("listening.tabComprehension")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("dictation")}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      activeTab === "dictation"
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-muted hover:text-foreground"
                    }`}
                  >
                    {t("listening.tabDictation")}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowTranscript((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                >
                  {showTranscript ? <EyeOff size={14} /> : <Eye size={14} />}
                  {showTranscript
                    ? t("listening.hideTranscript")
                    : t("listening.showTranscript")}
                </button>
              </div>

              {showTranscript && (
                <div className="space-y-2 rounded-xl border border-border bg-background/70 p-4">
                  <p dir={contentDir} className="text-sm font-semibold leading-7">
                    <BidiText
                      text={currentTrack.transcript}
                      languageCode={course.languageCode}
                    />
                  </p>
                  <p className="text-xs leading-6 text-muted">
                    {currentTrack.translation}
                  </p>
                </div>
              )}
            </section>

            {activeTab === "comprehension" ? (
              <section className="space-y-4">
                {currentTrack.questions.map((question, qIndex) => {
                  const key = `${currentTrack.id}-q-${qIndex}`;
                  const chosen = answers[key];
                  const answered = chosen !== undefined;
                  const isCorrect = chosen === question.correct;

                  return (
                    <div key={key} className="verve-card space-y-3 p-5">
                      <p className="text-sm font-bold">{question.prompt}</p>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {question.options.map((option, optIndex) => {
                          let cls =
                            "border-border bg-background/50 hover:border-primary/40";
                          if (answered) {
                            if (optIndex === question.correct) {
                              cls = "border-primary bg-primary/10 text-primary";
                            } else if (optIndex === chosen) {
                              cls = "border-danger bg-danger/10 text-danger";
                            }
                          }
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                play(
                                  optIndex === question.correct
                                    ? "correct"
                                    : "wrong",
                                );
                                setAnswers((prev) => ({
                                  ...prev,
                                  [key]: optIndex,
                                }));
                              }}
                              className={`rounded-xl border px-4 py-3 text-start text-xs font-semibold transition sm:text-sm ${cls}`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p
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
                          <span className="text-foreground">
                            {question.explanation}
                          </span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </section>
            ) : (
              <section className="space-y-4">
                <p className="text-xs font-medium text-muted">
                  {t("listening.dictationHint")}
                </p>
                {currentTrack.dictation.map((item, idx) => {
                  const key = `${currentTrack.id}-dict-${idx}`;
                  const value = dictationInputs[key] ?? "";
                  const status = dictationStatus[key];
                  const accepted = item.acceptedAnswers ?? [item.sentence];

                  return (
                    <div key={key} className="verve-card space-y-3 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              speak(item.sentence, course.languageCode, { rate: 1 })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-primary-foreground"
                          >
                            <Play size={13} />
                            {t("listening.playNormal")}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              speak(item.sentence, course.languageCode, { rate: 0.78 })
                            }
                            className="inline-flex items-center gap-1.5 rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary"
                          >
                            <Volume2 size={13} />
                            {t("listening.playSlow")}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setRevealedDictation((prev) => ({
                              ...prev,
                              [key]: !prev[key],
                            }))
                          }
                          className="text-xs font-semibold text-muted hover:text-primary"
                        >
                          {t("listening.revealAnswer")}
                        </button>
                      </div>

                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          dir={contentDir}
                          value={value}
                          onChange={(event) =>
                            setDictationInputs((prev) => ({
                              ...prev,
                              [key]: event.target.value,
                            }))
                          }
                          onKeyDown={(event) => {
                            if (event.key === "Enter") {
                              event.preventDefault();
                              checkDictation(key, accepted);
                            }
                          }}
                          className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                        />
                        <button
                          type="button"
                          onClick={() => checkDictation(key, accepted)}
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
                                setDictationInputs((prev) => ({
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
                        <p
                          className={`text-xs font-semibold ${
                            status === "wrong" ? "text-danger" : "text-primary"
                          }`}
                        >
                          {status === "exact"
                            ? t("listening.exactMatch")
                            : status === "accent"
                              ? `${t("listening.accentMatch")} ${item.sentence}`
                              : t("listening.tryAgain")}
                        </p>
                      )}

                      {revealedDictation[key] && (
                        <div className="rounded-lg border border-border bg-background/60 p-3 text-xs">
                          <p dir={contentDir} className="font-bold">
                            <BidiText
                              text={item.sentence}
                              languageCode={course.languageCode}
                            />
                          </p>
                          <p className="mt-0.5 text-muted">{item.translation}</p>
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
