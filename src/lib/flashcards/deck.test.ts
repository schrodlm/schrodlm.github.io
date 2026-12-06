import { describe, expect, it } from 'vitest';
import { parseCards, parseSession, serializeSession, sessionName, type Session } from './deck';

const DECK = { id: 'notes', name: 'Poznámky', newPerDay: 5, retention: 0.9 };
const CARD = { id: 'a1', deck: 'notes', note: 'Stars', noteUrl: '/notes/stars/', tags: ['sky'], question: 'Q?', answer: 'A.' };

const SESSION: Session = {
  version: 1,
  name: 'one.json',
  device: 'abc123',
  startedAt: '2026-12-06T08:00:00.000Z',
  endedAt: '2026-12-06T08:05:00.000Z',
  reviews: [
    { card: 'a1', rating: 'good', at: '2026-12-06T08:01:00.000Z', dueAt: '2026-12-06T08:11:00.000Z', stability: 2.3, scheduledDays: 0, thinkSeconds: 6, seconds: 9 },
  ],
  flagged: ['a1'],
};

describe('the cards file', () => {
  it('gives the decks and the cards', () => {
    const file = parseCards(JSON.stringify({ version: 1, decks: [DECK], cards: [CARD] }));
    expect(file).toEqual({ decks: [DECK], cards: [CARD] });
  });

  it('reads a card without a note page', () => {
    const file = parseCards(JSON.stringify({ version: 1, decks: [DECK], cards: [{ ...CARD, noteUrl: null }] }));
    expect(file.cards[0]?.noteUrl).toBeUndefined();
  });

  it('refuses a card in a deck that does not exist', () => {
    const json = JSON.stringify({ version: 1, decks: [DECK], cards: [{ ...CARD, deck: 'gone' }] });
    expect(() => parseCards(json)).toThrow('deck that does not exist');
  });

  it('refuses a version it does not know', () => {
    expect(() => parseCards(JSON.stringify({ version: 2, decks: [], cards: [] }))).toThrow('version');
  });

  it('names the field that has the wrong type', () => {
    const json = JSON.stringify({ version: 1, decks: [DECK], cards: [{ ...CARD, question: 5 }] });
    expect(() => parseCards(json)).toThrow('card 0 question is not text');
  });
});

describe('a session file', () => {
  it('reads back what was written, under the name of its file', () => {
    expect(parseSession(serializeSession(SESSION), 'one.json')).toEqual(SESSION);
  });

  it('does not store its own name', () => {
    expect(serializeSession(SESSION)).not.toContain('one.json');
  });

  it('refuses a rating it does not know', () => {
    const json = serializeSession(SESSION).replace('"good"', '"perfect"');
    expect(() => parseSession(json, 'one.json')).toThrow('review 0 rating is not a rating');
  });

  it('is named by its start and its device, with nothing a file name cannot hold', () => {
    expect(sessionName(new Date('2026-12-06T08:00:00.123Z'), 'abc123')).toBe('2026-12-06T08-00-00-123Z-abc123.json');
  });
});
