
"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

import { AppHeader } from "./app-header";
import { AppSidebar } from "./app-sidebar";
import { AchievementCelebration } from "@/features/gamification/hooks/use-achievements";
import { useLearningProgress } from "@/features/progress/hooks/use-learning-progress";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();

  const { error: progressError } = useLearningProgress();
  const { isLocaleTransitioning } = useLocale();
  const { play } = useSoundEffects();

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const wasMobileOpen = useRef(false);

  useEffect(() => {
    if (mobileOpen) {
      wasMobileOpen.current = true;
      closeButtonRef.current?.focus();

      const handleNavigationKeys = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          setMobileOpen(false);
          return;
        }

        if (event.key !== "Tab") return;

        const focusable = sidebarRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      };

      window.addEventListener("keydown", handleNavigationKeys);

      return () =>
        window.removeEventListener("keydown", handleNavigationKeys);
    }

    if (wasMobileOpen.current) {
      wasMobileOpen.current = false;
      menuButtonRef.current?.focus();
    }
  }, [mobileOpen]);

  return (
    <div
      data-locale-transitioning={
        isLocaleTransitioning ? "true" : "false"
      }
      className="min-h-screen bg-background"
    >
      <AppSidebar
        mobileOpen={mobileOpen}
        onClose={() => {
          play("tap");
          setMobileOpen(false);
        }}
        closeButtonRef={closeButtonRef}
        sidebarRef={sidebarRef}
      />

      <div className="min-h-screen lg:ps-[260px]">
        <AppHeader
          onMenuClick={() => {
            play("tap");
            setMobileOpen(true);
          }}
          mobileMenuOpen={mobileOpen}
          menuButtonRef={menuButtonRef}
        />

        <motion.main
          key={pathname}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.24,
          }}
          className="page-canvas locale-transition-surface mx-auto w-full max-w-[1500px] px-5 py-7 sm:px-8 sm:py-9 lg:px-10"
        >
          {progressError && (
            <p
              role="alert"
              className="mb-5 rounded-xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger"
            >
              {progressError}
            </p>
          )}

          {children}
        </motion.main>
      </div>

      <AchievementCelebration />
    </div>
  );
}
