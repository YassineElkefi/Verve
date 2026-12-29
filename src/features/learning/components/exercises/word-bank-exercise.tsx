"use client";

import { useMemo, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw, Volume2 } from "lucide-react";

import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import { getContentDir, isPureRtlText } from "@/lib/bidi";

interface WordBankExerciseProps {
  tokens: readonly string[];
  distractors: readonly string[];
  selectedIndices: number[];
  onChangeSelected: (indices: number[]) => void;
  checked: boolean;
  isCorrect: boolean;
  languageCode: string;
  attempt: number;
  isSpeechSupported: boolean;
  isSpeaking: boolean;
  onSpeak: (text: string, lang?: string) => void;
}

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function seededShuffle<T>(items: readonly T[], seed: number): T[] {
  const copy = [...items];
  let state = (seed + 1) * 2654435761;
  for (let i = copy.length - 1; i > 0; i--) {
    state = (state * 1664525 + 1013904223) >>> 0;
    const j = state % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function WordBankExercise({
  tokens,
  distractors,
  selectedIndices,
  onChangeSelected,
  checked,
  isCorrect,
  languageCode,
  attempt,
  isSpeechSupported,
  isSpeaking,
  onSpeak,
}: WordBankExerciseProps) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const bank = useMemo(() => {
    const combined = [...tokens, ...distractors];
    if (!isClient) return combined;
    const seed =
      attempt +
      combined.reduce((acc, item) => acc + item.length * 31 + item.charCodeAt(0), 0);
    return seededShuffle(combined, seed);
  }, [tokens, distractors, isClient, attempt]);

  const expectedSentence = tokens.join(" ");
  const contentDir = getContentDir(expectedSentence, languageCode);
  const isRtl = isPureRtlText(expectedSentence, languageCode);
  const selectedSet = new Set(selectedIndices);

  function addTile(bankIndex: number) {
    if (checked || selectedSet.has(bankIndex)) return;
    play("tap");
    onChangeSelected([...selectedIndices, bankIndex]);
    if (isSpeechSupported) {
      onSpeak(bank[bankIndex], languageCode);
    }
  }

  function removeTile(positionInAnswer: number) {
    if (checked) return;
    play("tap");
    onChangeSelected(
      selectedIndices.filter((_, idx) => idx !== positionInAnswer),
    );
  }

  return (
    <div className="mt-6 space-y-5">
      {/* Answer construction tray */}
      <div
        dir={contentDir}
        className={`min-h-[76px] rounded-2xl border-2 border-dashed p-3.5 transition ${
          checked
            ? isCorrect
              ? "border-emerald-500 bg-emerald-500/10"
              : "border-red-500 bg-red-500/10"
            : "border-border bg-background"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          {selectedIndices.length === 0 ? (
            <span className="py-1.5 text-sm text-muted">
              {t("lesson.wordBank.emptyTray")}
            </span>
          ) : (
            selectedIndices.map((bankIndex, pos) => (
              <motion.button
                key={`${bankIndex}-${pos}`}
                type="button"
                disabled={checked}
                onClick={() => removeTile(pos)}
                initial={shouldReduceMotion ? false : { scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.15 }}
                className={`rounded-xl border px-3.5 py-2 text-sm font-bold shadow-sm transition ${
                  checked
                    ? isCorrect
                      ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : "border-red-500/40 bg-red-500/15 text-red-600 dark:text-red-300"
                    : "border-primary/40 bg-surface text-foreground hover:border-primary hover:bg-primary/5"
                }`}
              >
                {bank[bankIndex]}
              </motion.button>
            ))
          )}
        </div>
      </div>

      {!checked && selectedIndices.length > 0 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              play("tap");
              onChangeSelected([]);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-foreground"
          >
            <RotateCcw size={13} />
            {t("lesson.wordBank.clear")}
          </button>
        </div>
      )}

      {/* Available word tiles */}
      <div
        dir={contentDir}
        className="flex flex-wrap gap-2.5 rounded-2xl bg-background/60 p-4"
      >
        {bank.map((word, index) => {
          const used = selectedSet.has(index);
          return (
            <motion.button
              key={`${word}-${index}`}
              type="button"
              disabled={checked || used}
              onClick={() => addTile(index)}
              whileHover={shouldReduceMotion || checked || used ? undefined : { y: -2 }}
              whileTap={shouldReduceMotion || checked || used ? undefined : { scale: 0.96 }}
              className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                used
                  ? "border-dashed border-border bg-transparent text-transparent select-none"
                  : "border-border bg-surface text-foreground shadow-sm hover:border-primary/60 hover:bg-primary/5 disabled:opacity-50"
              }`}
            >
              {word}
            </motion.button>
          );
        })}
      </div>

      {checked && !isCorrect && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              {t("lesson.wordBank.correctOrder")}
            </p>
            <p
              dir={contentDir}
              className={`mt-1 text-base font-bold ${isRtl ? "text-right" : ""}`}
            >
              {expectedSentence}
            </p>
          </div>
          <button
            type="button"
            disabled={!isSpeechSupported}
            onClick={() => onSpeak(expectedSentence, languageCode)}
            aria-label={t("lesson.listenToExample")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20 disabled:opacity-40"
          >
            <Volume2 size={16} className={isSpeaking ? "animate-pulse" : ""} />
          </button>
        </div>
      )}
    </div>
  );
}

export function getWordBankValues(
  tokens: readonly string[],
  distractors: readonly string[],
  selectedIndices: readonly number[],
  attempt: number,
  isClient: boolean,
): string[] {
  const combined = [...tokens, ...distractors];
  const bank = isClient
    ? seededShuffle(
        combined,
        attempt +
          combined.reduce(
            (acc, item) => acc + item.length * 31 + item.charCodeAt(0),
            0,
          ),
      )
    : combined;
  return selectedIndices.map((idx) => bank[idx]).filter(Boolean);
}
