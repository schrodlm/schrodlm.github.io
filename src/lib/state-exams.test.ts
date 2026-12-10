import { describe, expect, test } from 'vitest';
import { questionNumber, questionParams } from './state-exams';

describe('a question id', () => {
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
