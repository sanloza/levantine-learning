"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Check } from "lucide-react";

interface Props {
  minutes: number;
  activity: string;
  done: boolean;
  onDone: () => void;
  accentHex: string;
}

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
};

export default function DailyRoutineTimer({ minutes, activity, done, onDone, accentHex }: Props) {
  const total = minutes * 60;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const progress = ((total - remaining) / total) * 100;

  return (
    <div
      className={`rounded-2xl border p-5 transition ${
        done ? "border-neutral-200 bg-neutral-50 opacity-60" : "border-neutral-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: accentHex }}
            />
            {minutes} min
          </div>
          <p className="mt-2 text-base leading-snug text-neutral-900">{activity}</p>
        </div>
        <div className="font-mono text-2xl tabular-nums text-neutral-900">
          {formatTime(remaining)}
        </div>
      </div>

      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
        <div
          className="h-full transition-all"
          style={{ width: `${progress}%`, backgroundColor: accentHex }}
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        {!done && (
          <>
            <button
              onClick={() => setRunning((r) => !r)}
              disabled={remaining === 0}
              className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-40"
            >
              {running ? <Pause size={14} /> : <Play size={14} />}
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setRemaining(total);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-sm font-medium text-neutral-700"
            >
              <RotateCcw size={14} />
              Reset
            </button>
            <button
              onClick={() => {
                setRunning(false);
                onDone();
              }}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-white"
              style={{ backgroundColor: accentHex }}
            >
              <Check size={14} />
              Done
            </button>
          </>
        )}
        {done && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-500">
            <Check size={14} />
            Completed
          </span>
        )}
      </div>
    </div>
  );
}
