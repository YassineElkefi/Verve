
"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

function subscribeToSpeechSupport() {
  return () => {};
}

function getSpeechSupportSnapshot() {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window
  );
}

export function useLanguageSpeech(languageCode: string) {
  const isSupported = useSyncExternalStore(
    subscribeToSpeechSupport,
    getSpeechSupportSnapshot,
    () => false,
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!isSupported) return;

    const synthesis = window.speechSynthesis;
    const loadVoices = () => {
      synthesis.getVoices();
    };

    synthesis.addEventListener("voiceschanged", loadVoices);
    loadVoices();

    return () => {
      synthesis.removeEventListener("voiceschanged", loadVoices);
      synthesis.cancel();
    };
  }, [isSupported]);

  const speak = useCallback(
    (text: string) => {
      if (!isSupported || !text.trim()) return;

      const synthesis = window.speechSynthesis;
      synthesis.cancel();

      const letterNames: Record<string, string> = {
        A: "Ah",
        B: "Beh",
        C: "Tseh",
        D: "Deh",
        E: "Eh",
        F: "Eff",
        G: "Geh",
        H: "Ha",
        I: "Ee",
        J: "Jott",
        K: "Ka",
        L: "Ell",
        M: "Emm",
        N: "Enn",
        O: "Oh",
        P: "Pe",
        Q: "Ku",
        R: "Err",
        S: "Ess",
        T: "Te",
        U: "Uh",
        V: "Fau",
        W: "We",
        X: "Iks",
        Y: "Upsilon",
        Z: "Tset",
        Ä: "Ähm",
        Ö: "Öhm",
        Ü: "Ühm",
        ß: "Es-tset",
      };
      const trimmedText = text.trim();
      const spokenText =
        languageCode.toLowerCase().startsWith("de") && trimmedText.length === 1
          ? (letterNames[trimmedText.toUpperCase()] ?? trimmedText)
          : trimmedText;

      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = languageCode;
      utterance.rate = 0.75;
      utterance.pitch = 1;

      const voices = synthesis.getVoices();
      const languagePrefix = languageCode.split("-")[0].toLowerCase();
      const languageVoice =
        voices.find(
          (voice) =>
            voice.lang.toLowerCase().replace("_", "-") === languageCode.toLowerCase(),
        ) ??
        voices.find((voice) =>
          voice.lang.toLowerCase().replace("_", "-").startsWith(languagePrefix),
        );

      if (languageVoice) {
        utterance.voice = languageVoice;
        utterance.lang = languageVoice.lang;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      synthesis.speak(utterance);
    },
    [isSupported, languageCode],
  );

  const stop = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return {
    speak,
    stop,
    isSpeaking,
    isSupported,
  };
}

export function useGermanSpeech() {
  return useLanguageSpeech("de-DE");
}
