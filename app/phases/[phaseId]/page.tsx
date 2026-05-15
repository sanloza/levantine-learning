"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Check, ExternalLink, Clock } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { getPhase, phases, type PhaseId } from "@/lib/curriculum";

export default function PhaseDetailPage() {
  const params = useParams<{ phaseId: string }>();
  const phaseId = Number(params.phaseId) as PhaseId;

  if (!phases.find((p) => p.id === phaseId)) {
    return (
      <main className="mx-auto min-h-screen max-w-md px-5 py-8">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-neutral-500">
          <ArrowLeft size={14} /> Back
        </Link>
        <p className="mt-8 text-neutral-600">Phase not found.</p>
      </main>
    );
  }

  const phase = getPhase(phaseId);
  const { phaseGoalsCompleted, currentPhase, toggleGoal, setCurrentPhase } = useAppStore();
  const doneGoals = phaseGoalsCompleted[phase.id] ?? [];
  const totalMinutes = phase.dailyRoutine.reduce((sum, b) => sum + b.minutes, 0);
  const isCurrent = phase.id === currentPhase;

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 py-8">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-neutral-500">
        <ArrowLeft size={14} /> Back
      </Link>

      <header
        className="mt-4 mb-6 rounded-2xl p-5 text-white"
        style={{ backgroundColor: phase.hex }}
      >
        <div className="text-xs font-medium uppercase tracking-wide opacity-80">
          Phase {phase.id} · {phase.duration}
        </div>
        <h1 className="mt-1 text-2xl font-semibold">{phase.title}</h1>
        <p className="mt-3 text-sm leading-relaxed opacity-90">{phase.description}</p>

        {!isCurrent && (
          <button
            onClick={() => setCurrentPhase(phase.id)}
            className="mt-4 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-neutral-900"
          >
            Set as current phase
          </button>
        )}
        {isCurrent && (
          <span className="mt-4 inline-block rounded-full bg-white/20 px-2.5 py-1 text-xs font-medium">
            Current phase
          </span>
        )}
      </header>

      <section className="mb-6">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide text-neutral-500">Goals</h2>
          <span className="text-xs text-neutral-400">
            {doneGoals.length} / {phase.goals.length}
          </span>
        </div>
        <ul className="space-y-2">
          {phase.goals.map((goal) => {
            const done = doneGoals.includes(goal);
            return (
              <li key={goal}>
                <button
                  onClick={() => toggleGoal(phase.id, goal)}
                  className="flex w-full items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 text-left transition hover:border-neutral-300"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition"
                    style={
                      done
                        ? { backgroundColor: phase.hex, borderColor: phase.hex }
                        : { borderColor: "#d4d4d4" }
                    }
                  >
                    {done && <Check size={12} className="text-white" />}
                  </span>
                  <span
                    className={`text-sm ${
                      done ? "text-neutral-400 line-through" : "text-neutral-900"
                    }`}
                  >
                    {goal}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mb-6">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-sm font-medium uppercase tracking-wide text-neutral-500">
            Daily routine
          </h2>
          <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
            <Clock size={12} /> {totalMinutes} min
          </span>
        </div>
        <ol className="space-y-2">
          {phase.dailyRoutine.map((block, i) => (
            <li
              key={i}
              className="rounded-xl border border-neutral-200 bg-white p-3"
            >
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: phase.hex }}
                />
                {block.minutes} min
              </div>
              <p className="mt-1.5 text-sm text-neutral-900">{block.activity}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-neutral-500">
          Recommended resources
        </h2>
        <ul className="space-y-2">
          {phase.resources.map((r) => (
            <li key={r.name}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3 transition hover:border-neutral-300"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-neutral-900">{r.name}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                        r.free
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {r.free ? "Free" : "Paid"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-neutral-500">{r.description}</p>
                </div>
                <ExternalLink size={14} className="mt-1 shrink-0 text-neutral-400" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      {isCurrent && (
        <Link
          href="/today"
          className="block rounded-xl px-4 py-3 text-center text-sm font-medium text-white"
          style={{ backgroundColor: phase.hex }}
        >
          Start today's session
        </Link>
      )}
    </main>
  );
}
