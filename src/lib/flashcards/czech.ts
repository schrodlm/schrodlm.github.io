// The Czech the flashcards page and its statistics share.
import type { Rating } from './deck';

export const RATING_LABELS: Record<Rating, string> = { again: 'Nevěděl', hard: 'S námahou', good: 'Dobře', easy: 'Snadno' };

/** The form of a noun that goes with a count: 1 kartička, 2 kartičky, 5 kartiček. */
export function formFor(count: number, one: string, few: string, many: string): string {
  if (count === 1) return one;
  if (count >= 2 && count <= 4) return few;
  return many;
}

export function plural(count: number, one: string, few: string, many: string): string {
  return `${count} ${formFor(count, one, few, many)}`;
}
