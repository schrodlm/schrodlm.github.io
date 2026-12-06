import { describe, expect, it } from 'vitest';
import type { Deck, Flashcard, Rating, Review } from './deck';
import { DeckSchedule } from './schedule';
import { FORECAST_DAYS, HISTORY_WEEKS, stats } from './stats';

const DECK: Deck = { id: 'notes', name: 'Poznámky', newPerDay: 5, retention: 0.9 };
// A Wednesday, at noon.
const NOW = new Date(2026, 11, 9, 12, 0);

function card(id: string, tag = 'sky'): Flashcard {
  return { id, deck: 'notes', note: `Note ${id}`, noteUrl: undefined, tags: [tag], question: `${id}?`, answer: `${id}.` };
}

function daysAgo(days: number): Date {
  return new Date(NOW.getTime() - days * 86_400_000);
}

function entry(id: string, rating: Rating, at: Date, scheduledDays: number, seconds = 10): Review {
  return { card: id, rating, at: at.toISOString(), dueAt: at.toISOString(), stability: 1, scheduledDays, thinkSeconds: 4, seconds };
}

async function statsFor(cards: Flashcard[], log: Review[]) {
  const schedule = await DeckSchedule.replay(DECK, cards, log);
  return stats(schedule.states, log, NOW);
}

describe('statistics', () => {
  it('count today', async () => {
    const result = await statsFor([card('a')], [entry('a', 'good', NOW, 0, 12), entry('a', 'good', daysAgo(1), 0)]);
    expect(result.today).toMatchObject({ reviews: 1, seconds: 12 });
  });

  it('cover whole weeks from a Monday up to today', async () => {
    const result = await statsFor([card('a')], []);
    expect(result.days[0]?.date.getDay()).toBe(1);
    expect(result.days).toHaveLength(7 * (HISTORY_WEEKS - 1) + 3);
    expect(result.recallByWeek).toHaveLength(HISTORY_WEEKS);
  });

  it('count a streak that reaches today', async () => {
    const log = [0, 1, 2, 4].map((days) => entry('a', 'good', daysAgo(days), 1));
    expect((await statsFor([card('a')], log)).streakDays).toBe(3);
  });

  it('keep yesterday’s streak alive until today is over', async () => {
    const log = [1, 2].map((days) => entry('a', 'good', daysAgo(days), 1));
    expect((await statsFor([card('a')], log)).streakDays).toBe(2);
  });

  it('end a streak after a missed day', async () => {
    expect((await statsFor([card('a')], [entry('a', 'good', daysAgo(2), 1)])).streakDays).toBe(0);
  });

  it('measure recall only on cards that came back after a day or more', async () => {
    const log = [
      entry('a', 'again', daysAgo(5), 0),
      entry('a', 'good', daysAgo(5), 2),
      entry('a', 'good', daysAgo(3), 5),
      entry('a', 'again', daysAgo(1), 0),
    ];
    expect((await statsFor([card('a')], log)).recall).toEqual({ correct: 1, total: 2 });
  });

  it('leave reviews older than thirty days out of the recall figure but in their week', async () => {
    const log = [entry('a', 'good', daysAgo(45), 3), entry('a', 'good', daysAgo(40), 9)];
    const result = await statsFor([card('a')], log);
    expect(result.recall.total).toBe(0);
    expect(result.recallByWeek.reduce((sum, week) => sum + week.total, 0)).toBe(1);
  });

  it('forecast overdue cards for today', async () => {
    const live = await DeckSchedule.replay(DECK, [card('a')], []);
    const log = [live.review('a', 'good', daysAgo(60), { think: 1, total: 2 }), live.review('a', 'good', daysAgo(59.99), { think: 1, total: 2 })];
    const result = await statsFor([card('a')], log);
    expect(result.forecast).toHaveLength(FORECAST_DAYS);
    expect(result.forecast[0]?.due).toBe(1);
  });

  it('sort cards into new, learning and settled, overall and by topic', async () => {
    const live = await DeckSchedule.replay(DECK, [card('a'), card('b', 'sea'), card('c', 'sea')], []);
    const log = [
      live.review('a', 'easy', daysAgo(200), { think: 1, total: 2 }),
      live.review('a', 'easy', daysAgo(190), { think: 1, total: 2 }),
      live.review('b', 'good', NOW, { think: 1, total: 2 }),
    ];
    const result = await statsFor([card('a'), card('b', 'sea'), card('c', 'sea')], log);
    expect(result.maturity).toEqual({ fresh: 1, learning: 1, settled: 1 });
    expect(result.topics).toEqual([
      { tag: 'sea', fresh: 1, learning: 1, settled: 0 },
      { tag: 'sky', fresh: 0, learning: 0, settled: 1 },
    ]);
  });

  it('name the cards I failed more than once, the worst first', async () => {
    const log = [
      ...[1, 2, 3].map((days) => entry('a', 'again', daysAgo(days), 0)),
      ...[1, 2].map((days) => entry('b', 'again', daysAgo(days), 0)),
      entry('c', 'again', daysAgo(1), 0),
    ];
    const result = await statsFor([card('a'), card('b'), card('c')], log);
    expect(result.hardest.map((hard) => [hard.card.id, hard.failures])).toEqual([
      ['a', 3],
      ['b', 2],
    ]);
  });

  it('ignore reviews of cards that are not in the deck', async () => {
    const result = await statsFor([card('a')], [entry('gone', 'again', NOW, 0)]);
    expect(result.today.reviews).toBe(0);
  });
});
