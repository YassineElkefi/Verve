"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, Bell } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTheme } from "@/providers/theme-provider";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";

interface AppHeaderProps {
  onMenuClick: () => void;
  mobileMenuOpen: boolean;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

export function AppHeader({
  onMenuClick,
  mobileMenuOpen,
  menuButtonRef,
}: AppHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { preferences } = useUserPreferences();
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const pageTitle = pathname.startsWith("/learn/")
    ? "Lesson room"
    : {
        "/dashboard": "Dashboard",
        "/courses": "My courses",
        "/vocabulary": "Vocabulary",
        "/revision": "Revision",
        "/progress": "My progress",
        "/achievements": "Achievements",
        "/settings": "Settings",
      }[pathname] ?? "Your learning space";

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-surface/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <button
          ref={menuButtonRef}
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-expanded={mobileMenuOpen}
          aria-controls="app-navigation"
          className="rounded-xl p-2 text-muted transition hover:bg-background lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="text-xs font-medium text-muted">YOUR LEARNING SPACE</p>
          <h2 className="text-sm font-bold sm:text-base">{pageTitle}</h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <motion.button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          whileHover={shouldReduceMotion ? undefined : { rotate: 12, scale: 1.05 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </motion.button>

        <motion.button
          aria-label="Notifications"
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-surface bg-primary" />
        </motion.button>

        <div className="hidden h-8 w-px bg-border sm:block" />

        <div className="flex items-center gap-2 rounded-xl p-1.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {preferences.displayName.charAt(0).toUpperCase()}
          </div>
          <div className="hidden text-left sm:block">
            <p className="max-w-32 truncate text-xs font-bold">
              {preferences.displayName}
            </p>
            <p className="text-[10px] text-muted">German beginner</p>
          </div>
        </div>
      </div>
    </header>
  );
}