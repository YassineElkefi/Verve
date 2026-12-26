"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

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

function getRecognitionErrorMessage(error: string) {
  switch (error) {
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone access was denied. Check your browser permissions and try again.";
    case "no-speech":
      return "We didn’t hear anything. Try again in a quiet place.";
    case "audio-capture":
      return "No microphone was found. Check your microphone and try again.";
    case "network":
      return "Speech recognition couldn’t connect. Please try again later.";
    default:
      return "Speech recognition stopped unexpectedly. Please try again.";
  }
}

export function useSpeechRecognition(languageCode: string) {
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
          setError("No speech could be recognized. Please try again.");
          setStatus("error");
        }
      };
      recognition.onerror = (event) => {
        setError(getRecognitionErrorMessage(event.error));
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
          ? `Could not start speech recognition: ${error.message}`
          : "Could not start speech recognition. Please try again.",
      );
    }
  }, [languageCode]);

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

export function useGermanSpeechRecognition() {
  return useSpeechRecognition("de-DE");
}
