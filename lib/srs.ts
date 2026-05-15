export interface CardProgress {
  cardId: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: string;
  lastRating: 1 | 2 | 3 | 4;
}

const today = () => new Date().toISOString().slice(0, 10);

const addDays = (iso: string, days: number) => {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export function newCardProgress(cardId: string): CardProgress {
  return {
    cardId,
    easeFactor: 2.5,
    interval: 1,
    repetitions: 0,
    nextReviewDate: today(),
    lastRating: 3,
  };
}

export function updateCard(card: CardProgress, rating: 1 | 2 | 3 | 4): CardProgress {
  let { easeFactor, interval, repetitions } = card;

  if (rating === 1) {
    repetitions = 0;
    interval = 1;
  } else {
    repetitions += 1;
    if (repetitions === 1) interval = 1;
    else if (repetitions === 2) interval = 6;
    else interval = Math.round(interval * easeFactor);

    const q = rating + 2; // map 2/3/4 -> 4/5/6 onto SM-2's 0–5 scale (clamp below)
    const clamped = Math.min(5, q);
    easeFactor = Math.max(
      1.3,
      easeFactor + (0.1 - (5 - clamped) * (0.08 + (5 - clamped) * 0.02)),
    );
  }

  return {
    ...card,
    easeFactor,
    interval,
    repetitions,
    nextReviewDate: addDays(today(), interval),
    lastRating: rating,
  };
}

export function getDueCards(allProgress: Record<string, CardProgress>): string[] {
  const t = today();
  return Object.values(allProgress)
    .filter((c) => c.nextReviewDate <= t)
    .map((c) => c.cardId);
}
