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
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  CompletionBadge,
  ConfettiCelebration,
  SuccessBurst,
} from "@/features/learning/components/celebration";
import {
  cefrLevelNames,
  getCourseId,
} from "@/features/learning/data/countries";
import {
  getConversationScenarios,
  isAcceptedConversationAnswer,
} from "@/features/learning/data/conversations";
import type { ConversationScenario } from "@/features/learning/data/conversations";
import { useLanguageSpeech } from "@/features/learning/hooks/use-german-speech";
import { useSpeechRecognition } from "@/features/learning/hooks/use-german-speech-recognition";
import type { CefrLevel } from "@/features/learning/types/course";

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
  } = useSpeechRecognition(course.languageCode);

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
      setCompleted(true);
      return;
    }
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
                ? "Loading your selected language..."
                : "Your selected course could not be loaded. Try refreshing the page."
              : `No conversation practice is available for ${course.language} ${activeLevel} yet.`}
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
            CONVERSATION LAB · CEFR {activeLevel}
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Speak through real situations
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Practice {course.language} at CEFR {activeLevel} ({cefrLevelNames[activeLevel]}).
            Write or say your own response, listen to your partner with natural
            neural voices, and unlock the next turn when your reply matches an
            accepted phrase.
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
          <span className="mr-1 text-xs font-bold tracking-wider text-muted">
            CEFR TIERS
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
            className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
            title={
              isSpeechSupported
                ? `Auto-play partner audio (${engine ?? "neural"} voice)`
                : "Audio playback is unavailable in this browser"
            }
          >
            {autoPlay ? <Volume2 size={14} /> : <VolumeX size={14} />}
            {autoPlay ? "Audio on" : "Audio off"}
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
              className={`rounded-2xl border p-4 text-left transition ${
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
                {item.duration} min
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
                  ? "Conversation complete"
                  : `Your turn ${turnIndex + 1} of ${scenario.turns.length}`}
              </span>
              {!completed && (
                <span className="text-muted">
                  {Math.round((turnIndex / scenario.turns.length) * 100)}% complete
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
                          Partner
                        </span>
                        {isSpeechSupported && (
                          <button
                            type="button"
                            onClick={() =>
                              speak(scenario.turns[index].prompt, scenario.languageCode)
                            }
                            aria-label="Listen to the partner's message"
                            className="rounded-md p-1 text-primary transition hover:bg-primary/10"
                          >
                            <Volume2 size={13} />
                          </button>
                        )}
                      </div>
                      <p className="text-sm font-medium">
                        {scenario.turns[index].prompt}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="max-w-[82%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-white">
                      <p className="mb-1 text-[10px] font-bold text-white/70">
                        You
                      </p>
                      <p className="text-sm font-medium">{response}</p>
                    </div>
                  </div>
                </div>
              ))}
              {!completed && turn && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-background px-4 py-3">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="text-[10px] font-bold text-primary">
                        Partner
                      </span>
                      {isSpeechSupported && (
                        <button
                          type="button"
                          onClick={() =>
                            speak(turn.prompt, scenario.languageCode)
                          }
                          aria-label="Listen to the partner's prompt"
                          className="inline-flex items-center gap-1 rounded-md p-1 text-xs font-semibold text-primary transition hover:bg-primary/10"
                        >
                          <Volume2
                            size={14}
                            className={isSpeaking ? "animate-pulse" : ""}
                          />
                          Listen
                        </button>
                      )}
                    </div>
                    <p className="text-sm font-medium">{turn.prompt}</p>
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
                  Conversation complete
                </div>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
                  You completed {responses.length} turns in {scenario.language} at
                  CEFR {scenario.level}. Practise again to make your replies feel
                  more natural.
                </p>
                <button
                  type="button"
                  onClick={resetPractice}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary"
                >
                  <RotateCcw size={15} />
                  Practise again
                </button>
              </motion.div>
            ) : (
              <div className="mt-6">
                <label
                  htmlFor="conversation-response"
                  className="mb-2 block text-xs font-bold"
                >
                  Your response in {scenario.language}
                </label>
                <textarea
                  id="conversation-response"
                  value={draft}
                  onChange={(event) => {
                    setDraft(event.target.value);
                    setFeedback(null);
                    setShowExamples(false);
                  }}
                  rows={3}
                  maxLength={500}
                  disabled={feedback === "correct"}
                  placeholder="Write a natural response..."
                  className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10 disabled:opacity-70"
                />

                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {isRecognitionSupported && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isListening) stopRecognition();
                        else startRecognition();
                      }}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold transition hover:bg-background"
                    >
                      {isListening ? <Square size={14} /> : <Mic size={14} />}
                      {isListening ? "Stop listening" : "Speak your response"}
                    </button>
                  )}
                  {isSpeechSupported && draft.trim() && (
                    <button
                      type="button"
                      onClick={() => speak(draft.trim(), scenario.languageCode)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-primary transition hover:bg-primary/5"
                    >
                      <Volume2 size={14} />
                      Hear your response
                    </button>
                  )}
                </div>
                {transcript && (
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <span>Heard: {transcript}</span>
                    <button
                      type="button"
                      onClick={() => setDraft(transcript)}
                      className="font-bold text-primary underline"
                    >
                      Use transcript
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
                          That works well.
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
                      <p className="font-bold">Try a different phrasing.</p>
                      <p className="mt-1 text-xs leading-5 text-muted">
                        {turn.note ??
                          "Your reply didn’t match an accepted response. You can try again or use an example below."}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs font-bold text-primary">
                        <button type="button" onClick={retryTurn}>
                          Try again
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowExamples((value) => !value)}
                        >
                          {showExamples ? "Hide examples" : "Show examples"}
                        </button>
                      </div>
                      {showExamples && (
                        <ul className="mt-3 space-y-2 text-xs text-muted">
                          {turn.examples.map((example) => (
                            <li
                              key={example}
                              className="flex flex-wrap items-center gap-2 rounded-lg bg-surface px-3 py-2"
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setDraft(example);
                                  setFeedback(null);
                                  setShowExamples(false);
                                }}
                                className="flex-1 text-left font-semibold text-foreground hover:text-primary"
                                title="Use this phrasing"
                              >
                                {example}
                              </button>
                              {isSpeechSupported && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    speak(example, scenario.languageCode)
                                  }
                                  aria-label={`Listen to ${example}`}
                                  className="rounded-md p-1 text-primary hover:bg-primary/10"
                                >
                                  <Volume2 size={14} />
                                </button>
                              )}
                            </li>
                          ))}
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
                      ? "Finish conversation"
                      : "Continue"}
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={checkResponse}
                    disabled={!draft.trim() || isListening}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Check response
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            )}
          </div>

          <aside className="verve-card relative z-10 h-fit p-5">
            <h3 className="font-bold">Practice goals</h3>
            <ul className="mt-4 space-y-3 text-xs leading-5 text-muted">
              <li>Listen to your partner and repeat the prompt aloud.</li>
              <li>
                Reply in {course.language} without looking up a translation.
              </li>
              <li>
                Use the speaker button to hear natural pronunciation of any
                example or your own reply.
              </li>
              <li>Try speaking your response when your browser supports it.</li>
            </ul>
            {engine && (
              <p className="mt-4 rounded-lg bg-primary/5 px-3 py-2 text-[11px] font-semibold text-primary">
                {engine === "neural" ? "Neural voices active" : "Browser voice"}
              </p>
            )}
          </aside>
        </motion.section>
      </div>
    </AppShell>
  );
}
