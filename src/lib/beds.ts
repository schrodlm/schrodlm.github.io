// The beds of the notes list: a note's first tag names its bed, its subject, and the rest are its
// subtags.
import { byTitle } from './pages';

export const UNTAGGED = 'untagged';

interface Tagged {
  id: string;
  data: { title: string; tags: string[] };
}

export interface Subtag {
  tag: string;
  count: number;
}

export interface Bed<T extends Tagged> {
  tag: string;
  notes: T[];
  subtags: Subtag[];
}

/** A tag as the list words it, with spaces for its underscores. */
export const tagName = (tag: string) => tag.replaceAll('_', ' ');

/** The beds from the fullest to the emptiest, each with its notes from A to Z, the untagged last. */
export function beds<T extends Tagged>(notes: readonly T[]): Bed<T>[] {
  const byBed = new Map<string, T[]>();
  for (const note of byTitle(notes)) {
    const tag = note.data.tags[0] ?? UNTAGGED;
    const bed = byBed.get(tag) ?? [];
    bed.push(note);
    byBed.set(tag, bed);
  }
  const bedOf = (tag: string, notes: T[]): Bed<T> => ({ tag, notes, subtags: subtagsOf(notes) });
  const tagged = [...byBed]
    .filter(([tag]) => tag !== UNTAGGED)
    .map(([tag, notes]) => bedOf(tag, notes))
    .sort((a, b) => b.notes.length - a.notes.length || a.tag.localeCompare(b.tag));
  const untagged = byBed.get(UNTAGGED);
  return untagged ? [...tagged, bedOf(UNTAGGED, untagged)] : tagged;
}

function subtagsOf(notes: readonly Tagged[]): Subtag[] {
  const counts = new Map<string, number>();
  for (const note of notes) {
    for (const tag of note.data.tags.slice(1)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/** Text as search compares it: lower case, without accents. */
const fold = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Whether a note with this title and these tags answers the query. An empty query answers all. */
export function matches(query: string, title: string, tags: readonly string[]): boolean {
  const wanted = fold(query.trim());
  return !wanted || [title, ...tags.map(tagName)].some((text) => fold(text).includes(wanted));
}

/** Where the query sits in a title, as the start and end of the found text, if it does. */
export function foundIn(query: string, title: string): { start: number; end: number } | undefined {
  const wanted = fold(query.trim());
  if (!wanted) return undefined;
  // Each character is folded on its own, so a match maps back to the characters it came from.
  const chars = [...title];
  const folded = chars.map(fold);
  const offset = (index: number) => chars.slice(0, index).join('').length;
  for (let first = 0; first < chars.length; first++) {
    let text = '';
    for (let last = first; last < chars.length && text.length < wanted.length; last++) {
      text += folded[last];
      if (!text.startsWith(wanted)) continue;
      // An accent written after its letter goes with the letter.
      while (folded[last + 1] === '') last++;
      return { start: offset(first), end: offset(last + 1) };
    }
  }
  return undefined;
}
