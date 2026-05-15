"use client";

import Link from "next/link";
import { Flame, CheckCircle2, Circle, ArrowRight } from "lucide-react";
import { useAppStore, isSessionDoneToday } from "@/lib/store";
import { phases, getPhase } from "@/lib/curriculum";

export default function DashboardPage() {
  const { userName, currentPhase, streak, lastSessionDate, totalSessionsCompleted, phaseGoalsCompleted } =
    useAppStore();
  const phase = getPhase(currentPhase);
  const doneToday = isSessionDoneToday(lastSessionDate);

  const goalsDone = (phaseGoalsCompleted[phase.id] ?? []).length;
  const phaseProgress = Math.round((goalsDone / phase.goals.length) * 100);

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 py-8">
      <header className="mb-8">
        <p className="text-sm text-neutral-500">
          {userName ? `Marhaba, ${userName}` : "Marhaba"}
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-neutral-900">
          Today's Lebanese Arabic
        </h1>
      </header>

      <section className="mb-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500">
            <Flame size={14} />
            Streak
          </div>
          <div className="mt-1 text-2xl font-semibold text-neutral-900">
            {streak} <span className="text-sm font-normal text-neutral-500">days</span>
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500">
            {doneToday ? <CheckCircle2 size={14} /> : <Circle size={14} />}
            Today
          </div>
          <div className="mt-1 text-2xl font-semibold text-neutral-900">
            {doneToday ? "Done" : "Not yet"}
          </div>
        </div>
      </section>

      <section
        className="mb-6 rounded-2xl p-5 text-white"
        style={{ backgroundColor: phase.hex }}
      >
        <div className="text-xs font-medium uppercase tracking-wide opacity-80">
          Phase {phase.id} · {phase.duration}
        </div>
        <h2 className="mt-1 text-xl font-semibold">{phase.title}</h2>
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full bg-white transition-all"
            style={{ width: `${phaseProgress}%` }}
          />
        </div>
        <div className="mt-2 text-xs opacity-80">
          {goalsDone} of {phase.goals.length} goals
        </div>

        <Link
          href="/today"
          className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-medium text-neutral-900"
        >
          {doneToday ? "Review today's session" : "Start today's session"}
          <ArrowRight size={14} />
        </Link>
      </section>

      <section>
        <h3 className="mb-3 text-sm font-medium uppercase tracking-wide text-neutral-500">
          All phases
        </h3>
        <div className="space-y-2">
          {phases.map((p) => (
            <Link
              key={p.id}
              href={`/phases/${p.id}`}
              className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white p-3 transition hover:border-neutral-300"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: p.hex }}
              >
                {p.id}
              </span>
              <div className="flex-1">
                <div className="text-sm font-medium text-neutral-900">{p.title}</div>
                <div className="text-xs text-neutral-500">{p.duration}</div>
              </div>
              {p.id === currentPhase && (
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600">
                  Current
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>

      <footer className="mt-8 text-center text-xs text-neutral-400">
        {totalSessionsCompleted} sessions completed
      </footer>
    </main>
  );
}
