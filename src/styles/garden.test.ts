import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./garden.css', import.meta.url), 'utf8');

type Time = 'day' | 'night';

// A token is one colour for both times, or light-dark(day, night).
function token(name: string, time: Time = 'day'): string {
  const single = css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6});`, 'i'));
  if (single?.[1]) return single[1];
  const pair = css.match(new RegExp(`--${name}:\\s*light-dark\\(\\s*(#[0-9a-f]{6}),\\s*(#[0-9a-f]{6})\\s*\\);`, 'i'));
  const colour = time === 'day' ? pair?.[1] : pair?.[2];
  if (!colour) throw new Error(`garden.css has no colour --${name}`);
  return colour;
}

// WCAG 2 relative luminance and contrast ratio.
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

describe.each(['day', 'night'] as const)('the palette by %s', (time) => {
  it.each(['ink', 'muted', 'canopy', 'river', 'river-deep', 'earth', 'bark', 'mango-deep', 'hibiscus-deep', 'lagoon-deep'])('%s reads at 4.5:1 or better on sand', (name) => {
    expect(contrast(token(name, time), token('sand', time))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['ink', 'muted', 'canopy', 'river', 'mango-deep', 'lagoon-deep'])('%s, a colour of code, reads at 4.5:1 or better on sage', (name) => {
    expect(contrast(token(name, time), token('sage', time))).toBeGreaterThanOrEqual(4.5);
  });

  it('bark, the footer text, reads at 4.5:1 or better on the footer bar', () => {
    expect(contrast(token('bark', time), token('sand-deep', time))).toBeGreaterThanOrEqual(4.5);
  });
});

describe('the night of clascii', () => {
  it.each(['night-ink', 'night-muted', 'night-accent', 'night-water', 'night-hibiscus'])("%s, a word on clascii's page, reads at 4.5:1 or better on the night", (name) => {
    expect(contrast(token(name), token('night'))).toBeGreaterThanOrEqual(4.5);
  });
});

describe('the fonts', () => {
  it('are served by the site, never fetched from Google', () => {
    expect(css).not.toMatch(/googleapis|gstatic/);
  });

  it('come in Latin and Latin Extended only', () => {
    const files = [...css.matchAll(/url\('([^']+\.woff2)'\)/g)].map((m) => m[1]);
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) expect(file).toMatch(/-latin(-ext)?-/);
  });
});
