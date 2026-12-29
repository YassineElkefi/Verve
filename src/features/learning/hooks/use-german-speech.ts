"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

export type SpeechEngine = "neural" | "browser";

interface PlaybackController {
  stop: () => void;
}

let activePlayback: PlaybackController | null = null;

function subscribeToSpeechSupport() {
  return () => {};
}

function getSpeechSupportSnapshot() {
  return (
    typeof window !== "undefined" &&
    ("Audio" in window || "speechSynthesis" in window)
  );
}

function getServerSpeechSupport() {
  return false;
}

function getBrowserVoice(languageCode: string): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return undefined;
  }
  const voices = window.speechSynthesis.getVoices();
  const target = languageCode.toLowerCase();
  const prefix = target.split("-")[0];
  return (
    voices.find((voice) => voice.lang.toLowerCase().replace("_", "-") === target) ??
    voices.find((voice) =>
      voice.lang.toLowerCase().replace("_", "-").startsWith(prefix),
    )
  );
}

function speakWithBrowser(text: string, languageCode: string, rate = 1) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  const synthesis = window.speechSynthesis;
  synthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = languageCode;
  utterance.rate = Math.max(0.5, Math.min(1.5, 0.92 * rate));
  const voice = getBrowserVoice(languageCode);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  }
  synthesis.speak(utterance);
  return true;
}

export function useLanguageSpeech(languageCode: string) {
  const isSupported = useSyncExternalStore(
    subscribeToSpeechSupport,
    getSpeechSupportSnapshot,
    getServerSpeechSupport,
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [engine, setEngine] = useState<SpeechEngine | null>(null);
  const mountedRef = useRef(true);
  const controllerRef = useRef<PlaybackController | null>(null);

  const stop = useCallback(() => {
    const playback = activePlayback;
    if (playback) {
      playback.stop();
      activePlayback = null;
    }
    controllerRef.current = null;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (mountedRef.current) {
      setIsSpeaking(false);
      setEngine(null);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      const playback = activePlayback;
      if (playback && playback === controllerRef.current) {
        playback.stop();
        activePlayback = null;
      }
      controllerRef.current = null;
    };
  }, []);

  const speak = useCallback(
    async (
      text: string,
      speechLanguageCode = languageCode,
      options?: { rate?: number },
    ) => {
      const trimmed = text.trim();
      if (!trimmed || typeof window === "undefined") return;
      const rate = options?.rate ?? 1;

      stop();

      let cancelled = false;
      let audio: HTMLAudioElement | null = null;
      let objectUrl: string | null = null;
      const abortController = new AbortController();

      const controller: PlaybackController = {
        stop: () => {
          cancelled = true;
          abortController.abort();
          if (audio) {
            audio.pause();
            audio.src = "";
          }
          if (objectUrl) URL.revokeObjectURL(objectUrl);
          if (typeof window !== "undefined" && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
          }
        },
      };
      activePlayback = controller;
      controllerRef.current = controller;

      const finish = () => {
        if (cancelled || activePlayback !== controller) return;
        activePlayback = null;
        controllerRef.current = null;
        if (mountedRef.current) {
          setIsSpeaking(false);
          setEngine(null);
        }
      };

      const fallbackToBrowser = () => {
        if (cancelled || activePlayback !== controller) return;
        if (!speakWithBrowser(trimmed, speechLanguageCode, rate)) {
          finish();
          return;
        }
        if (mountedRef.current) {
          setIsSpeaking(true);
          setEngine("browser");
        }
        // Browser speech synthesis has no reliable completion event across engines.
        // Poll until speech finishes or another playback takes over.
        const poll = window.setInterval(() => {
          if (cancelled || activePlayback !== controller) {
            window.clearInterval(poll);
            return;
          }
          if (!window.speechSynthesis.speaking) {
            window.clearInterval(poll);
            finish();
          }
        }, 250);
      };

      if (mountedRef.current) {
        setIsSpeaking(true);
        setEngine("neural");
      }

      try {
        const response = await fetch(
          `/api/tts?lang=${encodeURIComponent(speechLanguageCode)}&text=${encodeURIComponent(trimmed)}`,
          { signal: abortController.signal },
        );
        if (!response.ok) throw new Error("Neural speech unavailable");
        const blob = await response.blob();
        if (cancelled || activePlayback !== controller) return;

        objectUrl = URL.createObjectURL(blob);
        audio = new Audio(objectUrl);
        audio.playbackRate = Math.max(0.5, Math.min(1.5, rate));
        audio.onended = () => {
          if (objectUrl) URL.revokeObjectURL(objectUrl);
          objectUrl = null;
          finish();
        };
        audio.onerror = () => {
          if (objectUrl) URL.revokeObjectURL(objectUrl);
          objectUrl = null;
          fallbackToBrowser();
        };

        try {
          await audio.play();
        } catch {
          fallbackToBrowser();
        }
      } catch {
        if (!cancelled && activePlayback === controller) {
          fallbackToBrowser();
        }
      }
    },
    [languageCode, stop],
  );

  return { speak, stop, isSupported, isSpeaking, engine };
}

export function useGermanSpeech() {
  return useLanguageSpeech("de-DE");
}
