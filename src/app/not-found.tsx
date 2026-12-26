import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  House,
  Sparkles,
  Trophy,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page wandered off the map. Get back to your learning path.",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen overflow-hidden bg-background px-5 py-7 sm:px-8 sm:py-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-28 -top-28 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-24 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col">
        <header className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-[25px] font-bold leading-none text-white shadow-sm shadow-primary/25"
              style={{ fontFamily: "var(--font-fredoka)" }}
            >
              V
            </span>
            <span className="text-[23px] font-extrabold tracking-tight text-foreground">
              verve<span className="text-primary">.</span>
            </span>
          </Link>

          <span className="hidden items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-xs font-semibold text-muted sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-success" />
            Your learning journey is safe
          </span>
        </header>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-8">
          <section className="order-2 max-w-xl lg:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-2 text-xs font-bold tracking-wide text-foreground">
              <Sparkles size={15} className="text-accent" />
              SIDE QUEST UNLOCKED
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
              Uh-oh! This page
              <span className="block text-primary">went off the map.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-muted sm:text-lg">
              We couldn&apos;t find the page you were looking for. No worries —
              your progress is safe. Let&apos;s get you back on your learning
              path.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25"
              >
                <House size={18} />
                Back to dashboard
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3.5 text-sm font-bold text-foreground transition hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5"
              >
                <BookOpen size={18} className="text-primary" />
                Explore courses
              </Link>
            </div>

            <div className="mt-7 inline-flex items-center gap-2.5 text-sm font-medium text-muted">
              <Trophy size={17} className="text-accent" />
              No XP lost. Your streak is still yours.
            </div>
          </section>

          <div
            aria-hidden="true"
            className="order-1 mx-auto aspect-square w-full max-w-[390px] lg:order-2"
          >
            <div className="relative h-full w-full">
              <div
                className="absolute inset-[9%] rounded-full border-2 border-dashed border-primary/20 animate-spin"
                style={{ animationDuration: "36s" }}
              />
              <div className="absolute inset-[19%] rounded-full bg-primary/5" />

              <div
                className="absolute left-[11%] top-[22%] grid h-14 w-14 place-items-center rounded-2xl border border-border bg-surface text-accent shadow-card animate-bounce"
                style={{ animationDuration: "2.4s" }}
              >
                <Sparkles size={25} />
              </div>

              <div className="absolute right-[9%] top-[14%] flex -rotate-6 items-center gap-2 rounded-2xl border border-border bg-surface px-3.5 py-3 shadow-card">
                <Trophy size={19} className="text-accent" />
                <span className="text-[10px] font-extrabold tracking-widest text-muted">
                  BONUS XP
                </span>
              </div>

              <div className="absolute inset-0 grid place-items-center">
                <div className="relative flex h-[58%] w-[58%] rotate-[-6deg] items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-primary to-emerald-600 shadow-[0_24px_60px_rgba(16,185,129,0.28)]">
                  <div className="absolute inset-3 rounded-[2rem] border border-white/20" />
                  <span
                    className="relative text-[clamp(4.5rem,15vw,7rem)] font-bold leading-none tracking-[-0.06em] text-white drop-shadow-sm"
                    style={{ fontFamily: "var(--font-fredoka)" }}
                  >
                    404
                  </span>
                  <span className="absolute -bottom-4 -right-4 grid h-14 w-14 place-items-center rounded-2xl border-4 border-background bg-accent text-white shadow-lg">
                    <Compass size={26} />
                  </span>
                </div>
              </div>

              <div className="absolute bottom-[13%] left-[16%] h-4 w-4 rounded-full bg-accent animate-pulse" />
              <div className="absolute bottom-[25%] right-[13%] h-3 w-3 rounded-full bg-primary/50 animate-pulse" />
            </div>
          </div>
        </div>

        <footer className="border-t border-border/70 pt-5 text-center text-xs font-medium text-muted">
          Keep exploring — every little step counts.
        </footer>
      </div>
    </main>
  );
}
