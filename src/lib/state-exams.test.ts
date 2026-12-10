import { describe, expect, test } from 'vitest';
import {
  czechCount,
  questionHref,
  questionNumber,
  questionParams,
  questionRow,
  questionSetHref,
  questionsOf,
  questionText,
  questionTitle,
  QUESTIONS,
  SETS,
  setsOf,
  stateExamHref,
} from './state-exams';

const ids = (entries: { id: string }[]) => entries.map(({ id }) => id);

describe('the addresses', () => {
  test('put the state exam, a set and a question below their university', () => {
    expect(stateExamHref('example-university')).toBe('/universities/example-university/statnice/');
    expect(questionSetHref('example-university', 'fex-spol1')).toBe('/universities/example-university/statnice/fex-spol1/');
    expect(questionHref('example-university', 'fex-spol1/fex-spol1-2')).toBe(
      '/universities/example-university/statnice/fex-spol1/fex-spol1-2/',
    );
  });

  test('split a question id into its set and its own name', () => {
    expect(questionParams('fex-spol1/fex-spol1-2')).toEqual({ set: 'fex-spol1', question: 'fex-spol1-2' });
  });
});

describe('a question number', () => {
  test('is the number its file name ends with', () => {
    expect(questionNumber('fex-spol1/fex-spol1-10')).toBe(10);
  });

  test('is missing when the file name ends otherwise', () => {
    expect(questionNumber('fex-spol1/fex-spol1-notes')).toBeUndefined();
  });
});

describe("a question's title", () => {
  test('is its set code and its number', () => {
    expect(questionTitle('FEX-SPOL.1', 'fex-spol1/fex-spol1-7')).toBe('FEX-SPOL.1, otázka 7');
  });
});

describe("a set's questions", () => {
  const questions = [{ id: 'fex-spol1/fex-spol1-10' }, { id: 'fex-ob2/fex-ob2-1' }, { id: 'fex-spol1/fex-spol1-2' }];

  test('are its own, by number, so 10 follows 2', () => {
    expect(ids(questionsOf('fex-spol1', questions))).toEqual(['fex-spol1/fex-spol1-2', 'fex-spol1/fex-spol1-10']);
  });
});

describe("a university's sets", () => {
  const set = (id: string, university: string, order: number) => ({ id, data: { order, university: { id: university } } });

  test('are its own, in their order', () => {
    const sets = [set('b', 'example-university', 2), set('x', 'placeholder-institute', 1), set('a', 'example-university', 1)];
    expect(ids(setsOf('example-university', sets))).toEqual(['a', 'b']);
  });
});

describe("a question's text", () => {
  test('loses its heading and gives its opening quote as the topic', () => {
    const { topic, html } = questionText('<h1>FEX-SPOL.1-1</h1>\n<blockquote>\n<p>Půda &amp; vrstvy.</p>\n</blockquote>\n<p>Odpověď.</p>');
    expect(topic).toEqual({ html: '<p>Půda &amp; vrstvy.</p>', text: 'Půda & vrstvy.' });
    expect(html).toBe('<p>Odpověď.</p>');
  });

  test('has no topic when it opens without a quote, and keeps the rest whole', () => {
    expect(questionText('<h1>FEX-SPOL.1-1</h1>\n<p>Odpověď.</p>')).toEqual({ html: '<p>Odpověď.</p>' });
  });
});

describe('a row of the table of questions', () => {
  test('links the question and gives its set, number, topic, courses and authors', () => {
    const question = {
      id: 'fex-ob2/fex-ob2-1',
      rendered: { html: '<h1>FEX-OB.2-1</h1><blockquote><p>Kompost.</p></blockquote>' },
      data: { predmet: ['FEX-ZAH.1', 'FEX-PUD.1'], autor: ['Petr Vzorový'] },
    };
    expect(questionRow(question, 'FEX-OB.2', 'example-university')).toEqual({
      href: '/universities/example-university/statnice/fex-ob2/fex-ob2-1/',
      set: 'FEX-OB.2',
      number: 1,
      topic: 'Kompost.',
      courses: ['FEX-ZAH.1', 'FEX-PUD.1'],
      authors: ['Petr Vzorový'],
    });
  });
});

describe('a Czech count', () => {
  test.each([
    [1, '1 otázka'],
    [3, '3 otázky'],
    [5, '5 otázek'],
    [24, '24 otázek'],
    [0, '0 otázek'],
  ])('of %i questions reads %s', (count, expected) => {
    expect(czechCount(count, QUESTIONS)).toBe(expected);
  });

  test('takes the noun it is given', () => {
    expect(czechCount(2, SETS)).toBe('2 okruhy');
  });
});
