// What the page keeps in this browser: the token, sessions not yet written to the repository, and
// copies of what it has already read. Everything is in localStorage, which only this site's pages
// in this browser can read.
import { parseSession, serializeSession, type Session } from './deck';
import type { RepositoryFile } from './github';

const PREFIX = 'flashcards.';
const TOKEN = `${PREFIX}token`;
const DEVICE = `${PREFIX}device`;
const DECK = `${PREFIX}deck`;
const LISTING = `${PREFIX}listing`;
const UNSENT = `${PREFIX}unsent.`;
const SENT = `${PREFIX}sent.`;
const FILE = `${PREFIX}file.`;

function keysWith(prefix: string): string[] {
  const keys: string[] = [];
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (key !== null && key.startsWith(prefix)) keys.push(key);
  }
  return keys;
}

/** Stores a copy the page can live without. A full storage loses the copy, never the page. */
function keepIfRoom(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The copy is fetched again next time.
  }
}

export function token(): string | undefined {
  return localStorage.getItem(TOKEN) ?? undefined;
}

export function rememberToken(value: string): void {
  localStorage.setItem(TOKEN, value);
}

/** Forgets the token alone: reviews that were not sent yet wait for the next one. */
export function forgetToken(): void {
  localStorage.removeItem(TOKEN);
}

/** Removes everything the page ever stored here, unsent reviews included. */
export function forgetEverything(): void {
  for (const key of keysWith(PREFIX)) localStorage.removeItem(key);
}

/** A short random name for this browser, so two devices never name a session file alike. */
export function device(): string {
  const known = localStorage.getItem(DEVICE);
  if (known !== null) return known;
  const fresh = Math.random().toString(36).slice(2, 8).padEnd(6, '0');
  localStorage.setItem(DEVICE, fresh);
  return fresh;
}

/** The deck I reviewed last, so the page opens on it. */
export function lastDeck(): string | undefined {
  return localStorage.getItem(DECK) ?? undefined;
}

export function rememberDeck(id: string): void {
  keepIfRoom(DECK, id);
}

function sessionsUnder(prefix: string): Session[] {
  return keysWith(prefix)
    .sort()
    .map((key) => parseSession(localStorage.getItem(key) ?? '', key.slice(prefix.length)));
}

export function unsentSessions(): Session[] {
  return sessionsUnder(UNSENT);
}

/**
 * Saved after every single rating, so closing the tab loses nothing. Throws when the browser's
 * storage is full; the caller has to tell me, because then closing the tab does lose the session.
 */
export function keepUnsent(session: Session): void {
  localStorage.setItem(`${UNSENT}${session.name}`, serializeSession(session));
}

export function dropUnsent(name: string): void {
  localStorage.removeItem(`${UNSENT}${name}`);
}

/**
 * A session moves here once the repository has it. It stays until a listing of the repository
 * shows its file, because a listing read earlier, or without a connection, does not know it yet.
 */
export function markSent(session: Session): void {
  keepIfRoom(`${SENT}${session.name}`, serializeSession(session));
  dropUnsent(session.name);
}

export function sentSessions(): Session[] {
  return sessionsUnder(SENT);
}

export function dropSent(name: string): void {
  localStorage.removeItem(`${SENT}${name}`);
}

/** A file of the repository by its git hash. A hash never changes meaning, so a copy never goes stale. */
export function fileCopy(sha: string): string | undefined {
  return localStorage.getItem(`${FILE}${sha}`) ?? undefined;
}

export function keepFileCopy(sha: string, content: string): void {
  keepIfRoom(`${FILE}${sha}`, content);
}

/** Drops the copies of files the repository no longer has. */
export function keepOnlyFileCopies(stillUsed: Set<string>): void {
  for (const key of keysWith(FILE)) {
    if (!stillUsed.has(key.slice(FILE.length))) localStorage.removeItem(key);
  }
}

/** The last file listing seen, so the page still opens without a connection. */
export function lastListing(): RepositoryFile[] | undefined {
  const stored = localStorage.getItem(LISTING);
  return stored === null ? undefined : (JSON.parse(stored) as RepositoryFile[]);
}

export function keepListing(listing: RepositoryFile[]): void {
  keepIfRoom(LISTING, JSON.stringify(listing));
}
