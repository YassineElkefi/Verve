"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import { UserAvatar } from "@/components/ui/user-avatar";
import { getContentDir, isPureRtlText, isRtlLanguage } from "@/lib/bidi";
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
  formatConversationExample,
  getConversationScenarios,
  isAcceptedConversationAnswer,
} from "@/features/learning/data/conversations";
import type { ConversationScenario } from "@/features/learning/data/conversations";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import { useSpeechRecognition } from "@/features/learning/hooks/use-german-speech-recognition";
import type { CefrLevel } from "@/features/learning/types/course";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { useCefrLevelName, useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

export default function ConversationsPage() {
  const activeCourse = useActiveCourse();
  return (
    <ConversationPractice
      key={`${activeCourse.activeCourseId}-${activeCourse.hasLoaded}`}
      activeCourse={activeCourse}
    />
  );
}

function ConversationPractice({
  activeCourse,
}: {
  activeCourse: ReturnType<typeof useActiveCourse>;
}) {
  const { locale, t } = useLocale();
  const levelName = useCefrLevelName();
  const { play } = useSoundEffects();
  const { preferences } = useUserPreferences();
  const course = activeCourse.course;
  const activeLevel: CefrLevel = course.level ?? "A1";
  const scenarios = useMemo(
    () =>
      getConversationScenarios(
        course.languageCode,
        activeLevel,
        activeCourse.visibleLevels,
      ),
    [course.languageCode, activeLevel, activeCourse.visibleLevels],
  );
  const [selectedId, setSelectedId] = useState(scenarios[0]?.id ?? "");
  const [turnIndex, setTurnIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [responses, setResponses] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const {
    speak,
    stop: stopSpeech,
    isSupported: isSpeechSupported,
    isSpeaking,
    engine,
  } = useLanguageSpeech(course.languageCode);
  const {
    isSupported: isRecognitionSupported,
    isListening,
    transcript,
    error: recognitionError,
    start: startRecognition,
    stop: stopRecognition,
    reset: resetRecognition,
  } = useSpeechRecognition(course.languageCode, locale);

  const scenario =
    scenarios.find((item) => item.id === selectedId) ?? scenarios[0];
  const turn = scenario?.turns[turnIndex];

  /** Read the partner's prompt aloud after a learner-driven transition. */
  function playPrompt(
    targetScenario: ConversationScenario | undefined,
    nextTurnIndex = 0,
  ) {
    if (!autoPlay || !isSpeechSupported || !targetScenario) return;
    const prompt = targetScenario.turns[nextTurnIndex]?.prompt;
    if (prompt) void speak(prompt, targetScenario.languageCode);
  }

  function chooseScenario(id: string) {
    play("tap");
    stopSpeech();
    resetRecognition();
    setSelectedId(id);
    setTurnIndex(0);
    setDraft("");
    setResponses([]);
    setFeedback(null);
    setShowExamples(false);
    setCompleted(false);
    playPrompt(scenarios.find((item) => item.id === id), 0);
  }

  function checkResponse() {
    if (!scenario || !turn || !draft.trim() || feedback === "correct") return;
    const isAccepted = isAcceptedConversationAnswer(
      draft,
      turn.acceptedAnswers,
      scenario.languageCode,
    );
    play(isAccepted ? "correct" : "wrong");
    setFeedback(isAccepted ? "correct" : "incorrect");
    setShowExamples(false);
    if (isListening) stopRecognition();
    if (isAccepted) {
      void speak(draft.trim(), scenario.languageCode);
    }
  }

  function continueConversation() {
    if (!scenario || !turn || feedback !== "correct") return;
    setResponses((previous) => [...previous, draft.trim()]);
    if (turnIndex === scenario.turns.length - 1) {
      play("complete");
      setCompleted(true);
      return;
    }
    play("nav");
    setTurnIndex((previous) => previous + 1);
    setDraft("");
    setFeedback(null);
    setShowExamples(false);
    resetRecognition();
    playPrompt(scenario, turnIndex + 1);
  }

  function retryTurn() {
    setDraft("");
    setFeedback(null);
    setShowExamples(false);
    resetRecognition();
  }

  function resetPractice() {
    play("tap");
    stopSpeech();
    setTurnIndex(0);
    setDraft("");
    setResponses([]);
    setFeedback(null);
    setShowExamples(false);
    setCompleted(false);
    resetRecognition();
    playPrompt(scenario, 0);
  }

  if (!activeCourse.hasLoaded || !scenario) {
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
          <div
            className="verve-card p-8 text-center text-sm text-muted"
            role={activeCourse.hasLoaded ? "alert" : "status"}
          >
            {!activeCourse.hasLoaded
              ? activeCourse.isLoading
                ? t("vocabulary.loadingSelected")
                : t("vocabulary.loadErrorHint")
              : t("conversations.noAvailable", {
                  language: course.language,
                  level: activeLevel,
                })}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-8">
        <header>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
            <MessageCircle size={15} />
            {t("conversations.labTag", { level: activeLevel })}
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {t("conversations.title")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {t("conversations.introBody", {
              language: course.language,
              level: activeLevel,
              name: levelName(activeLevel),
            })}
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
                stopSpeech();
                const nextScenario = getConversationScenarios(
                  course.languageCode,
                  level,
                  activeCourse.visibleLevels,
                )[0];
                void activeCourse.selectCourse(
                  getCourseId(activeCourse.country.languageSlug, level),
                );
                playPrompt(nextScenario, 0);
              }}
              aria-pressed={level === activeLevel}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition disabled:opacity-50 ${
                level === activeLevel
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
              if (autoPlay) {
                stopSpeech();
              } else if (isSpeechSupported && turn) {
                void speak(turn.prompt, scenario.languageCode);
              }
              setAutoPlay((enabled) => !enabled);
            }}
            aria-pressed={autoPlay}
            className="ms-auto inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
            title={
              isSpeechSupported
                ? t("conversations.autoPlayTitle", {
                    engine: engine ?? "neural",
                  })
                : t("conversations.audioUnavailableShort")
            }
          >
            {autoPlay ? <Volume2 size={14} /> : <VolumeX size={14} />}
            {autoPlay
              ? t("conversations.audioOn")
              : t("conversations.audioOff")}
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              onClick={() => chooseScenario(item.id)}
              aria-pressed={item.id === selectedId}
              className={`rounded-2xl border p-4 text-start transition ${
                item.id === selectedId
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-border bg-surface hover:border-primary/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{item.flag}</span>
                <span className="rounded-full bg-background px-2 py-1 text-[10px] font-bold">
                  CEFR {item.level}
                </span>
              </div>
              <h2 className="mt-4 font-bold">{item.title}</h2>
              <p className="mt-2 text-xs leading-5 text-muted">
                {item.description}
              </p>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] text-muted">
                <Clock3 size={12} />
                {t("common.minutes", { count: item.duration })}
              </div>
            </motion.button>
          ))}
        </div>

        <motion.section
          key={scenario.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative grid gap-5 overflow-hidden rounded-2xl lg:grid-cols-[1fr_280px]"
        >
          {completed && <ConfettiCelebration />}

          <div className="verve-card relative z-10 p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-primary">
                  {scenario.category.toUpperCase()}
                </p>
                <h2 className="mt-1 text-xl font-bold">{scenario.title}</h2>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary">
                {scenario.language} · {scenario.level}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between text-xs">
              <span className="font-bold text-primary">
                {completed
                  ? t("conversations.complete")
                  : t("conversations.yourTurnOf", {
                      current: turnIndex + 1,
                      total: scenario.turns.length,
                    })}
              </span>
              {!completed && (
                <span className="text-muted">
                  {t("conversations.percentComplete", {
                    count: Math.round(
                      (turnIndex / scenario.turns.length) * 100,
                    ),
                  })}
                </span>
              )}
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-background">
              <motion.div
                className="h-full rounded-full bg-primary"
                animate={{
                  width: `${(completed ? 1 : turnIndex / scenario.turns.length) * 100}%`,
                }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
              />
            </div>

            <div className="mt-6 space-y-4" aria-live="polite">
              {responses.map((response, index) => (
                <div key={`${scenario.id}-response-${index}`} className="space-y-3">
                  <div className="flex justify-start">
                    <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-background px-4 py-3">
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-[10px] font-bold text-primary">
                          {t("conversations.partner")}
                        </span>
                        {isSpeechSupported && (
                          <button
                            type="button"
                            onClick={() =>
                              speak(scenario.turns[index].prompt, scenario.languageCode)
                            }
                            aria-label={t("conversations.listenPartner")}
                            className="rounded-md p-1 text-primary transition hover:bg-primary/10"
                          >
                            <Volume2 size={13} />
                          </button>
                        )}
                      </div>
                      <p
                        dir={getContentDir(scenario.turns[index].prompt, scenario.languageCode)}
                        className={`text-sm font-medium ${isPureRtlText(scenario.turns[index].prompt, scenario.languageCode) ? "text-right leading-7" : ""}`}
                      >
                        {scenario.turns[index].prompt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end justify-end gap-2">
                    <div className="max-w-[82%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-white">
                      <p className="mb-1 text-[10px] font-bold text-white/70">
                        {t("conversations.you")}
                      </p>
                      <p
                        dir={getContentDir(response, scenario.languageCode)}
                        className={`text-sm font-medium ${isPureRtlText(response, scenario.languageCode) ? "text-right leading-7" : ""}`}
                      >
                        {response}
                      </p>
                    </div>
                    <UserAvatar
                      avatarId={preferences.avatarId}
                      displayName={preferences.displayName}
                      size="xs"
                    />
                  </div>
                </div>
              ))}
              {!completed && turn && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-background px-4 py-3">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-[10px] font-bold text-primary">
                        {t("conversations.partner")}
                      </span>
                      {isSpeechSupported && (
                        <button
                          type="button"
                          onClick={() =>
                            speak(turn.prompt, scenario.languageCode)
                          }
                          aria-label={t("conversations.listenPrompt")}
                          className="inline-flex items-center gap-1 rounded-md p-1 text-xs font-semibold text-primary transition hover:bg-primary/10"
                        >
                          <Volume2
                            size={14}
                            className={isSpeaking ? "animate-pulse" : ""}
                          />
                          {t("conversations.listen")}
                        </button>
                      )}
                    </div>
                    <p
                      dir={getContentDir(turn.prompt, scenario.languageCode)}
                      className={`text-sm font-medium ${isPureRtlText(turn.prompt, scenario.languageCode) ? "text-right leading-7" : ""}`}
                    >
                      {turn.prompt}
                    </p>
                    <p className="mt-2 text-xs text-muted">{turn.hint}</p>
                  </div>
                </div>
              )}
            </div>

            {completed ? (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 mt-7 rounded-2xl border border-primary/15 bg-primary/5 p-6 text-center"
              >
                <CompletionBadge />
                <div className="mt-5 flex items-center justify-center gap-2 font-bold text-primary">
                  <Sparkles size={17} />
                  {t("conversations.complete")}
                </div>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                  {t("conversations.completeBody", {
                    count: responses.length,
                    language: scenario.language,
                    level: scenario.level,
                  })}
                </p>
                <button
                  type="button"
                  onClick={resetPractice}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary"
                >
                  <RotateCcw size={15} />
                  {t("conversations.practiseAgain")}
                </button>
              </motion.div>
            ) : (
              <div className="mt-6">
                <label
                  htmlFor="conversation-response"
                  className="mb-2 block text-xs font-bold"
                >
                  {t("conversations.yourResponseIn", {
                    language: scenario.language,
                  })}
                </label>
                <textarea
                  id="conversation-response"
                  dir={isRtlLanguage(scenario.languageCode) ? "rtl" : undefined}
                  value={draft}
                  onChange={(event) => {
                    setDraft(event.target.value);
                    setFeedback(null);
                    setShowExamples(false);
                  }}
                  rows={3}
                  maxLength={500}
                  disabled={feedback === "correct"}
                  placeholder={t("conversations.writeResponse")}
                  className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-70"
                />

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {isRecognitionSupported && (
                    <button
                      type="button"
                      onClick={() => {
                        play("record");
                        if (isListening) stopRecognition();
                        else startRecognition();
                      }}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold transition hover:bg-background"
                    >
                      {isListening ? <Square size={14} /> : <Mic size={14} />}
                      {isListening
                        ? t("conversations.stopListening")
                        : t("conversations.speakYourResponse")}
                    </button>
                  )}
                  {isSpeechSupported && draft.trim() && (
                    <button
                      type="button"
                      onClick={() => speak(draft.trim(), scenario.languageCode)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary/5"
                    >
                      <Volume2 size={14} />
                      {t("conversations.hearResponse")}
                    </button>
                  )}
                </div>
                {transcript && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span>
                      {t("conversations.heard", { transcript })}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDraft(transcript)}
                      className="font-bold text-primary underline"
                    >
                      {t("conversations.useTranscript")}
                    </button>
                  </div>
                )}
                {recognitionError && (
                  <p role="alert" className="mt-2 text-xs text-danger">
                    {recognitionError}
                  </p>
                )}

                <AnimatePresence mode="wait">
                  {feedback === "correct" && (
                    <motion.div
                      key="correct"
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 flex items-center gap-3 rounded-xl bg-primary/10 p-3 text-sm text-primary"
                    >
                      <SuccessBurst compact />
                      <div>
                        <p className="flex items-center gap-1.5 font-bold">
                          <CheckCircle2 size={16} />
                          {t("conversations.thatWorksWell")}
                        </p>
                        {turn.note && (
                          <p className="mt-1 text-xs leading-5">{turn.note}</p>
                        )}
                      </div>
                    </motion.div>
                  )}
                  {feedback === "incorrect" && (
                    <motion.div
                      key="incorrect"
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 rounded-xl bg-amber-500/10 p-3 text-sm"
                    >
                      <p className="font-bold">
                        {t("conversations.tryDifferentPhrasing")}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-muted">
                        {turn.note ?? t("conversations.tryDifferentHint")}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs font-bold text-primary">
                        <button type="button" onClick={retryTurn}>
                          {t("conversations.tryAgain")}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            play("reveal");
                            setShowExamples((value) => !value);
                          }}
                        >
                          {showExamples
                            ? t("conversations.hideExamples")
                            : t("conversations.showExamples")}
                        </button>
                      </div>
                      {showExamples && (
                        <ul className="mt-3 space-y-2 text-xs text-muted">
                          {turn.examples.map((rawExample) => {
                            const example = formatConversationExample(
                              rawExample,
                              preferences.displayName,
                            );
                            return (
                              <li
                                key={rawExample}
                                className="flex flex-wrap items-center gap-2 rounded-lg bg-surface px-3 py-2"
                              >
                                <button
                                  type="button"
                                  dir={getContentDir(example, scenario.languageCode)}
                                  onClick={() => {
                                    setDraft(example);
                                    setFeedback(null);
                                    setShowExamples(false);
                                  }}
                                  className={`flex-1 font-semibold text-foreground hover:text-primary ${isPureRtlText(example, scenario.languageCode) ? "text-right" : "text-start"}`}
                                  title={t("conversations.usePhrasing")}
                                >
                                  {example}
                                </button>
                                {isSpeechSupported && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      speak(example, scenario.languageCode)
                                    }
                                    aria-label={t("vocabulary.listenTo", {
                                      term: example,
                                    })}
                                    className="rounded-md p-1 text-primary hover:bg-primary/10"
                                  >
                                    <Volume2 size={14} />
                                  </button>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {feedback === "correct" ? (
                  <button
                    type="button"
                    onClick={continueConversation}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                  >
                    {turnIndex === scenario.turns.length - 1
                      ? t("conversations.finishConversation")
                      : t("common.continue")}
                    <ArrowRight size={16} className="rtl-flip" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={checkResponse}
                    disabled={!draft.trim() || isListening}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {t("conversations.checkResponse")}
                    <ArrowRight size={16} className="rtl-flip" />
                  </button>
                )}
              </div>
            )}
          </div>

          <aside className="verve-card relative z-10 h-fit p-5">
            <h3 className="font-bold">{t("conversations.practiceGoals")}</h3>
            <ul className="mt-4 space-y-3 text-xs leading-5 text-muted">
              <li>{t("conversations.goal1")}</li>
              <li>
                {t("conversations.goal2", { language: course.language })}
              </li>
              <li>{t("conversations.goal3")}</li>
              <li>{t("conversations.goal4")}</li>
            </ul>
            {engine && (
              <p className="mt-4 rounded-lg bg-primary/5 px-3 py-2 text-[11px] font-semibold text-primary">
                {engine === "neural"
                  ? t("conversations.neuralVoicesActive")
                  : t("conversations.browserVoice")}
              </p>
            )}
          </aside>
        </motion.section>
      </div>
    </AppShell>
  );
}
