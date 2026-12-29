"use client";

export type SoundEffect =
  | "correct"
  | "wrong"
  | "complete"
  | "achievement"
  | "tap"
  | "nav"
  | "reveal"
  | "record"
  | "save"
  | "error";

interface Tone {
  frequency: number;
  start: number;
  duration: number;
  type?: OscillatorType;
  gain?: number;
}

/**
 * Short, gentle tones synthesized with the Web Audio API.
 * No audio files to download, and sounds are only created after a user gesture.
 */
const soundScores: Record<SoundEffect, Tone[]> = {
  correct: [
    { frequency: 523.25, start: 0, duration: 0.12, type: "triangle", gain: 0.7 },
    { frequency: 659.25, start: 0.075, duration: 0.13, type: "triangle", gain: 0.75 },
    { frequency: 783.99, start: 0.15, duration: 0.2, type: "sine", gain: 0.85 },
  ],
  wrong: [
    { frequency: 329.63, start: 0, duration: 0.14, type: "sine", gain: 0.65 },
    { frequency: 261.63, start: 0.11, duration: 0.22, type: "sine", gain: 0.6 },
  ],
  complete: [
    { frequency: 523.25, start: 0, duration: 0.14, type: "triangle" },
    { frequency: 659.25, start: 0.1, duration: 0.14, type: "triangle" },
    { frequency: 783.99, start: 0.2, duration: 0.14, type: "triangle" },
    { frequency: 1046.5, start: 0.3, duration: 0.36, type: "sine", gain: 0.9 },
  ],
  achievement: [
    { frequency: 783.99, start: 0, duration: 0.11, type: "sine" },
    { frequency: 987.77, start: 0.08, duration: 0.11, type: "sine" },
    { frequency: 1174.66, start: 0.16, duration: 0.13, type: "sine" },
    { frequency: 1567.98, start: 0.25, duration: 0.32, type: "sine", gain: 0.75 },
  ],
  tap: [{ frequency: 440, start: 0, duration: 0.055, type: "sine", gain: 0.35 }],
  nav: [
    { frequency: 392, start: 0, duration: 0.07, type: "sine", gain: 0.4 },
    { frequency: 523.25, start: 0.05, duration: 0.09, type: "sine", gain: 0.45 },
  ],
  reveal: [
    { frequency: 587.33, start: 0, duration: 0.09, type: "triangle", gain: 0.45 },
    { frequency: 880, start: 0.07, duration: 0.12, type: "sine", gain: 0.5 },
  ],
  record: [
    { frequency: 659.25, start: 0, duration: 0.09, type: "sine", gain: 0.55 },
    { frequency: 493.88, start: 0.08, duration: 0.12, type: "sine", gain: 0.5 },
  ],
  save: [
    { frequency: 523.25, start: 0, duration: 0.1, type: "sine", gain: 0.55 },
    { frequency: 783.99, start: 0.08, duration: 0.16, type: "sine", gain: 0.6 },
  ],
  error: [
    { frequency: 246.94, start: 0, duration: 0.16, type: "triangle", gain: 0.5 },
    { frequency: 196, start: 0.12, duration: 0.22, type: "sine", gain: 0.45 },
  ],
};

const MASTER_GAIN = 0.16;
const MIN_INTERVAL_MS = 45;
const lastPlayed = new Map<SoundEffect, number>();

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") {
    void audioContext.resume().catch(() => {});
  }
  return audioContext;
}

export function playSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled || typeof window === "undefined") return;

  const now = performance.now();
  const previous = lastPlayed.get(effect) ?? 0;
  if (now - previous < MIN_INTERVAL_MS) return;
  lastPlayed.set(effect, now);

  const context = getAudioContext();
  if (!context) return;

  const base = context.currentTime + 0.005;
  for (const tone of soundScores[effect]) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const peak = MASTER_GAIN * (tone.gain ?? 1);
    const start = base + tone.start;
    const end = start + tone.duration;

    oscillator.type = tone.type ?? "sine";
    oscillator.frequency.setValueAtTime(tone.frequency, start);

    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(peak, start + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);

    oscillator.connect(envelope);
    envelope.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(end + 0.01);
    oscillator.onended = () => {
      oscillator.disconnect();
      envelope.disconnect();
    };
  }
}
