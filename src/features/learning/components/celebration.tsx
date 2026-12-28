"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Sparkles, Trophy } from "lucide-react";

const PARTICLE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const CONFETTI_COLORS = [
  "#10b981",
  "#f5b942",
  "#34d399",
  "#3b82f6",
  "#f472b6",
  "#a78bfa",
];

/** Playful burst shown when an answer or conversation turn is accepted. */
export function SuccessBurst({ compact = false }: { compact?: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const size = compact ? "h-9 w-9" : "h-14 w-14";

  return (
    <motion.div
      aria-hidden="true"
      initial={shouldReduceMotion ? false : { scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 460, damping: 18 }}
      className={`relative flex shrink-0 items-center justify-center ${size}`}
    >
      {!shouldReduceMotion && (
        <>
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-emerald-400/70"
            initial={{ scale: 0.5, opacity: 0.9 }}
            animate={{ scale: 2.1, opacity: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
          />
          {PARTICLE_ANGLES.map((angle, index) => {
            const radians = (angle * Math.PI) / 180;
            const distance = compact ? 22 : 36;
            return (
              <motion.span
                key={angle}
                className="absolute h-1.5 w-1.5 rounded-full bg-emerald-400"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(radians) * distance,
                  y: Math.sin(radians) * distance,
                  opacity: 0,
                  scale: 0.3,
                }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.015,
                  ease: "easeOut",
                }}
              />
            );
          })}
        </>
      )}
      <motion.span
        className="relative flex h-full w-full items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
        initial={shouldReduceMotion ? false : { scale: 0.5, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 14, delay: 0.04 }}
      >
        <Check
          size={compact ? 18 : 28}
          strokeWidth={3}
          className={compact ? "" : "drop-shadow-sm"}
        />
      </motion.span>
    </motion.div>
  );
}

interface ConfettiPiece {
  id: number;
  x: number;
  delay: number;
  duration: number;
  rotation: number;
  color: string;
  size: number;
  round: boolean;
}

/** Confetti shower for lesson / conversation completion, reduced-motion aware. */
export function ConfettiCelebration({ count = 34 }: { count?: number }) {
  const shouldReduceMotion = useReducedMotion();
  const pieces = useMemo<ConfettiPiece[]>(() => {
    // Deterministic pseudo-random layout so SSR and client renders match.
    return Array.from({ length: count }, (_, id) => {
      const seed = (id * 9301 + 49297) % 233280;
      const fraction = seed / 233280;
      const nextSeed = ((id + 17) * 9301 + 49297) % 233280;
      const nextFraction = nextSeed / 233280;
      return {
        id,
        x: fraction * 100,
        delay: (id % 9) * 0.075,
        duration: 1.7 + nextFraction * 1.1,
        rotation: (fraction - 0.5) * 720,
        color: CONFETTI_COLORS[id % CONFETTI_COLORS.length],
        size: 6 + Math.round(nextFraction * 6),
        round: id % 3 === 0,
      };
    });
  }, [count]);

  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden"
    >
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          className={`absolute -top-6 ${piece.round ? "rounded-full" : "rounded-[2px]"}`}
          style={{
            left: `${piece.x}%`,
            width: piece.size,
            height: piece.size * (piece.round ? 1 : 1.6),
            backgroundColor: piece.color,
          }}
          initial={{ y: -20, opacity: 0, rotate: 0 }}
          animate={{
            y: [0, 280],
            x: [0, piece.rotation * 0.12],
            opacity: [0, 1, 1, 0],
            rotate: piece.rotation,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeIn",
          }}
        />
      ))}
    </div>
  );
}

/** Animated trophy badge for completed lessons and conversations. */
export function CompletionBadge() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { scale: 0.5, rotate: -14, y: 12 }}
      animate={{ scale: 1, rotate: 0, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 14,
      }}
      className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary/25 via-emerald-400/15 to-accent/25 text-primary shadow-xl shadow-primary/10 ring-1 ring-primary/20"
    >
      <motion.div
        animate={
          shouldReduceMotion ? undefined : { scale: [1, 1.08, 1], rotate: [-4, 4, -4] }
        }
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Trophy size={44} strokeWidth={1.9} />
      </motion.div>
      {!shouldReduceMotion && (
        <>
          <motion.span
            aria-hidden="true"
            className="absolute -right-3 -top-3 text-accent"
            animate={{ rotate: [0, 18, -10, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={24} />
          </motion.span>
          <motion.span
            aria-hidden="true"
            className="absolute -bottom-2 -left-3 text-primary"
            animate={{ rotate: [0, -16, 8, 0], scale: [1, 1.12, 1] }}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.3,
            }}
          >
            <Sparkles size={18} />
          </motion.span>
        </>
      )}
    </motion.div>
  );
}
