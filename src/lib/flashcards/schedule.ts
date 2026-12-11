// When each card comes back. The scheduler is FSRS, from the ts-fsrs library; this file replays my
// review log through it and picks what a session shows.
import { DefaultScheduler, Rating as FsrsRating, type Grade } from 'ts-fsrs';
import { addDays, dayKey } from './days';
import type { Deck, Flashcard, Rating, Review } from './deck';

export const SESSION_MINUTES = 15;
// What a card takes me on average, to say how long a session will be.
export const SECONDS_PER_CARD = 25;
const SESSION_CARDS = (SESSION_MINUTES * 60) / SECONDS_PER_CARD;

function fsrs(retention: number) {
  return DefaultScheduler({ version: 'FSRS-6', desiredRetention: retention });
}

type Scheduler = Awaited<ReturnType<typeof fsrs>>;
type Memory = ReturnType<Scheduler['newCard']>;

const GRADES: Record<Rating, Grade> = {
  again: FsrsRating.Again,
  hard: FsrsRating.Hard,
  good: FsrsRating.Good,
  easy: FsrsRating.Easy,
};

export interface CardState {
  card: Flashcard;
  // Undefined until the card's first review.
  memory: Memory | undefined;
  firstReviewAt: Date | undefined;
}

interface Seconds {
  think: number;
  total: number;
}

function rate(scheduler: Scheduler, memory: Memory | undefined, rating: Rating, at: Date): Memory {
  const before = memory ?? scheduler.newCard({ now: at });
  return scheduler.review({ card: before, grade: GRADES[rating], now: at }).card;
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j]!, result[i]!];
  }
  return result;
}

/** New cards spread evenly among the reviewed ones, so a session never opens with a block of unknowns. */
function interleaved<T>(reviewed: T[], fresh: T[]): T[] {
  if (fresh.length === 0) return reviewed;
  const result: T[] = [];
  const gap = (reviewed.length + fresh.length) / fresh.length;
  let nextFresh = 0;
  let reviewedIndex = 0;
  for (let position = 0; position < reviewed.length + fresh.length; position++) {
    const freshIsDue = nextFresh < fresh.length && position >= Math.floor(nextFresh * gap);
    if (freshIsDue || reviewedIndex >= reviewed.length) result.push(fresh[nextFresh++]!);
    else result.push(reviewed[reviewedIndex++]!);
  }
  return result;
}

/** What a session is narrowed to. A field left out narrows nothing. */
export interface Narrowing {
  tag?: string;
  note?: string;
}

interface Plan {
  ids: string[];
  newCards: number;
  // More is due than one session holds.
  backlog: boolean;
}

/**
 * How far past its memory a card is: the time since its last review, measured in its own stability.
 * The chance that I still know the card falls as this grows.
 */
function forgetting(state: CardState, now: Date): number {
  const memory = state.memory!;
  const elapsed = now.getTime() - (memory.lastReviewAt ?? now).getTime();
  return elapsed / Math.max(memory.stability, 0.001);
}

/** One deck with the memory my reviews so far have left of each of its cards. */
export class DeckSchedule {
  readonly deck: Deck;
  readonly #scheduler: Scheduler;
  readonly #states = new Map<string, CardState>();

  private constructor(deck: Deck, scheduler: Scheduler) {
    this.deck = deck;
    this.#scheduler = scheduler;
  }

  /** Replays the reviews in the order they happened. Reviews of cards that are not in the deck are skipped. */
  static async replay(deck: Deck, cards: Flashcard[], reviews: Review[]): Promise<DeckSchedule> {
    const scheduler = await fsrs(deck.retention);
    const schedule = new DeckSchedule(deck, scheduler);
    for (const card of cards) {
      if (card.deck === deck.id) schedule.#states.set(card.id, { card, memory: undefined, firstReviewAt: undefined });
    }
    for (const entry of [...reviews].sort((a, b) => a.at.localeCompare(b.at))) {
      const state = schedule.#states.get(entry.card);
      if (state === undefined) continue;
      const at = new Date(entry.at);
      state.memory = rate(scheduler, state.memory, entry.rating, at);
      state.firstReviewAt ??= at;
    }
    return schedule;
  }

  get states(): CardState[] {
    return [...this.#states.values()];
  }

  state(id: string): CardState | undefined {
    return this.#states.get(id);
  }

  /** Puts a card's state back, to undo a rating. */
  restore(state: CardState): void {
    this.#states.set(state.card.id, state);
  }

  /** Rates a card and returns the log entry that records it. */
  review(id: string, rating: Rating, at: Date, seconds: Seconds): Review {
    const state = this.#states.get(id);
    if (state === undefined) throw new Error(`card ${id} is not in deck ${this.deck.id}`);
    const memory = rate(this.#scheduler, state.memory, rating, at);
    this.#states.set(id, { card: state.card, memory, firstReviewAt: state.firstReviewAt ?? at });
    return {
      card: id,
      rating,
      at: at.toISOString(),
      dueAt: memory.dueAt.toISOString(),
      stability: memory.stability,
      scheduledDays: memory.scheduledDays,
      thinkSeconds: seconds.think,
      seconds: seconds.total,
    };
  }

  /** When the card would come back after each rating, to show under the buttons. */
  comesBack(id: string, at: Date): Record<Rating, Date> {
    const memory = this.#states.get(id)?.memory;
    return {
      again: rate(this.#scheduler, memory, 'again', at).dueAt,
      hard: rate(this.#scheduler, memory, 'hard', at).dueAt,
      good: rate(this.#scheduler, memory, 'good', at).dueAt,
      easy: rate(this.#scheduler, memory, 'easy', at).dueAt,
    };
  }

  /** True when a card just rated should be asked again before the session ends. */
  returnsThisSession(id: string): boolean {
    return this.#states.get(id)?.memory?.scheduleStatus === 'learning';
  }

  get unseen(): number {
    return this.states.filter((state) => state.memory === undefined).length;
  }

  /** The soonest any reviewed card comes back. */
  get nextDue(): Date | undefined {
    const dues = this.states.flatMap((state) => (state.memory === undefined ? [] : [state.memory.dueAt]));
    return dues.sort((a, b) => a.getTime() - b.getTime())[0];
  }

  /**
   * The cards a session shows, in order: everything due by the end of today, shuffled across
   * topics, with new cards up to the deck's daily limit spread among them. `only` narrows the
   * session to one topic, one note or both; `extraNew` lifts the limit.
   *
   * With more due than one session holds, the cards I most likely still know come first and new
   * cards wait: a session ends on time, so the order decides which cards it saves, and a card
   * already forgotten costs the same tomorrow.
   */
  plan(now: Date, random: () => number, only: Narrowing = {}, extraNew = 0): Plan {
    const matches = (state: CardState) =>
      (only.tag === undefined || state.card.tags.includes(only.tag)) && (only.note === undefined || state.card.note === only.note);
    const seen = this.states.filter((state) => state.memory !== undefined);
    const startedToday = seen.filter((state) => dayKey(state.firstReviewAt!) === dayKey(now)).length;
    const tomorrow = addDays(now, 1);
    const dueInDeck = seen.filter((state) => state.memory!.dueAt < tomorrow);
    const dueStates = dueInDeck.filter(matches);
    // Decided for the whole deck: a topic or a note is a way to pick from the backlog, not a way around it.
    const backlog = dueInDeck.length > SESSION_CARDS;
    const allowance = (backlog ? 0 : Math.max(0, this.deck.newPerDay - startedToday)) + extraNew;
    const fresh = this.states
      .filter((state) => state.memory === undefined && matches(state))
      .slice(0, allowance)
      .map((state) => state.card.id);
    const ordered = backlog
      ? [...dueStates].sort((a, b) => forgetting(a, now) - forgetting(b, now) || a.card.id.localeCompare(b.card.id))
      : shuffled(dueStates, random);
    const due = ordered.map((state) => state.card.id);
    return { ids: interleaved(due, fresh), newCards: fresh.length, backlog };
  }

  /** The topics that have something to review today, with how much. */
  topics(now: Date): { tag: string; count: number }[] {
    const tags = [...new Set(this.states.flatMap((state) => state.card.tags))];
    return tags
      .map((tag) => ({ tag, count: this.plan(now, () => 0, { tag }).ids.length }))
      .filter((topic) => topic.count > 0)
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  }

  /** The notes that have something to review today, with how much; `tag` keeps those of one topic. */
  notes(now: Date, tag?: string): { note: string; count: number }[] {
    const notes = [...new Set(this.states.map((state) => state.card.note))];
    return notes
      .map((note) => ({ note, count: this.plan(now, () => 0, { tag, note }).ids.length }))
      .filter((entry) => entry.count > 0)
      .sort((a, b) => b.count - a.count || a.note.localeCompare(b.note));
  }
}
