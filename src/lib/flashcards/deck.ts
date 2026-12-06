// The two kinds of file in the flashcards repository: the cards, and one file per finished review
// session. Both are read as untrusted JSON and checked field by field.

export const RATINGS = ['again', 'hard', 'good', 'easy'] as const;
export type Rating = (typeof RATINGS)[number];

// A deck is reviewed on its own: its own sessions, its own daily limit of new cards, its own
// target. Notes and vocabulary would otherwise compete for the same minutes.
export interface Deck {
  id: string;
  name: string;
  newPerDay: number;
  // The chance of still knowing a card at the moment it comes back.
  retention: number;
}

export interface Flashcard {
  id: string;
  deck: string;
  // The note the card was made from, and its page on this site when it has one.
  note: string;
  noteUrl: string | undefined;
  tags: string[];
  // Markdown, with LaTeX between dollar signs.
  question: string;
  answer: string;
}

export interface Review {
  card: string;
  rating: Rating;
  at: string;
  // Where the scheduler put the card after this review. The ratings alone are enough to work it
  // out again; these are written so that the log can be read without a scheduler.
  dueAt: string;
  stability: number;
  scheduledDays: number;
  // How long I thought before uncovering the answer, and how long the card took in all.
  thinkSeconds: number;
  seconds: number;
}

export interface Session {
  version: 1;
  // The file's name in the repository, without the folder.
  name: string;
  device: string;
  startedAt: string;
  endedAt: string;
  reviews: Review[];
  // Cards I marked as badly written during the session.
  flagged: string[];
}

function text(value: unknown, field: string): string {
  if (typeof value !== 'string') throw new Error(`${field} is not text`);
  return value;
}

function list(value: unknown, field: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`${field} is not a list`);
  return value;
}

function record(value: unknown, field: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new Error(`${field} is not an object`);
  return value as Record<string, unknown>;
}

function number(value: unknown, field: string): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`${field} is not a number`);
  return value;
}

interface CardsFile {
  decks: Deck[];
  cards: Flashcard[];
}

export function parseCards(json: string): CardsFile {
  const file = record(JSON.parse(json), 'cards file');
  if (file['version'] !== 1) throw new Error('cards file has a version I do not know');
  const decks = list(file['decks'], 'decks').map((entry, index) => {
    const deck = record(entry, `deck ${index}`);
    return {
      id: text(deck['id'], `deck ${index} id`),
      name: text(deck['name'], `deck ${index} name`),
      newPerDay: number(deck['newPerDay'], `deck ${index} newPerDay`),
      retention: number(deck['retention'], `deck ${index} retention`),
    };
  });
  const cards = list(file['cards'], 'cards').map((entry, index) => {
    const card = record(entry, `card ${index}`);
    const noteUrl = card['noteUrl'];
    const deck = text(card['deck'], `card ${index} deck`);
    if (!decks.some((known) => known.id === deck)) throw new Error(`card ${index} is in a deck that does not exist`);
    return {
      id: text(card['id'], `card ${index} id`),
      deck,
      note: text(card['note'], `card ${index} note`),
      noteUrl: noteUrl === undefined || noteUrl === null ? undefined : text(noteUrl, `card ${index} noteUrl`),
      tags: list(card['tags'], `card ${index} tags`).map((tag) => text(tag, `card ${index} tag`)),
      question: text(card['question'], `card ${index} question`),
      answer: text(card['answer'], `card ${index} answer`),
    };
  });
  return { decks, cards };
}

function parseRating(value: unknown, field: string): Rating {
  const rating = RATINGS.find((known) => known === value);
  if (rating === undefined) throw new Error(`${field} is not a rating`);
  return rating;
}

export function parseSession(json: string, name: string): Session {
  const file = record(JSON.parse(json), name);
  if (file['version'] !== 1) throw new Error(`${name} has a version I do not know`);
  return {
    version: 1,
    name,
    device: text(file['device'], 'device'),
    startedAt: text(file['startedAt'], 'startedAt'),
    endedAt: text(file['endedAt'], 'endedAt'),
    reviews: list(file['reviews'], 'reviews').map((entry, index) => {
      const review = record(entry, `review ${index}`);
      return {
        card: text(review['card'], `review ${index} card`),
        rating: parseRating(review['rating'], `review ${index} rating`),
        at: text(review['at'], `review ${index} at`),
        dueAt: text(review['dueAt'], `review ${index} dueAt`),
        stability: number(review['stability'], `review ${index} stability`),
        scheduledDays: number(review['scheduledDays'], `review ${index} scheduledDays`),
        thinkSeconds: number(review['thinkSeconds'], `review ${index} thinkSeconds`),
        seconds: number(review['seconds'], `review ${index} seconds`),
      };
    }),
    flagged: list(file['flagged'], 'flagged').map((id) => text(id, 'flagged card')),
  };
}

/** The session as it is written to the repository: everything but its own file name. */
export function serializeSession(session: Session): string {
  const { name: _name, ...file } = session;
  return `${JSON.stringify(file, null, 2)}\n`;
}

/** A name no other session will have: when it started, and which device it ran on. */
export function sessionName(startedAt: Date, device: string): string {
  return `${startedAt.toISOString().replace(/[:.]/g, '-')}-${device}.json`;
}
