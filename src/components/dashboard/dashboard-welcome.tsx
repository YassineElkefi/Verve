import { Sparkles } from "lucide-react";

export function DashboardWelcome() {
  return (
    <section className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
          <Sparkles size={14} />
          YOUR LEARNING JOURNEY
        </div>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Good evening, learner!
        </h1>

        <p className="mt-2 text-sm text-muted">
          Every little step counts. Ready to learn something new today?
        </p>
      </div>

      <div className="flex w-fit items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3">
        <span className="text-3xl">🇩🇪</span>
        <div>
          <p className="text-sm font-bold">German</p>
          <p className="text-xs text-muted">Beginner · A1</p>
        </div>
        <div className="ml-2 rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-bold text-primary">
          ACTIVE
        </div>
      </div>
    </section>
  );
}