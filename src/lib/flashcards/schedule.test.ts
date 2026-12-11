import { describe, expect, it } from 'vitest';
import type { Deck, Flashcard, Review } from './deck';
import { DeckSchedule } from './schedule';

const DECK: Deck = { id: 'notes', name: 'Poznámky', newPerDay: 2, retention: 0.9 };
const NOW = new Date(2026, 11, 6, 9, 0);
const first = () => 0;
const SECONDS = { think: 5, total: 8 };

function card(id: string, tag = 'sky', deck = 'notes', note = 'Stars'): Flashcard {
  return { id, deck, note, noteUrl: undefined, tags: [tag], question: `${id}?`, answer: `${id}.` };
}

/** A schedule in which each given card was answered "good" twice, so it left the learning steps. */
async function learned(cards: Flashcard[], ids: string[], daysAgo: number): Promise<DeckSchedule> {
  const schedule = await DeckSchedule.replay(DECK, cards, []);
  const log: Review[] = [];
  const at = new Date(NOW.getTime() - daysAgo * 86_400_000);
  for (const id of ids) {
    log.push(schedule.review(id, 'good', at, SECONDS));
    log.push(schedule.review(id, 'good', new Date(at.getTime() + 600_000), SECONDS));
  }
  return DeckSchedule.replay(DECK, cards, log);
}

describe('replaying the log', () => {
  it('leaves a card nobody reviewed without memory', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a')], []);
    expect(schedule.state('a')?.memory).toBeUndefined();
    expect(schedule.unseen).toBe(1);
  });

  it('gives the same state as the reviews gave when they happened', async () => {
    const live = await DeckSchedule.replay(DECK, [card('a')], []);
    const log = [live.review('a', 'good', NOW, SECONDS), live.review('a', 'hard', new Date(NOW.getTime() + 700_000), SECONDS)];
    const replayed = await DeckSchedule.replay(DECK, [card('a')], log);
    expect(replayed.state('a')?.memory?.dueAt).toEqual(live.state('a')?.memory?.dueAt);
    expect(replayed.state('a')?.memory?.stability).toBe(live.state('a')?.memory?.stability);
  });

  it('does not depend on the order the sessions were read in', async () => {
    const live = await DeckSchedule.replay(DECK, [card('a')], []);
    const log = [live.review('a', 'good', NOW, SECONDS), live.review('a', 'good', new Date(NOW.getTime() + 700_000), SECONDS)];
    const backwards = await DeckSchedule.replay(DECK, [card('a')], [...log].reverse());
    expect(backwards.state('a')?.memory?.dueAt).toEqual(live.state('a')?.memory?.dueAt);
  });

  it('skips reviews of cards that are gone or belong to another deck', async () => {
    const live = await DeckSchedule.replay(DECK, [card('a')], []);
    const entry = live.review('a', 'good', NOW, SECONDS);
    const schedule = await DeckSchedule.replay(DECK, [card('b'), card('c', 'sky', 'english')], [entry, { ...entry, card: 'c' }]);
    expect(schedule.states.map((state) => state.card.id)).toEqual(['b']);
    expect(schedule.unseen).toBe(1);
  });
});

describe('a review', () => {
  it('records where the scheduler put the card and how long it took', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a')], []);
    const entry = schedule.review('a', 'good', NOW, SECONDS);
    expect(entry).toMatchObject({ card: 'a', rating: 'good', at: NOW.toISOString(), thinkSeconds: 5, seconds: 8 });
    expect(entry.dueAt).toBe(schedule.state('a')?.memory?.dueAt.toISOString());
  });

  it('brings a new card back within the session until it is known twice', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a')], []);
    schedule.review('a', 'good', NOW, SECONDS);
    expect(schedule.returnsThisSession('a')).toBe(true);
    schedule.review('a', 'good', new Date(NOW.getTime() + 600_000), SECONDS);
    expect(schedule.returnsThisSession('a')).toBe(false);
  });

  it('brings a card I knew back later than one I did not', async () => {
    const schedule = await learned([card('a')], ['a'], 10);
    const back = schedule.comesBack('a', NOW);
    expect(back.again.getTime()).toBeLessThan(back.hard.getTime());
    expect(back.hard.getTime()).toBeLessThan(back.good.getTime());
    expect(back.good.getTime()).toBeLessThan(back.easy.getTime());
  });

  it('can be taken back', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a')], []);
    const before = schedule.state('a')!;
    schedule.review('a', 'again', NOW, SECONDS);
    schedule.restore(before);
    expect(schedule.state('a')?.memory).toBeUndefined();
  });

  it('waits longer for a deck with a lower target', async () => {
    const strict = await DeckSchedule.replay({ ...DECK, retention: 0.95 }, [card('a')], []);
    const relaxed = await DeckSchedule.replay({ ...DECK, retention: 0.8 }, [card('a')], []);
    for (const schedule of [strict, relaxed]) {
      schedule.review('a', 'good', NOW, SECONDS);
      schedule.review('a', 'good', new Date(NOW.getTime() + 600_000), SECONDS);
    }
    expect(relaxed.state('a')!.memory!.dueAt.getTime()).toBeGreaterThan(strict.state('a')!.memory!.dueAt.getTime());
  });
});

describe("a session's plan", () => {
  it('holds new cards to the daily limit of the deck', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a'), card('b'), card('c')], []);
    expect(schedule.plan(NOW, first)).toEqual({ ids: ['a', 'b'], newCards: 2, backlog: false });
  });

  it('counts the cards already started today against the limit', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a'), card('b'), card('c')], []);
    schedule.review('a', 'easy', NOW, SECONDS);
    expect(schedule.plan(NOW, first).newCards).toBe(1);
  });

  it('hands out more new cards when asked', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a'), card('b'), card('c')], []);
    expect(schedule.plan(NOW, first, {}, 1).newCards).toBe(3);
  });

  it('includes a card due later today and leaves out one due tomorrow', async () => {
    const schedule = await learned([card('a'), card('b')], ['a', 'b'], 30);
    const dueA = schedule.state('a')!.memory!.dueAt;
    const morningOfDueDay = new Date(dueA.getFullYear(), dueA.getMonth(), dueA.getDate(), 0, 5);
    const dayBefore = new Date(dueA.getFullYear(), dueA.getMonth(), dueA.getDate() - 1, 23, 0);
    expect(schedule.plan(morningOfDueDay, first).ids.sort()).toEqual(['a', 'b']);
    expect(schedule.plan(dayBefore, first).ids).toEqual([]);
  });

  it('spreads new cards among the due ones', async () => {
    const cards = ['a', 'b', 'c', 'd', 'n1', 'n2'].map((id) => card(id));
    const schedule = await learned(cards, ['a', 'b', 'c', 'd'], 400);
    const plan = schedule.plan(NOW, first);
    expect(plan.ids).toHaveLength(6);
    expect(plan.ids.indexOf('n2') - plan.ids.indexOf('n1')).toBeGreaterThan(1);
  });

  it('narrows to one topic', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a', 'sky'), card('b', 'sea')], []);
    expect(schedule.plan(NOW, first, { tag: 'sea' }).ids).toEqual(['b']);
  });

  it('narrows to one note', async () => {
    const schedule = await DeckSchedule.replay(DECK, [card('a', 'sky', 'notes', 'Stars'), card('b', 'sky', 'notes', 'Clouds')], []);
    expect(schedule.plan(NOW, first, { note: 'Clouds' }).ids).toEqual(['b']);
  });

  it('narrows to one note of one topic', async () => {
    const cards = [card('a', 'sky', 'notes', 'Stars'), card('b', 'sea', 'notes', 'Stars'), card('c', 'sea', 'notes', 'Tides')];
    const schedule = await DeckSchedule.replay({ ...DECK, newPerDay: 5 }, cards, []);
    expect(schedule.plan(NOW, first, { tag: 'sea', note: 'Stars' }).ids).toEqual(['b']);
  });

  it('lists the notes that have something to review, the fullest first', async () => {
    const cards = [card('a', 'sky', 'notes', 'Stars'), card('b', 'sea', 'notes', 'Tides'), card('c', 'sea', 'notes', 'Tides')];
    const schedule = await DeckSchedule.replay({ ...DECK, newPerDay: 5 }, cards, []);
    expect(schedule.notes(NOW)).toEqual([
      { note: 'Tides', count: 2 },
      { note: 'Stars', count: 1 },
    ]);
  });

  it('lists only the notes of the topic asked for', async () => {
    const cards = [card('a', 'sky', 'notes', 'Stars'), card('b', 'sea', 'notes', 'Tides')];
    const schedule = await DeckSchedule.replay({ ...DECK, newPerDay: 5 }, cards, []);
    expect(schedule.notes(NOW, 'sky')).toEqual([{ note: 'Stars', count: 1 }]);
  });

  it('lists the topics that have something to review, the fullest first', async () => {
    const schedule = await DeckSchedule.replay({ ...DECK, newPerDay: 5 }, [card('a', 'sky'), card('b', 'sea'), card('c', 'sea')], []);
    expect(schedule.topics(NOW)).toEqual([
      { tag: 'sea', count: 2 },
      { tag: 'sky', count: 1 },
    ]);
  });
});

describe('more due than one session holds', () => {
  const many = Array.from({ length: 40 }, (_, index) => card(`c${String(index).padStart(2, '0')}`));

  it('asks first the cards reviewed most recently and holds new cards back', async () => {
    const old = await learned([...many, card('new')], many.slice(0, 39).map((entry) => entry.id), 30);
    const recently = new Date(NOW.getTime() - 5 * 86_400_000);
    old.review('c39', 'good', recently, SECONDS);
    old.review('c39', 'good', new Date(recently.getTime() + 600_000), SECONDS);
    const plan = old.plan(NOW, first);
    expect(plan.backlog).toBe(true);
    expect(plan.newCards).toBe(0);
    expect(plan.ids).toHaveLength(40);
    expect(plan.ids[0]).toBe('c39');
  });

  it('holds new cards back in a topic too', async () => {
    const schedule = await learned([...many, card('new', 'sea')], many.map((entry) => entry.id), 30);
    expect(schedule.plan(NOW, first, { tag: 'sea' })).toEqual({ ids: [], newCards: 0, backlog: true });
  });

  it('still gives new cards I ask for', async () => {
    const schedule = await learned([...many, card('new')], many.map((entry) => entry.id), 30);
    expect(schedule.plan(NOW, first, {}, 1).newCards).toBe(1);
  });
});
