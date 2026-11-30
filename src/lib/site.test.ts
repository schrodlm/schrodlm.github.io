import { describe, expect, it } from 'vitest';
import { nav } from './site';

const NEWS = 'https://schrodlm.github.io/czeching-news/';

describe('nav', () => {
  it('lists the sections in order, then clascii, then my news', () => {
    expect(nav(undefined, '/', '/').map((item) => item.name)).toEqual([
      'about',
      'notes',
      'posts',
      'projects',
      'courses',
      'cv',
      'clascii',
      'news',
    ]);
  });

  it('puts the base in front of the sections, the showcase included, but never in front of my news', () => {
    const items = nav(undefined, '/site-preview/', '/site-preview/');
    const href = (name: string) => items.find((item) => item.name === name)?.href;
    expect(href('notes')).toBe('/site-preview/notes/');
    expect(href('clascii')).toBe('/site-preview/showcase/clascii/');
    expect(href('news')).toBe(NEWS);
  });

  it('says my news is in Czech, and never marks it current', () => {
    for (const [section, here] of [
      [undefined, '/'],
      ['notes', '/notes/'],
      ['clascii', '/showcase/clascii/'],
      [undefined, '/czeching-news/'],
    ] as const) {
      const news = nav(section, here, '/').find((item) => item.name === 'news');
      expect(news).toEqual({ name: 'news', href: NEWS, current: undefined, hreflang: 'cs' });
    }
  });

  it('marks clascii, not projects, on the showcase', () => {
    const items = nav('clascii', '/showcase/clascii/', '/');
    expect(items.find((item) => item.name === 'clascii')?.current).toBe('page');
    expect(items.find((item) => item.name === 'projects')?.current).toBeUndefined();
    expect(items.filter((item) => item.current)).toHaveLength(1);
  });

  it('gives no other link a language', () => {
    expect(nav(undefined, '/', '/').filter((item) => item.hreflang).map((item) => item.name)).toEqual(['news']);
  });
});
