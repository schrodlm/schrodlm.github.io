// What the state-exam pages work out from the question sets and their questions: which questions
// are a set's own and in what order, a question's number and topic, and Czech counts. A
// university's state exam is reached at /universities/<university>/statnice/, a set at
// …/statnice/<set>/ and a question at …/statnice/<set>/<question>/, the addresses the converter
// writes into links to them.

import { plainText } from './devlog';
import { leadingHeading } from './leading-heading';

export const stateExamHref = (university: string) => `/universities/${university}/statnice/`;
export const questionSetHref = (university: string, set: string) => `${stateExamHref(university)}${set}/`;

/** A question's id extends its set's address. */
export const questionHref = (university: string, question: string) => `${stateExamHref(university)}${question}/`;

/** A question's id is its set's folder and its own file name: `<set>/<question>`. */
export function questionParams(id: string): { set: string; question: string } {
  const [set = '', question = ''] = id.split('/');
  return { set, question };
}

export const setOfQuestion = (id: string) => questionParams(id).set;

/** The number a question's file name ends with, as in `bi-spol21-7`. */
export function questionNumber(id: string): number | undefined {
  const match = /-(\d+)$/.exec(id);
  return match ? Number(match[1]) : undefined;
}

/** A set's own questions, by number, so question 10 follows question 9. */
export function questionsOf<Q extends { id: string }>(setId: string, questions: readonly Q[]): Q[] {
  return questions
    .filter(({ id }) => setOfQuestion(id) === setId)
    .sort((a, b) => (questionNumber(a.id) ?? 0) - (questionNumber(b.id) ?? 0));
}

/** A university's question sets, in the order the exam lists them. */
export function setsOf<S extends { data: { order: number; university: { id: string } } }>(
  university: string,
  sets: readonly S[],
): S[] {
  return sets.filter((set) => set.data.university.id === university).sort((a, b) => a.data.order - b.data.order);
}

/** A question's title from its set's code and its number: `BI-SPOL.21, otázka 7`. */
export const questionTitle = (setCode: string, id: string) => `${setCode}, otázka ${questionNumber(id) ?? ''}`;

const OPENING_QUOTE = /^\s*<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>\s*/;

/**
 * A question's text opens with its heading, the question's code, and then quotes the topic as the
 * exam states it. The page prints its own title, so the heading goes, and the quote becomes the
 * topic. A question without the quote has no topic and keeps the rest of its text whole.
 */
export function questionText(html: string): { topic?: { html: string; text: string }; html: string } {
  const body = leadingHeading(html).html;
  const match = OPENING_QUOTE.exec(body);
  if (!match) return { html: body };
  const quoted = (match[1] ?? '').trim();
  return { topic: { html: quoted, text: plainText(quoted).trim() }, html: body.slice(match[0].length) };
}

interface Question {
  id: string;
  rendered?: { html: string } | undefined;
  data: { predmet: string[]; autor: string[] };
}

/** A question as a row of the table of questions. */
export interface QuestionRow {
  href: string;
  set: string;
  number: number;
  topic: string;
  courses: string[];
  authors: string[];
}

/** A question's row, given its set's code and the university whose state exam it belongs to. */
export function questionRow(question: Question, setCode: string, university: string): QuestionRow {
  return {
    href: questionHref(university, question.id),
    set: setCode,
    number: questionNumber(question.id) ?? 0,
    topic: questionText(question.rendered?.html ?? '').topic?.text ?? '',
    courses: question.data.predmet,
    authors: question.data.autor,
  };
}

/** A count with its noun in Czech: one form for 1, another for 2 to 4, a third for the rest. */
export function czechCount(count: number, [one, few, many]: readonly [string, string, string]): string {
  const noun = count === 1 ? one : count >= 2 && count <= 4 ? few : many;
  return `${count} ${noun}`;
}

export const QUESTIONS = ['otázka', 'otázky', 'otázek'] as const;
export const SETS = ['okruh', 'okruhy', 'okruhů'] as const;
