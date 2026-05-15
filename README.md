# Lebanese Arabic Study App

A progressive web app that guides you from zero to conversational **Lebanese Arabic** in ~25 minutes per day. Follows a 4-phase curriculum, tracks daily streaks, and surfaces the next session.

All content is **Levantine/Lebanese dialect** — never MSA.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand (with localStorage persistence)
- Lucide icons
- canvas-confetti

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — start the production server
- `npm run lint` — run Next.js lint

## Project structure

```
app/
  page.tsx              # dashboard
  today/page.tsx        # today's timed session
  phases/[phaseId]/     # phase detail
components/
  DailyRoutineTimer.tsx
lib/
  store.ts              # Zustand store (persisted)
  srs.ts                # SM-2 spaced repetition
  curriculum.ts         # phases + seed vocab
```

See [CLAUDE.md](./CLAUDE.md) for the full spec.
