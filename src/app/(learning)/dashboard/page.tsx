import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-12">
      <section className="verve-card w-full max-w-xl p-8 sm:p-12">
        <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <BookOpen size={28} />
        </div>

        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary">
          <Sparkles size={16} />
          YOUR LANGUAGE JOURNEY STARTS HERE
        </div>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome to Verve.
        </h1>

        <p className="mt-4 leading-7 text-muted">
          A new language. A new perspective. Your own pace.

          We're building a learning experience designed to help you develop
          real-world language skills, one lesson at a time.
        </p>

        <div className="mt-8 flex items-center gap-3 rounded-xl border border-border bg-background p-4">
          <div className="text-3xl">🇩🇪</div>

          <div className="flex-1">
            <p className="font-semibold">German</p>
            <p className="text-sm text-muted">Beginner · A1</p>
          </div>

          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            Coming up
          </span>
        </div>

        <div className="mt-8 flex items-center gap-2 text-sm font-medium text-muted">
          Your journey starts with a single word.
          <ArrowRight size={16} />
        </div>
      </section>
    </main>
  );
}