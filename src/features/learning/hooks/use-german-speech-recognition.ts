"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { translate } from "@/lib/i18n/dictionary";
import {
  DEFAULT_LOCALE,
  getActiveAppLocale,
  type AppLocale,
} from "@/lib/i18n/locales";

interface SpeechRecognitionResultEvent extends Event {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;
type SpeechRecognitionWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};
type RecognitionStatus = "idle" | "listening" | "result" | "error";

function discardRecognition(recognition: SpeechRecognitionInstance | null) {
  if (!recognition) return;

  recognition.onresult = null;
  recognition.onerror = null;
  recognition.onend = null;

  try {
    recognition.abort();
  } catch {
    // The recognition session may already have ended.
  }
}

function getSpeechRecognitionConstructor() {
  if (typeof window === "undefined") return null;

  const speechWindow = window as SpeechRecognitionWindow;
  return (
    speechWindow.SpeechRecognition ??
    speechWindow.webkitSpeechRecognition ??
    null
  );
}

function subscribeToSpeechRecognitionSupport() {
  return () => {};
}

function getSpeechRecognitionSupportSnapshot() {
  return getSpeechRecognitionConstructor() !== null;
}

function getRecognitionErrorMessage(error: string, locale: AppLocale) {
  switch (error) {
    case "not-allowed":
    case "service-not-allowed":
      return translate(locale, "speech.error.notAllowed");
    case "no-speech":
      return translate(locale, "speech.error.noSpeech");
    case "audio-capture":
      return translate(locale, "speech.error.audioCapture");
    case "network":
      return translate(locale, "speech.error.network");
    default:
      return translate(locale, "speech.error.unexpected");
  }
}

export function useSpeechRecognition(
  languageCode: string,
  locale: AppLocale = DEFAULT_LOCALE,
) {
  const isSupported = useSyncExternalStore(
    subscribeToSpeechRecognitionSupport,
    getSpeechRecognitionSupportSnapshot,
    () => false,
  );
  const [status, setStatus] = useState<RecognitionStatus>("idle");
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState("");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const reset = useCallback(() => {
    discardRecognition(recognitionRef.current);
    recognitionRef.current = null;
    setStatus("idle");
    setTranscript("");
    setError("");
  }, []);

  const start = useCallback(() => {
    const SpeechRecognition = getSpeechRecognitionConstructor();
    if (!SpeechRecognition) return;

    discardRecognition(recognitionRef.current);
    setTranscript("");
    setError("");
    setStatus("listening");

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = languageCode;
      recognition.interimResults = false;
      recognition.continuous = false;
      recognition.onresult = (event) => {
        const result = event.results[0]?.[0]?.transcript.trim() ?? "";
        if (result) {
          setTranscript(result);
          setStatus("result");
        } else {
          setError(translate(locale, "speech.error.noTranscript"));
          setStatus("error");
        }
      };
      recognition.onerror = (event) => {
        setError(getRecognitionErrorMessage(event.error, locale));
        setStatus("error");
      };
      recognition.onend = () => {
        setStatus((current) => (current === "listening" ? "idle" : current));
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (error) {
      recognitionRef.current = null;
      setStatus("error");
      setError(
        error instanceof Error
          ? translate(locale, "speech.error.startFailed", {
              message: error.message,
            })
          : translate(locale, "speech.error.startFailedGeneric"),
      );
    }
  }, [languageCode, locale]);

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  useEffect(
    () => () => {
      discardRecognition(recognitionRef.current);
      recognitionRef.current = null;
    },
    [],
  );

  return {
    isSupported,
    isListening: status === "listening",
    hasResult: status === "result",
    transcript,
    error,
    start,
    stop,
    reset,
  };
}

export function useGermanSpeechRecognition(locale?: AppLocale) {
  return useSpeechRecognition("de-DE", locale ?? getActiveAppLocale());
}
