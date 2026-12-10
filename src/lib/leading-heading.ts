// A page whose text opens with a heading names itself there, while its file title is only the
// file's name. Such a page takes the heading as its title and shows its text without it, so the
// title is not printed twice.
import { plainText } from './devlog';

const OPENING_HEADING = /^\s*<h1\b[^>]*>([\s\S]*?)<\/h1>\s*/;

/**
 * The heading a page's HTML opens with, as plain text, and the HTML without it. A page that opens
 * with anything else keeps its HTML whole and has no heading.
 */
export function leadingHeading(html: string): { heading?: string; html: string } {
  const match = OPENING_HEADING.exec(html);
  if (!match) return { html };
  return { heading: plainText(match[1] ?? ''), html: html.slice(match[0].length) };
}
