"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import { ArrowLeft, Sparkles } from "lucide-react";
import { useAppStore, isSessionDoneToday } from "@/lib/store";
import { getPhase } from "@/lib/curriculum";
import DailyRoutineTimer from "@/components/DailyRoutineTimer";

export default function TodayPage() {
  const { currentPhase, lastSessionDate, completeSession } = useAppStore();
  const phase = getPhase(currentPhase);
  const alreadyDone = isSessionDoneToday(lastSessionDate);

  const [doneBlocks, setDoneBlocks] = useState<Set<number>>(new Set());
  const [celebrated, setCelebrated] = useState(false);

  const totalMinutes = phase.dailyRoutine.reduce((sum, b) => sum + b.minutes, 0);
  const allDone = doneBlocks.size === phase.dailyRoutine.length;

  useEffect(() => {
    if (allDone && !alreadyDone && !celebrated) {
      completeSession(phase.id);
      setCelebrated(true);
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: [phase.hex, "#ffffff", "#fde68a"],
      });
    }
  }, [allDone, alreadyDone, celebrated, completeSession, phase.id, phase.hex]);

  if (alreadyDone && !celebrated) {
    return (
      <main className="mx-auto min-h-screen max-w-md px-5 py-8">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-neutral-500">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-8 text-center">
          <div
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-white"
            style={{ backgroundColor: phase.hex }}
          >
            <Sparkles size={20} />
          </div>
          <h1 className="mt-4 text-xl font-semibold text-neutral-900">
            You're done for today
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Come back tomorrow to keep your streak going. Next session is also Phase {phase.id}.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white"
          >
            Back to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-md px-5 py-8">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-neutral-500">
        <ArrowLeft size={14} /> Back
      </Link>

      <header className="mt-4 mb-6">
        <div
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-white"
          style={{ backgroundColor: phase.hex }}
        >
          Phase {phase.id}
        </div>
        <h1 className="mt-3 text-2xl font-semibold text-neutral-900">Today's session</h1>
        <p className="mt-1 text-sm text-neutral-500">
          {totalMinutes} minutes · {phase.dailyRoutine.length} blocks
        </p>
      </header>

      <div className="space-y-3">
        {phase.dailyRoutine.map((block, i) => (
          <DailyRoutineTimer
            key={i}
            minutes={block.minutes}
            activity={block.activity}
            done={doneBlocks.has(i)}
            accentHex={phase.hex}
            onDone={() =>
              setDoneBlocks((prev) => {
                const next = new Set(prev);
                next.add(i);
                return next;
              })
            }
          />
        ))}
      </div>

      {celebrated && (
        <div
          className="mt-6 rounded-2xl p-5 text-white"
          style={{ backgroundColor: phase.hex }}
        >
          <div className="flex items-center gap-2">
            <Sparkles size={18} />
            <h2 className="font-semibold">Mabrouk! Session complete</h2>
          </div>
          <p className="mt-1 text-sm opacity-90">
            Your streak is locked in for today.
          </p>
          <Link
            href="/"
            className="mt-3 inline-flex rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-neutral-900"
          >
            Back to dashboard
          </Link>
        </div>
      )}
    </main>
  );
}
