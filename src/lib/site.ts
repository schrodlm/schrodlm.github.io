// What every page says about the site: my name, and the main nav. The nav lists the site's
// sections in order, with the one a page belongs to marked: `page` on the section's own page, `true`
// on a page inside it. Then it lists my pages beyond the site. A page outside the site is never
// marked current and never takes the base.
import { withBase } from './base-path';

export const NAME = 'Matěj Schrödl';

const SECTIONS = ['about', 'notes', 'posts', 'projects', 'courses', 'cv', 'clascii'] as const;
export type Section = (typeof SECTIONS)[number];

// Where a section lives, when it isn't at /<section>/.
const PATHS: Partial<Record<Section, string>> = { clascii: '/showcase/clascii/' };

export interface NavItem {
  name: Section | 'news';
  href: string;
  current: 'page' | 'true' | undefined;
  // The language of the page the link opens, when it isn't English.
  hreflang?: 'cs';
}

// My pages beyond the site. Their addresses are absolute, so they never take the base.
const BEYOND: NavItem[] = [
  { name: 'news', href: 'https://schrodlm.github.io/czeching-news/', current: undefined, hreflang: 'cs' },
];

/** The nav for the page at `here`, which belongs to `section`, with every section's link below `base`. */
export function nav(section: Section | undefined, here: string, base: string): NavItem[] {
  const sections = SECTIONS.map((name): NavItem => {
    const href = withBase(PATHS[name] ?? `/${name}/`, base);
    const current = name === section ? (here === href ? 'page' : 'true') : undefined;
    return { name, href, current };
  });
  return [...sections, ...BEYOND.map((item) => ({ ...item }))];
}
