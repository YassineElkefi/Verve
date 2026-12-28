"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { shuffleQuestionOptions } from "@/lib/shuffle-options";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * Randomize question options on the client only, so prerendered HTML stays
 * deterministic while each visit and retake gets a fresh shuffle.
 * The shuffle is stable across re-renders until `reshuffle()` is called.
 */
export function useShuffledQuestions<
  Q extends { options: readonly string[]; correct: number },
>(questions: readonly Q[]) {
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [attempt, setAttempt] = useState(0);

  const shuffled = useMemo(() => {
    void attempt; // Re-shuffle when reshuffle() increments the attempt.
    return shuffleQuestionOptions(
      questions,
      isClient ? Math.random : () => 0,
    );
  }, [questions, isClient, attempt]);

  const reshuffle = useCallback(() => {
    setAttempt((current) => current + 1);
  }, []);

  return { shuffled, reshuffle };
}
