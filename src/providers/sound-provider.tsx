"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import { playSound, type SoundEffect } from "@/lib/sound-effects";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import type { UserPreferences } from "@/features/settings/types/preferences";

interface SoundContextValue {
  soundEnabled: boolean;
  play: (effect: SoundEffect) => void;
  setSoundEnabled: (enabled: boolean) => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const { preferences, savePreferences } = useUserPreferences();
  const soundEnabled = preferences.soundEnabled;

  const play = useCallback(
    (effect: SoundEffect) => playSound(effect, soundEnabled),
    [soundEnabled],
  );

  const setSoundEnabled = useCallback(
    (enabled: boolean) => {
      playSound(enabled ? "reveal" : "tap", enabled);
      const next: UserPreferences = { ...preferences, soundEnabled: enabled };
      void savePreferences(next);
    },
    [preferences, savePreferences],
  );

  const value = useMemo<SoundContextValue>(
    () => ({ soundEnabled, play, setSoundEnabled }),
    [soundEnabled, play, setSoundEnabled],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSoundEffects(): SoundContextValue {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSoundEffects must be used inside SoundProvider.");
  }
  return context;
}
