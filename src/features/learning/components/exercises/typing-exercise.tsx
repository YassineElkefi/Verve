"use client";

import { useRef, useState } from "react";
import { HelpCircle, Volume2 } from "lucide-react";

import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import {
  getSpecialCharactersForLanguage,
  isNonLatinLanguage,
} from "@/features/learning/lib/exercise-grading";
import { getContentDir, isPureRtlText } from "@/lib/bidi";

interface TypingExerciseProps {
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
  onSpeak: (text: string, lang?: string) => void;
}

export function TypingExercise({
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
}: TypingExerciseProps) {
  const { t } = useLocale();
  const { play } = useSoundEffects();
  const inputRef = useRef<HTMLInputElement>(null);
  const [showHint, setShowHint] = useState(false);

  const specialChars = getSpecialCharactersForLanguage(languageCode);
  const nonLatin = isNonLatinLanguage(languageCode);
  const inputDir = getContentDir(expectedAnswer, languageCode);

  function insertCharacter(char: string) {
    if (checked) return;
    play("tap");
    const input = inputRef.current;
    if (!input) {
      onChange(value + char);
      return;
    }
    const start = input.selectionStart ?? value.length;
    const end = input.selectionEnd ?? value.length;
    const next = value.slice(0, start) + char + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start + char.length, start + char.length);
    });
  }

  return (
    <div className="mt-6 space-y-4">
      <div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          disabled={checked}
          autoFocus
          dir={inputDir}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !checked && value.trim()) {
              event.preventDefault();
              onSubmit();
            }
          }}
          placeholder={t("lesson.typing.placeholder", {
            language: localizedLanguageName,
          })}
          aria-label={t("lesson.typing.inputLabel", {
            language: localizedLanguageName,
          })}
          className={`w-full rounded-xl border bg-background px-4 py-3.5 text-base font-semibold outline-none transition placeholder:font-normal placeholder:text-muted/70 focus:ring-2 ${
            checked
              ? isCorrect
                ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-red-500 bg-red-500/10 text-red-600 dark:text-red-300"
              : "border-border focus:border-primary focus:ring-primary/20"
          } ${isPureRtlText(expectedAnswer, languageCode) ? "text-right" : ""}`}
        />

        {nonLatin && !checked && (
          <p className="mt-2 text-xs text-muted">
            {t("lesson.typing.romanizationAccepted")}
          </p>
        )}
      </div>

      {specialChars.length > 0 && !checked && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold text-muted">
            {t("lesson.typing.specialChars")}
          </span>
          {specialChars.map((char) => (
            <button
              key={char}
              type="button"
              onClick={() => insertCharacter(char)}
              className="flex h-8 min-w-8 items-center justify-center rounded-lg border border-border bg-surface px-2 text-sm font-bold transition hover:border-primary hover:bg-primary/5"
            >
              {char}
            </button>
          ))}
        </div>
      )}

      {hint && !checked && (
        <div>
          <button
            type="button"
            onClick={() => {
              play("tap");
              setShowHint((visible) => !visible);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <HelpCircle size={14} />
            {showHint
              ? t("lesson.typing.hideHint")
              : t("lesson.typing.showHint")}
          </button>
          {showHint && (
            <p className="mt-1.5 rounded-lg bg-background px-3 py-2 text-xs text-muted">
              {t("lesson.pronunciation", { pronunciation: hint })}
            </p>
          )}
        </div>
      )}

      {checked && (accentHint || !isCorrect) && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              {accentHint
                ? t("lesson.typing.accentNote")
                : t("lesson.typing.correctAnswerLabel")}
            </p>
            <p
              dir={inputDir}
              className={`mt-1 text-base font-bold ${isPureRtlText(expectedAnswer, languageCode) ? "text-right" : ""}`}
            >
              {expectedAnswer}
            </p>
          </div>
          <button
            type="button"
            disabled={!isSpeechSupported}
            onClick={() => onSpeak(expectedAnswer, languageCode)}
            aria-label={t("lesson.listenToTerm", { term: expectedAnswer })}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20 disabled:opacity-40"
          >
            <Volume2 size={16} className={isSpeaking ? "animate-pulse" : ""} />
          </button>
        </div>
      )}
    </div>
  );
}
