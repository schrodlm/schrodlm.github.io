// Where a state-exam question belongs: a question's id is its set's folder and its own file name,
// and the file name ends with the question's number.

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
