import { describe, expect, test } from 'vitest';
import { leadingHeading } from './leading-heading';

describe('the heading a page opens with', () => {
  test('is taken as the title and left out of the HTML', () => {
    const html = '<h1 id="measuring">Measuring an Invented Clock</h1>\n<p>An invented write-up.</p>';
    expect(leadingHeading(html)).toEqual({ heading: 'Measuring an Invented Clock', html: '<p>An invented write-up.</p>' });
  });

  test('reads as plain text when it holds links, code or entities', () => {
    const html = '\n<h1>Drift of <a href="/notes/clock/">the clock</a> in <code>O(n)</code> &amp; more</h1><p>x</p>';
    expect(leadingHeading(html)).toEqual({ heading: 'Drift of the clock in O(n) & more', html: '<p>x</p>' });
  });

  test('is not taken from a page that opens with anything else', () => {
    const html = '<p>Text first.</p><h1>Later</h1>';
    expect(leadingHeading(html)).toEqual({ html });
    expect(leadingHeading('<h2>Introduction</h2>').heading).toBeUndefined();
  });
});
