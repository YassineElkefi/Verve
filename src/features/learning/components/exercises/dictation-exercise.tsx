"use client";

import { Turtle, Volume2 } from "lucide-react";

import { useLocale } from "@/providers/locale-provider";
import { TypingExercise } from "./typing-exercise";

interface DictationExerciseProps {
  audioText: string;
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  checked: boolean;
  isCorrect: boolean;
  accentHint: boolean;
  expectedAnswer: string;
  hint?: string;
  languageCode: string;
  localizedLanguageName: string;
  isSpeechSupported: boolean;
  isSpeaking: boolean;
  onSpeak: (text: string, lang?: string, options?: { rate?: number }) => void;
}

export function DictationExercise({
  audioText,
  value,
  onChange,
  onSubmit,
  checked,
  isCorrect,
  accentHint,
  expectedAnswer,
  hint,
  languageCode,
  localizedLanguageName,
  isSpeechSupported,
  isSpeaking,
  onSpeak,
}: DictationExerciseProps) {
  const { t } = useLocale();

  return (
    <div className="mt-5">
      <div className="flex flex-col items-center rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center">
        <span className="text-xs font-bold tracking-wider text-primary">
          {t("lesson.dictation.tag")}
        </span>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={!isSpeechSupported}
            onClick={() => onSpeak(audioText, languageCode, { rate: 1 })}
            aria-label={t("lesson.listenToAudio", {
              language: localizedLanguageName,
            })}
            className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Volume2 size={18} className={isSpeaking ? "animate-pulse" : ""} />
            {t("lesson.playButton")}
          </button>

          <button
            type="button"
            disabled={!isSpeechSupported}
            onClick={() => onSpeak(audioText, languageCode, { rate: 0.72 })}
            aria-label={t("lesson.dictation.playSlow")}
            className="flex items-center gap-2 rounded-xl border border-primary/30 bg-surface px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Turtle size={17} />
            {t("lesson.dictation.slow")}
          </button>
        </div>

        {!isSpeechSupported && (
          <p className="mt-2 text-xs text-muted">
            {t("lesson.audioUnavailable")}
          </p>
        )}
      </div>

      <TypingExercise
        value={value}
        onChange={onChange}
        onSubmit={onSubmit}
        checked={checked}
        isCorrect={isCorrect}
        accentHint={accentHint}
        expectedAnswer={expectedAnswer}
        hint={hint}
        languageCode={languageCode}
        localizedLanguageName={localizedLanguageName}
        isSpeechSupported={isSpeechSupported}
        isSpeaking={isSpeaking}
        onSpeak={(text, lang) => onSpeak(text, lang)}
      />
    </div>
  );
}
