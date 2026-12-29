"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Volume2 } from "lucide-react";

import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import type { MatchingPair } from "@/features/learning/types/lesson-content";
import { getContentDir, isPureRtlText } from "@/lib/bidi";

interface MatchingExerciseProps {
  pairs: readonly MatchingPair[];
  languageCode: string;
  attempt: number;
  checked: boolean;
  onComplete: (perfectMatch: boolean) => void;
  isSpeechSupported: boolean;
  onSpeak: (text: string, lang?: string) => void;
}

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function seededOrder(length: number, seed: number): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  let state = (seed + 7) * 2654435761;
  for (let i = indices.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // Avoid identical order to left column when possible
  if (length > 1 && indices.every((val, idx) => val === idx)) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  return indices;
}

export function MatchingExercise({
  pairs,
  languageCode,
  attempt,
  checked,
  onComplete,
  isSpeechSupported,
  onSpeak,
}: MatchingExerciseProps) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [selectedRight, setSelectedRight] = useState<number | null>(null);
  const [matchedIndices, setMatchedIndices] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<{
    left: number;
    right: number;
  } | null>(null);
  const [mistakes, setMistakes] = useState(0);

  const rightOrder = useMemo(() => {
    if (!isClient) return pairs.map((_, i) => i);
    const seed =
      attempt +
      pairs.reduce((acc, p) => acc + p.left.length * 17 + p.right.length * 31, 0);
    return seededOrder(pairs.length, seed);
  }, [pairs, attempt, isClient]);

  const matchedSet = new Set(matchedIndices);

  function evaluatePair(leftIdx: number, rightIdx: number) {
    if (leftIdx === rightIdx) {
      play("correct");
      const nextMatched = [...matchedIndices, leftIdx];
      setMatchedIndices(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setWrongPair(null);
      if (nextMatched.length === pairs.length) {
        onComplete(mistakes === 0);
      }
    } else {
      play("wrong");
      setMistakes((count) => count + 1);
      setWrongPair({ left: leftIdx, right: rightIdx });
      window.setTimeout(() => {
        setWrongPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 480);
    }
  }

  function handleLeftClick(index: number) {
    if (checked || matchedSet.has(index) || wrongPair) return;
    play("tap");
    if (isSpeechSupported) {
      onSpeak(pairs[index].left, languageCode);
    }
    if (selectedRight !== null) {
      evaluatePair(index, selectedRight);
    } else {
      setSelectedLeft(selectedLeft === index ? null : index);
    }
  }

  function handleRightClick(originalIndex: number) {
    if (checked || matchedSet.has(originalIndex) || wrongPair) return;
    play("tap");
    if (selectedLeft !== null) {
      evaluatePair(selectedLeft, originalIndex);
    } else {
      setSelectedRight(selectedRight === originalIndex ? null : originalIndex);
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-muted">
        <span>
          {t("lesson.matching.progress", {
            matched: matchedIndices.length,
            total: pairs.length,
          })}
        </span>
        {mistakes > 0 && (
          <span className="text-amber-600 dark:text-amber-400">
            {t("lesson.matching.mistakes", { count: mistakes })}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Left column: target language */}
        <div className="space-y-2.5">
          {pairs.map((pair, index) => {
            const matched = matchedSet.has(index);
            const selected = selectedLeft === index;
            const wrong = wrongPair?.left === index;
            const dir = getContentDir(pair.left, languageCode);
            const isRtl = isPureRtlText(pair.left, languageCode);

            return (
              <motion.button
                key={`left-${index}-${pair.left}`}
                type="button"
                disabled={matched || checked}
                onClick={() => handleLeftClick(index)}
                animate={
                  shouldReduceMotion || !wrong
                    ? undefined
                    : { x: [0, -6, 5, -3, 0] }
                }
                transition={{ duration: 0.35 }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border p-3.5 text-start text-sm font-bold transition ${
                  matched
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : wrong
                      ? "border-red-500 bg-red-500/10 text-red-600"
                      : selected
                        ? "border-primary bg-primary/10 ring-2 ring-primary/25"
                        : "border-border bg-surface hover:border-primary/50 hover:bg-background"
                }`}
              >
                <span
                  dir={dir}
                  className={`flex-1 ${isRtl ? "text-right leading-7" : ""}`}
                >
                  {pair.left}
                </span>
                {matched ? (
                  <Check size={16} className="shrink-0 text-emerald-500" />
                ) : (
                  <Volume2
                    size={14}
                    className="shrink-0 text-muted/70"
                    aria-hidden="true"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right column: translations */}
        <div className="space-y-2.5">
          {rightOrder.map((originalIndex) => {
            const pair = pairs[originalIndex];
            const matched = matchedSet.has(originalIndex);
            const selected = selectedRight === originalIndex;
            const wrong = wrongPair?.right === originalIndex;

            return (
              <motion.button
                key={`right-${originalIndex}-${pair.right}`}
                type="button"
                disabled={matched || checked}
                onClick={() => handleRightClick(originalIndex)}
                animate={
                  shouldReduceMotion || !wrong
                    ? undefined
                    : { x: [0, -6, 5, -3, 0] }
                }
                transition={{ duration: 0.35 }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border p-3.5 text-start text-sm font-semibold transition ${
                  matched
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : wrong
                      ? "border-red-500 bg-red-500/10 text-red-600"
                      : selected
                        ? "border-primary bg-primary/10 ring-2 ring-primary/25"
                        : "border-border bg-surface hover:border-primary/50 hover:bg-background"
                }`}
              >
                <span className="flex-1">{pair.right}</span>
                {matched && (
                  <Check size={16} className="shrink-0 text-emerald-500" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
