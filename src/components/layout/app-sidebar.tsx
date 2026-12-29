"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Award,
  ChartNoAxesCombined,
  GraduationCap,
  House,
  Languages,
  MessageCircle,
  ClipboardCheck,
  Settings2,
  Trophy,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { useLocale } from "@/providers/locale-provider";
import { useSoundEffects } from "@/providers/sound-provider";
import type { MessageKey } from "@/lib/i18n/dictionary";

const navigation: Array<{
  labelKey: MessageKey;
  items: Array<{ labelKey: MessageKey; href: string; icon: typeof House }>;
}> = [
  {
    labelKey: "nav.overview",
    items: [
      { labelKey: "nav.dashboard", href: "/dashboard", icon: House },
      { labelKey: "nav.myCourses", href: "/courses", icon: GraduationCap },
    ],
  },
  {
    labelKey: "nav.learning",
    items: [
      { labelKey: "nav.vocabulary", href: "/vocabulary", icon: BookOpen },
      { labelKey: "nav.revision", href: "/revision", icon: Languages },
      { labelKey: "nav.conversations", href: "/conversations", icon: MessageCircle },
      { labelKey: "nav.placementTest", href: "/placement-test", icon: ClipboardCheck },
      { labelKey: "nav.myProgress", href: "/progress", icon: ChartNoAxesCombined },
      { labelKey: "nav.achievements", href: "/achievements", icon: Award },
    ],
  },
];

interface AppSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
  closeButtonRef: React.RefObject<HTMLButtonElement | null>;
  sidebarRef: React.RefObject<HTMLElement | null>;
}

export function AppSidebar({
  mobileOpen,
  onClose,
  closeButtonRef,
  sidebarRef,
}: AppSidebarProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLocale();
  const { play } = useSoundEffects();

  return (
    <>
      {mobileOpen && (
        <button
          aria-label={t("nav.closeNavigation")}
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        ref={sidebarRef}
        id="app-navigation"
        role={mobileOpen ? "dialog" : undefined}
        aria-modal={mobileOpen || undefined}
        aria-label={t("nav.primaryNavigation")}
        data-open={mobileOpen ? "true" : "false"}
        className={`verve-sidebar locale-transition-surface fixed inset-y-0 start-0 z-50 flex w-[260px] flex-col border-e border-border bg-surface transition-transform duration-300 lg:visible lg:translate-x-0 ${
          mobileOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full max-lg:rtl:translate-x-full"        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-border px-6">
          <Link href="/dashboard" className="flex items-center gap-2">
            <motion.div
              aria-hidden="true"
              whileHover={
                shouldReduceMotion ? undefined : { rotate: -8, scale: 1.08 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm shadow-primary/25"
            >
              <span
                className="select-none text-[30px] font-bold leading-none tracking-[-0.06em]"
                style={{ fontFamily: "var(--font-fredoka)" }}
              >
                V
              </span>
            </motion.div>
            <span className="text-[23px] font-extrabold tracking-tight">
              verve<span className="text-primary">.</span>
            </span>
          </Link>

          <button
            ref={closeButtonRef}
            onClick={onClose}
            aria-label={t("nav.closeNavigation")}
            className="rounded-lg p-2 text-muted hover:bg-background lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav aria-label={t("nav.primaryNavigation")} className="flex-1 overflow-y-auto px-4 py-7">
          {navigation.map((group, index) => (
            <motion.div
              key={group.labelKey}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                delay: shouldReduceMotion ? 0 : index * 0.08,
              }}
              className="mb-8"
            >
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.13em] text-muted/70">
                {t(group.labelKey)}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`) ||
                    (item.href === "/courses" && pathname.startsWith("/learn/"));

                  return (
                    <motion.div
                      key={item.href}
                      whileHover={
                        shouldReduceMotion || active ? undefined : { x: 3 }
                      }
                      whileTap={
                        shouldReduceMotion ? undefined : { scale: 0.98 }
                      }
                    >
                      <Link
                        href={item.href}
                        onClick={() => {
                          play("nav");
                          onClose();
                        }}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-all ${
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-muted hover:bg-background hover:text-foreground"
                        }`}
                      >
                        <Icon size={19} strokeWidth={active ? 2.4 : 1.8} />
                        {t(item.labelKey)}

                        {active && (
                          <motion.span
                            layoutId={
                              shouldReduceMotion ? undefined : "active-nav-dot"}
                            layoutDependency={pathname}
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 35,
                            }}
                            className="ms-auto h-2 w-2 rounded-full bg-primary"
                          />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </nav>

        <div className="border-t border-border p-4">
          <div className="rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/10 via-background to-accent/10 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Trophy size={17} className="text-accent" />
              <span className="text-xs font-bold">{t("nav.tinyWins")}</span>
            </div>
            <p className="text-xs leading-5 text-muted">
              {t("nav.tinyWinsBody")}
            </p>
          </div>

          <Link
            href="/settings"
            onClick={() => {
              play("nav");
              onClose();
            }}
            aria-current={pathname === "/settings" ? "page" : undefined}
            className={`mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              pathname === "/settings"
                ? "bg-primary/10 text-primary"
                : "text-muted hover:bg-background hover:text-foreground"
            }`}
          >
            <Settings2 size={19} />
            {t("nav.settings")}
          </Link>
        </div>
      </aside>
    </>
  );
}