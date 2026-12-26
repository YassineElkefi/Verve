"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Clock3,
  MessageCircle,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { AppShell } from "@/components/layout/app-shell";
import {
  ActiveCourseSwitcher,
  useActiveCourse,
} from "@/features/learning/components/active-course-switcher";
import {
  conversationScenarios,
  isAcceptedConversationAnswer,
} from "@/features/learning/data/conversations";
import { useSpeechRecognition } from "@/features/learning/hooks/use-german-speech-recognition";

export default function ConversationsPage() {
  const activeCourse = useActiveCourse();
  return (
    <ConversationPractice
      key={activeCourse.activeCourseId}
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
  const scenarios = useMemo(
    () =>
      conversationScenarios.filter(
        (item) => item.languageCode === course.languageCode,
      ),
    [course.languageCode],
  );
  const [selectedId, setSelectedId] = useState(scenarios[0]?.id ?? "");
  const [turnIndex, setTurnIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [responses, setResponses] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const [completed, setCompleted] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const {
    isSupported: isRecognitionSupported,
    isListening,
    transcript,
    error: recognitionError,
    start: startRecognition,
    stop: stopRecognition,
    reset: resetRecognition,
  } = useSpeechRecognition(
    scenarios.find((item) => item.id === selectedId)?.languageCode ??
      course.languageCode,
  );

  const scenario =
    scenarios.find((item) => item.id === selectedId) ?? scenarios[0];
  const turn = scenario?.turns[turnIndex];

  function chooseScenario(id: string) {
    resetRecognition();
    setSelectedId(id);
    setTurnIndex(0);
    setDraft("");
    setResponses([]);
    setFeedback(null);
    setShowExamples(false);
    setCompleted(false);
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
  }

  function retryTurn() {
    setDraft("");
    setFeedback(null);
    setShowExamples(false);
    resetRecognition();
  }

  function resetPractice() {
    setTurnIndex(0);
    setDraft("");
    setResponses([]);
    setFeedback(null);
    setShowExamples(false);
    setCompleted(false);
    resetRecognition();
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
              : `No conversation practice is available for ${course.language} yet.`}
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
            CONVERSATION LAB
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Speak through real situations
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Write or say your own response in {course.language}. The next part
            unlocks when your reply matches an accepted phrase.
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

        <div className="grid gap-3 md:grid-cols-3">
          {scenarios.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => chooseScenario(item.id)}
              aria-pressed={item.id === selectedId}
              className={`rounded-2xl border p-4 text-left transition ${
                item.id === selectedId
                  ? "border-primary bg-primary/5"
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
            </button>
          ))}
        </div>

        <motion.section
          key={scenario.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid gap-5 lg:grid-cols-[1fr_280px]"
        >
          <div className="verve-card p-5 sm:p-7">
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
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{
                  width: `${(completed ? 1 : turnIndex / scenario.turns.length) * 100}%`,
                }}
              />
            </div>

            <div className="mt-6 space-y-4" aria-live="polite">
              {responses.map((response, index) => (
                <div key={`${scenario.id}-response-${index}`} className="space-y-3">
                  <div className="flex justify-start">
                    <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-background px-4 py-3">
                      <p className="mb-1 text-[10px] font-bold text-primary">
                        Partner
                      </p>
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
                  <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-background px-4 py-3">
                    <p className="mb-1 text-[10px] font-bold text-primary">
                      Partner
                    </p>
                    <p className="text-sm font-medium">{turn.prompt}</p>
                    <p className="mt-2 text-xs text-muted">{turn.hint}</p>
                  </div>
                </div>
              )}
            </div>

            {completed ? (
              <div className="mt-7 rounded-2xl border border-primary/15 bg-primary/5 p-5">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <Sparkles size={17} />
                  Conversation complete
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">
                  You completed {responses.length} turns in {scenario.language}. Practise
                  again to make your replies feel more natural.
                </p>
                <button
                  type="button"
                  onClick={resetPractice}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary"
                >
                  <RotateCcw size={15} />
                  Practise again
                </button>
              </div>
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

                {isRecognitionSupported && (
                  <button
                    type="button"
                    onClick={() =>
                      isListening ? stopRecognition() : startRecognition()
                    }
                    className="mt-2 inline-flex min-h-10 items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-semibold transition hover:bg-background"
                  >
                    {isListening ? <Square size={14} /> : <Mic size={14} />}
                    {isListening ? "Stop listening" : "Speak your response"}
                  </button>
                )}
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

                {feedback === "correct" && (
                  <div className="mt-3 rounded-xl bg-primary/10 p-3 text-sm text-primary">
                    <p className="font-bold">That works well.</p>
                    {turn.note && (
                      <p className="mt-1 text-xs leading-5">{turn.note}</p>
                    )}
                  </div>
                )}
                {feedback === "incorrect" && (
                  <div className="mt-3 rounded-xl bg-amber-500/10 p-3 text-sm">
                    <p className="font-bold">Try a different phrasing.</p>
                    <p className="mt-1 text-xs leading-5 text-muted">
                      {turn.note ??
                        "Your reply didn’t match an accepted response. You can try again or view examples."}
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
                      <ul className="mt-3 list-inside list-disc space-y-1 text-xs text-muted">
                        {turn.examples.map((example) => (
                          <li key={example}>{example}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {feedback === "correct" ? (
                  <button
                    type="button"
                    onClick={continueConversation}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white"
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

          <aside className="verve-card h-fit p-5">
            <h3 className="font-bold">Practice goals</h3>
            <ul className="mt-4 space-y-3 text-xs leading-5 text-muted">
              <li>Read the partner&apos;s prompt aloud.</li>
              <li>Reply without looking up a translation.</li>
              <li>Try speaking your response when your browser supports it.</li>
            </ul>
          </aside>
        </motion.section>
      </div>
    </AppShell>
  );
}

