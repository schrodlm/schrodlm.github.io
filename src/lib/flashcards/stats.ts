// What my review log says about how the learning is going. Everything here is worked out from the
// log and the cards' current states; nothing is stored.
import { addDays, dayKey, startOfDay } from './days';
import type { Flashcard, Rating, Review } from './deck';
import type { CardState } from './schedule';

export const HISTORY_WEEKS = 12;
export const FORECAST_DAYS = 14;
const RECENT_DAYS = 30;
// A card whose interval has grown this long has settled in memory.
export const SETTLED_DAYS = 21;
const HARDEST_CARDS = 5;

interface Share {
  correct: number;
  total: number;
}

interface Day {
  date: Date;
  reviews: number;
  seconds: number;
}

interface Maturity {
  fresh: number;
  learning: number;
  settled: number;
}

export interface Stats {
  today: Day;
  // Days in a row with at least one review, counting today only once it has one.
  streakDays: number;
  // How often I knew a card that came back after a day or more. The scheduler aims for the deck's target.
  recall: Share;
  // The last HISTORY_WEEKS weeks, oldest first, starting on a Monday.
  days: Day[];
  recallByWeek: (Share & { start: Date })[];
  // Today (with everything overdue) and the days after it.
  forecast: { date: Date; due: number }[];
  ratings: Record<Rating, number>;
  maturity: Maturity;
  topics: (Maturity & { tag: string })[];
  hardest: { card: Flashcard; failures: number }[];
}

function startOfWeek(date: Date): Date {
  const mondayFirst = (date.getDay() + 6) % 7;
  return addDays(date, -mondayFirst);
}

function maturityOf(states: CardState[]): Maturity {
  const maturity = { fresh: 0, learning: 0, settled: 0 };
  for (const state of states) {
    if (state.memory === undefined) maturity.fresh++;
    else if (state.memory.scheduledDays >= SETTLED_DAYS) maturity.settled++;
    else maturity.learning++;
  }
  return maturity;
}

export function stats(states: CardState[], reviews: Review[], now: Date): Stats {
  const known = new Map(states.map((state) => [state.card.id, state.card]));
  const inOrder = reviews.filter((entry) => known.has(entry.card)).sort((a, b) => a.at.localeCompare(b.at));

  const firstDay = startOfWeek(addDays(now, -7 * (HISTORY_WEEKS - 1)));
  const days: Day[] = [];
  for (let date = firstDay; date <= startOfDay(now); date = addDays(date, 1)) days.push({ date, reviews: 0, seconds: 0 });
  const dayByKey = new Map(days.map((day) => [dayKey(day.date), day]));
  const recallByWeek = Array.from({ length: HISTORY_WEEKS }, (_, week) => ({ start: addDays(firstDay, 7 * week), correct: 0, total: 0 }));

  const recentFrom = addDays(now, -RECENT_DAYS);
  const recall: Share = { correct: 0, total: 0 };
  const ratings: Record<Rating, number> = { again: 0, hard: 0, good: 0, easy: 0 };
  const failures = new Map<string, number>();
  const reviewedDays = new Set<number>();
  const intervalBefore = new Map<string, number>();

  for (const entry of inOrder) {
    const at = new Date(entry.at);
    reviewedDays.add(dayKey(at));
    const day = dayByKey.get(dayKey(at));
    if (day !== undefined) {
      day.reviews++;
      day.seconds += entry.seconds;
    }
    if (entry.rating === 'again') failures.set(entry.card, (failures.get(entry.card) ?? 0) + 1);
    if (at >= recentFrom) ratings[entry.rating]++;

    // Only a card that came back after a day or more tests memory; the repeats within a session do not.
    const cameBackAfterDays = (intervalBefore.get(entry.card) ?? 0) >= 1;
    if (cameBackAfterDays) {
      const knew = entry.rating !== 'again';
      if (at >= recentFrom) {
        recall.total++;
        if (knew) recall.correct++;
      }
      // Rounded, because a day is 23 or 25 hours long when the clocks change.
      const daysIn = Math.round((dayKey(at) - firstDay.getTime()) / 86_400_000);
      const week = recallByWeek[Math.floor(daysIn / 7)];
      if (week !== undefined && daysIn >= 0) {
        week.total++;
        if (knew) week.correct++;
      }
    }
    intervalBefore.set(entry.card, entry.scheduledDays);
  }

  let streakDays = 0;
  let cursor = reviewedDays.has(dayKey(now)) ? startOfDay(now) : addDays(now, -1);
  while (reviewedDays.has(dayKey(cursor))) {
    streakDays++;
    cursor = addDays(cursor, -1);
  }

  const forecast = Array.from({ length: FORECAST_DAYS }, (_, offset) => ({ date: addDays(now, offset), due: 0 }));
  for (const state of states) {
    if (state.memory === undefined) continue;
    const offset = Math.max(0, Math.round((dayKey(state.memory.dueAt) - dayKey(now)) / 86_400_000));
    const slot = forecast[offset];
    if (slot !== undefined) slot.due++;
  }

  const tags = [...new Set(states.flatMap((state) => state.card.tags))];
  const topics = tags
    .map((tag) => ({ tag, ...maturityOf(states.filter((state) => state.card.tags.includes(tag))) }))
    .sort((a, b) => b.fresh + b.learning + b.settled - (a.fresh + a.learning + a.settled) || a.tag.localeCompare(b.tag));

  const hardest = [...failures.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, HARDEST_CARDS)
    .map(([id, count]) => ({ card: known.get(id)!, failures: count }));

  return {
    today: days.at(-1)!,
    streakDays,
    recall,
    days,
    recallByWeek,
    forecast,
    ratings,
    maturity: maturityOf(states),
    topics,
    hardest,
  };
}
