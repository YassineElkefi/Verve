"use client";

import { Menu, Moon, Sun, Bell, ChevronDown } from "lucide-react";
import { useTheme } from "@/providers/theme-provider";

interface AppHeaderProps {
  onMenuClick: () => void;
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-border bg-surface/90 px-5 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl p-2 text-muted transition hover:bg-background lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div>
          <p className="text-xs font-medium text-muted">Your learning space</p>
          <h2 className="text-sm font-bold sm:text-base">Dashboard</h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <button
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted transition hover:bg-background hover:text-foreground"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-surface bg-primary" />
        </button>

        <div className="hidden h-8 w-px bg-border sm:block" />

        <button className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-background">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            Y
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-xs font-bold">Learner</p>
            <p className="text-[10px] text-muted">German beginner</p>
          </div>
          <ChevronDown size={15} className="hidden text-muted sm:block" />
        </button>
      </div>
    </header>
  );
}