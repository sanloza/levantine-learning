# Lebanese Arabic Study App — Claude Code Spec

## Project overview

Build a progressive web app (PWA) that guides a user from zero to conversational Lebanese Arabic fluency in ~25 minutes per day. The app follows a 4-phase curriculum and tracks daily progress, streaks, and phase completion.

The target user is an adult learner (non-Arabic background) who wants to speak colloquially with Lebanese friends — not study Modern Standard Arabic. All content must use **Levantine/Lebanese dialect** throughout.

---

## Tech stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **State & persistence:** Zustand + localStorage (no backend required for v1)
- **Language:** TypeScript
- **Icons:** Lucide React
- **Audio:** Web Audio API (for pronunciation playback)
- **Deployment target:** Vercel

---

## App structure

```
app/
├── page.tsx                  # Dashboard / home
├── phases/
│   └── [phaseId]/
│       └── page.tsx          # Phase detail view
├── today/
│   └── page.tsx              # Today's session (daily routine)
├── vocab/
│   └── page.tsx              # Flashcard review (Anki-style SRS)
├── progress/
│   └── page.tsx              # Streak, stats, milestones
└── settings/
    └── page.tsx              # Daily reminder time, name, goals

components/
├── PhaseCard.tsx
├── DailyRoutineTimer.tsx
├── FlashCard.tsx
├── StreakBadge.tsx
├── ProgressRing.tsx
└── PhrasePlayer.tsx

lib/
├── store.ts                  # Zustand store
├── srs.ts                    # Spaced repetition logic (SM-2 algorithm)
├── curriculum.ts             # All phase + vocab data
└── utils.ts
```

---

## Core features — v1

### 1. Dashboard (`/`)
- Current phase name + progress bar
- Today's session status (done / not done)
- Current streak (days in a row)
- Quick-start button → `/today`
- Phase overview cards (4 phases, tap to expand)

### 2. Today's session (`/today`)
- Displays the daily 25-min routine for the user's current phase
- Each activity is a timed block with a countdown timer
- User taps "Done" to mark each block complete
- Session completion triggers a confetti animation and updates streak
- If already completed today, shows a summary + next session preview

### 3. Vocab flashcards (`/vocab`)
- Lebanese Arabic word on front, English + transliteration on back
- SM-2 spaced repetition: cards rated 1–4 (Again / Hard / Good / Easy)
- Due cards are surfaced first
- Shows Arabic script + Latin transliteration + example sentence
- Audio playback button (placeholder for now — hook up to a TTS API later)
- New cards: 10/day max

### 4. Phase detail (`/phases/[phaseId]`)
- Full phase description
- Goals checklist (user can self-assess and tick off)
- Daily routine breakdown for that phase
- Recommended resources list (name, description, free/paid badge, link)

### 5. Progress (`/progress`)
- Current streak + longest streak
- Total sessions completed
- Total vocab cards learned
- Phase completion timeline
- Motivational milestone badges (e.g. "First 7 days", "100 words", "Phase 1 complete")

### 6. Settings (`/settings`)
- User's name (used in greeting)
- Daily reminder time (stored locally, triggers a browser notification if permission granted)
- Current phase (can be manually adjusted)
- Reset progress option (with confirmation)

---

## Curriculum data

Define this in `lib/curriculum.ts` as typed constants. All dialect must be **Lebanese**, never MSA.

### Phases

```typescript
export const phases = [
  {
    id: 1,
    title: "Sounds & survival phrases",
    duration: "Months 1–3",
    badgeColor: "purple",
    description: "Train your ear and mouth before worrying about grammar. Skip MSA entirely — start Lebanese from day one.",
    goals: [
      "Arabic alphabet (passive recognition)",
      "Lebanese phonics: ع، خ، غ، ح",
      "Greetings & pleasantries",
      "Numbers, days, food vocab",
      "Survival phrases for real situations",
    ],
    dailyRoutine: [
      { minutes: 8, activity: "Anki flashcards — Lebanese vocab (use a pre-made Lebanese deck, not MSA)" },
      { minutes: 10, activity: "Pimsleur Lebanese Arabic — audio-only, great for pronunciation from day 1" },
      { minutes: 7, activity: "Listen to 1 short Lebanese YouTube clip (even passively while eating is fine)" },
    ],
    resources: [
      { name: "Anki", description: "Spaced repetition flashcards. Use the 'Lebanese Arabic' community deck.", free: true, url: "https://apps.ankiweb.net" },
      { name: "Pimsleur Lebanese", description: "Audio-first. Perfect for commute or kitchen learning.", free: false, url: "https://www.pimsleur.com" },
      { name: "Language Transfer", description: "Free audio course — solid grammar foundations.", free: true, url: "https://www.languagetransfer.org" },
    ],
  },
  {
    id: 2,
    title: "Core vocabulary & grammar patterns",
    duration: "Months 4–9",
    badgeColor: "teal",
    description: "Lebanese grammar is simpler than MSA — no case endings, no dual forms. Learn verb conjugations and the most common 500 words.",
    goals: [
      "500 core Lebanese words",
      "Present & past verb conjugation",
      "رح + verb for future tense",
      "Question forms (شو، وين، كيف)",
      "Describing people & places",
      "Basic storytelling in past tense",
    ],
    dailyRoutine: [
      { minutes: 10, activity: "Anki — keep building vocab, aim for 10 new cards/day" },
      { minutes: 10, activity: "Lebanese podcast or YouTube (spoken content, native speakers)" },
      { minutes: 5, activity: "Write 3 sentences in Lebanese using today's words — even in transliteration" },
    ],
    resources: [
      { name: "Anki", description: "Continue your Lebanese deck, now with verb conjugation cards.", free: true, url: "https://apps.ankiweb.net" },
      { name: "YouTube Lebanese content", description: "Lebanese vlogs, talk shows, and comedy channels.", free: true, url: "https://youtube.com" },
    ],
  },
  {
    id: 3,
    title: "Conversation sprint",
    duration: "Months 10–15",
    badgeColor: "blue",
    description: "The biggest unlock: talking with real people. Find a Lebanese tutor on iTalki. Start using Lebanese with your friends now.",
    goals: [
      "Hold a 5-min conversation",
      "Understand Lebanese humour & sarcasm",
      "Lebanese slang & fillers (يعني، هيك)",
      "Code-switching with French/English",
      "Talk about food, family, politics (basics)",
    ],
    dailyRoutine: [
      { minutes: 8, activity: "Anki maintenance — review only, no new cards needed" },
      { minutes: 12, activity: "Lebanese TV show or YouTube with Arabic subtitles" },
      { minutes: 5, activity: "Voice-note yourself speaking for 3 min, then replay and spot errors" },
    ],
    resources: [
      { name: "iTalki", description: "Find a Lebanese tutor. 1 session/week is a game-changer.", free: false, url: "https://www.italki.com" },
      { name: "Lebanese TV series", description: "Watch with Arabic subtitles, not English.", free: true, url: "https://youtube.com" },
    ],
  },
  {
    id: 4,
    title: "Fluency consolidation",
    duration: "Months 16–24",
    badgeColor: "amber",
    description: "You can hold conversations — now it's about sounding natural, understanding fast speech, and getting the cultural references.",
    goals: [
      "Understand fast, natural speech",
      "Idiomatic expressions & proverbs",
      "Lebanese cultural references",
      "Argue, joke, and gossip in Lebanese",
      "Minimal reliance on English filler",
    ],
    dailyRoutine: [
      { minutes: 15, activity: "Lebanese podcast, film, or WhatsApp voice notes with friends" },
      { minutes: 10, activity: "iTalki or conversation with Lebanese friends — push for full Lebanese exchanges" },
    ],
    resources: [
      { name: "iTalki", description: "Regular conversation practice with native Lebanese speakers.", free: false, url: "https://www.italki.com" },
      { name: "Lebanese podcasts & film", description: "Full immersion — treat it like entertainment, not study.", free: true, url: "https://youtube.com" },
    ],
  },
];
```

### Starter vocab deck

Seed the app with at least 60 Lebanese Arabic words across these categories. Use this shape:

```typescript
export interface VocabCard {
  id: string;
  arabic: string;          // Arabic script
  transliteration: string; // Lebanese Latin transliteration
  english: string;
  category: "greetings" | "numbers" | "food" | "family" | "verbs" | "fillers" | "questions" | "places";
  exampleArabic: string;
  exampleTranslit: string;
  exampleEnglish: string;
  phase: 1 | 2 | 3 | 4;
}
```

Include at minimum:
- 15 greetings & pleasantries (مرحبا، كيفك، شو في، يلا، معلش...)
- 10 numbers (١–١٠)
- 10 food words (حمص، فلافل، عيش، شاي، أهوي...)
- 10 key verbs (روح، جي، حكي، كل، شرب، شاف، عرف، حب، قدر، بدّو...)
- 10 fillers & expressions (يعني، هيك، إنشالله، يلا، بدّي، ما بعرف...)
- 5 question words (شو، وين، كيف، مين، ليش)

---

## Spaced repetition (SM-2)

Implement a simplified SM-2 algorithm in `lib/srs.ts`:

```typescript
export interface CardProgress {
  cardId: string;
  easeFactor: number;    // starts at 2.5
  interval: number;      // days until next review, starts at 1
  repetitions: number;
  nextReviewDate: string; // ISO date string
  lastRating: 1 | 2 | 3 | 4;
}

export function updateCard(card: CardProgress, rating: 1 | 2 | 3 | 4): CardProgress {
  // rating: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
  // Implement SM-2 update logic
}

export function getDueCards(allProgress: CardProgress[]): string[] {
  // Return cardIds due today or overdue
}
```

---

## Zustand store shape

```typescript
interface AppState {
  userName: string;
  currentPhase: 1 | 2 | 3 | 4;
  streak: number;
  lastSessionDate: string | null;    // ISO date
  longestStreak: number;
  totalSessionsCompleted: number;
  phaseGoalsCompleted: Record<number, string[]>;  // phaseId → completed goal titles
  cardProgress: Record<string, CardProgress>;
  dailyReminderTime: string | null;  // e.g. "08:00"
  sessionLog: SessionEntry[];        // history of completed sessions

  // Actions
  completeSession: (phaseId: number) => void;
  toggleGoal: (phaseId: number, goal: string) => void;
  updateCardProgress: (cardId: string, rating: 1 | 2 | 3 | 4) => void;
  setUserName: (name: string) => void;
  setCurrentPhase: (phase: 1 | 2 | 3 | 4) => void;
  setReminderTime: (time: string) => void;
  resetProgress: () => void;
}
```

---

## UI & design notes

- Mobile-first — assume most use is on phone
- Clean, minimal aesthetic — generous whitespace, flat design
- Phase color coding:
  - Phase 1: purple (`#7F77DD`)
  - Phase 2: teal (`#1D9E75`)
  - Phase 3: blue (`#378ADD`)
  - Phase 4: amber (`#EF9F27`)
- Arabic text: use `font-family: 'Noto Sans Arabic', sans-serif` — add via Google Fonts
- RTL text for Arabic script: wrap in `<span dir="rtl">` or use `lang="ar"`
- Transliteration in italic, muted color beneath the Arabic
- No Duolingo-style gamification pressure — keep it calm and focused
- Confetti on session completion (use `canvas-confetti` package)

---

## Key UX rules

1. **Never mention MSA** anywhere in the UI — always say "Lebanese Arabic" or "Lebanese dialect"
2. Arabic script always accompanied by transliteration (user is a beginner)
3. Session timer is a guide, not a strict countdown — user can pause
4. Streak only breaks if user misses 2 consecutive days (1 grace day built in)
5. Onboarding: ask for name → set phase → show first session

---

## Onboarding flow

On first launch (no state in localStorage):
1. Welcome screen with app name and short description
2. Ask: "What's your name?" (text input)
3. Ask: "Are you starting from scratch?" (yes / I know a little)
4. Set phase automatically based on answer (yes → Phase 1)
5. Show the Phase 1 overview → CTA "Start your first session"

---

## v2 ideas (out of scope for now, but design with them in mind)

- Audio pronunciation for each vocab card (hook into ElevenLabs or Azure TTS with a Lebanese Arabic voice)
- AI conversation partner (send to Claude API with a Lebanese Arabic system prompt)
- Import/export Anki deck (.apkg)
- Share streak card to WhatsApp
- Lebanese culture tips (short articles unlocked at milestones)

---

## Getting started with Claude Code

```bash
npx create-next-app@latest lebanese-arabic-app --typescript --tailwind --app
cd lebanese-arabic-app
npm install zustand lucide-react canvas-confetti
npm install -D @types/canvas-confetti
```

Then run Claude Code in the project directory:

```bash
claude
```

Suggested first prompt to Claude Code:

> "Use the CLAUDE.md spec to scaffold this Lebanese Arabic study app. Start with: the Zustand store, the curriculum data file, the dashboard page, and the today's session page with the timer component. Use Next.js App Router and Tailwind."
