"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, Bell, LogOut, Volume2, VolumeX } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "@/providers/theme-provider";
import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import { useUserPreferences } from "@/features/settings/hooks/use-user-preferences";
import { UserAvatar } from "@/components/ui/user-avatar";
import { LocaleSwitcher } from "./locale-switcher";
import { requestJson } from "@/lib/api-client";
import { resetAccountData } from "@/lib/account-client";
import type { MessageKey } from "@/lib/i18n/dictionary";

interface AppHeaderProps {
  onMenuClick: () => void;
  mobileMenuOpen: boolean;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

const titleKeys: Record<string, MessageKey> = {
  "/dashboard": "header.title.dashboard",
  "/courses": "header.title.courses",
  "/vocabulary": "header.title.vocabulary",
  "/revision": "header.title.revision",
  "/conversations": "header.title.conversations",
  "/placement-test": "header.title.placement-test",
  "/progress": "header.title.progress",
  "/achievements": "header.title.achievements",
  "/settings": "header.title.settings",
};

export function AppHeader({
  onMenuClick,
  mobileMenuOpen,
  menuButtonRef,
}: AppHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLocale();
  const { soundEnabled, setSoundEnabled, play } = useSoundEffects();
  const { preferences } = useUserPreferences();
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const pageTitle = t(
    pathname.startsWith("/learn/")
      ? "header.title.lesson"
      : (titleKeys[pathname] ?? "header.title.default"),
  );

  async function signOut() {
    setSignOutError(null);
    try {
      await requestJson("/api/auth/logout", { method: "POST" });
      resetAccountData();
      router.replace("/login");
    } catch (error) {
      setSignOutError(
        error instanceof Error ? error.message : t("header.couldNotSignOut"),
      );
    }
  }

  return (
    <header className="locale-transition-surface sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-surface/90 px-5 backdrop-blur-xl sm:px-8">      
      <div className="flex items-center gap-3">
        <button
          ref={menuButtonRef}
          onClick={onMenuClick}
          aria-label={t("nav.openNavigation")}
          aria-expanded={mobileMenuOpen}
          aria-controls="app-navigation"
          className="rounded-xl p-2 text-muted transition hover:bg-background lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="text-xs font-medium text-muted">
            {t("nav.yourLearningSpace")}
          </p>
          <h2 className="text-sm font-bold sm:text-base">{pageTitle}</h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {signOutError && (
          <span role="alert" className="max-w-40 text-xs text-danger">
            {signOutError}
          </span>
        )}
        <div className="hidden sm:block">
          <LocaleSwitcher compact />
        </div>
        <motion.button
          type="button"
          onClick={() => {
            play("tap");
            toggleTheme();
          }}
          aria-label={t("nav.toggleTheme")}
          whileHover={shouldReduceMotion ? undefined : { rotate: 12, scale: 1.05 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </motion.button>

        <motion.button
          type="button"
          onClick={() => setSoundEnabled(!soundEnabled)}
          aria-label={t("nav.toggleSound")}
          aria-pressed={soundEnabled}
          title={soundEnabled ? t("nav.soundOn") : t("nav.soundOff")}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </motion.button>

        <motion.button
          aria-label={t("nav.notifications")}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          <Bell size={18} />
          <span className="absolute end-2 top-2 h-2 w-2 rounded-full border-2 border-surface bg-primary" />
        </motion.button>

        <div className="hidden h-8 w-px bg-border sm:block" />

        <Link
          href="/settings"
          className="flex items-center gap-2.5 rounded-xl p-1.5 transition hover:bg-background"
        >
          <UserAvatar
            avatarId={preferences.avatarId}
            displayName={preferences.displayName}
            size="sm"
          />
          <div className="hidden text-start sm:block">
            <p className="max-w-32 truncate text-xs font-bold">
              {preferences.displayName}
            </p>
            <p className="text-[10px] text-muted">
              {t("nav.linguisticEnthusiast")}
            </p>
          </div>
        </Link>
        <button
          type="button"
          onClick={signOut}
          aria-label={t("nav.signOut")}
          title={t("nav.signOut")}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
