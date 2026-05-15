import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CardProgress, newCardProgress, updateCard } from "./srs";
import type { PhaseId } from "./curriculum";

export interface SessionEntry {
  date: string; // ISO date (YYYY-MM-DD)
  phaseId: PhaseId;
}

interface AppState {
  userName: string;
  currentPhase: PhaseId;
  streak: number;
  lastSessionDate: string | null;
  longestStreak: number;
  totalSessionsCompleted: number;
  phaseGoalsCompleted: Record<number, string[]>;
  cardProgress: Record<string, CardProgress>;
  dailyReminderTime: string | null;
  sessionLog: SessionEntry[];

  completeSession: (phaseId: PhaseId) => void;
  toggleGoal: (phaseId: PhaseId, goal: string) => void;
  updateCardProgress: (cardId: string, rating: 1 | 2 | 3 | 4) => void;
  setUserName: (name: string) => void;
  setCurrentPhase: (phase: PhaseId) => void;
  setReminderTime: (time: string) => void;
  resetProgress: () => void;
}

const today = () => new Date().toISOString().slice(0, 10);

const daysBetween = (a: string, b: string) => {
  const ms = new Date(b).getTime() - new Date(a).getTime();
  return Math.round(ms / 86_400_000);
};

const initial = {
  userName: "",
  currentPhase: 1 as PhaseId,
  streak: 0,
  lastSessionDate: null,
  longestStreak: 0,
  totalSessionsCompleted: 0,
  phaseGoalsCompleted: {} as Record<number, string[]>,
  cardProgress: {} as Record<string, CardProgress>,
  dailyReminderTime: null,
  sessionLog: [] as SessionEntry[],
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initial,

      completeSession: (phaseId) => {
        const t = today();
        const { lastSessionDate, streak, longestStreak, totalSessionsCompleted, sessionLog } = get();

        if (lastSessionDate === t) return; // already done today

        // 1-day grace: streak breaks only after 2 consecutive misses
        let newStreak = 1;
        if (lastSessionDate) {
          const gap = daysBetween(lastSessionDate, t);
          if (gap <= 2) newStreak = streak + 1;
        }

        set({
          lastSessionDate: t,
          streak: newStreak,
          longestStreak: Math.max(longestStreak, newStreak),
          totalSessionsCompleted: totalSessionsCompleted + 1,
          sessionLog: [...sessionLog, { date: t, phaseId }],
        });
      },

      toggleGoal: (phaseId, goal) =>
        set((s) => {
          const done = s.phaseGoalsCompleted[phaseId] ?? [];
          const next = done.includes(goal) ? done.filter((g) => g !== goal) : [...done, goal];
          return { phaseGoalsCompleted: { ...s.phaseGoalsCompleted, [phaseId]: next } };
        }),

      updateCardProgress: (cardId, rating) =>
        set((s) => {
          const existing = s.cardProgress[cardId] ?? newCardProgress(cardId);
          return { cardProgress: { ...s.cardProgress, [cardId]: updateCard(existing, rating) } };
        }),

      setUserName: (name) => set({ userName: name }),
      setCurrentPhase: (phase) => set({ currentPhase: phase }),
      setReminderTime: (time) => set({ dailyReminderTime: time }),
      resetProgress: () => set({ ...initial }),
    }),
    { name: "lebanese-arabic-app" },
  ),
);

export const isSessionDoneToday = (lastSessionDate: string | null) =>
  lastSessionDate === today();
