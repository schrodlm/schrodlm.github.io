// What the course pages work out from the courses and their materials: a course's name without its
// code, its ratings as meters, the order courses are listed in, which materials are its own and
// what each is titled. A course is reached at /courses/<slug>/, a material at
// /courses/<course>/<material>/ and a university at /universities/<slug>/, the addresses the
// converter writes into links to them.

import { leadingHeading } from './leading-heading';

export type Semester = 'winter' | 'summer';

/** A course as far as listing it goes: when I took it, and its code. */
export interface Placed {
  data: { year: string; semester: Semester; code: string };
}

export const courseHref = (id: string) => `/courses/${id}/`;
export const universityHref = (id: string) => `/universities/${id}/`;

/** A course has a review when there is text below its front matter. */
export const hasReview = (course: { body?: string | undefined }) => Boolean(course.body?.trim());

export const materialHref = (id: string) => `/courses/${id}/`;

/** A material's id is its course's folder and its own file name: `<course>/<material>`. */
export function materialParams(id: string): { course: string; material: string } {
  const [course = '', material = ''] = id.split('/');
  return { course, material };
}

export const courseOfMaterial = (id: string) => materialParams(id).course;

/** A course's own materials, in the order of their file names, which is how I number them. */
export function materialsOf<M extends { id: string }>(courseId: string, materials: readonly M[]): M[] {
  return materials
    .filter(({ id }) => courseOfMaterial(id) === courseId)
    .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/** A course has a page of its own when it has a review or materials to show. */
export const hasPage = (course: { id: string; body?: string | undefined }, materials: readonly { id: string }[]) =>
  hasReview(course) || materialsOf(course.id, materials).length > 0;

interface MaterialPage {
  rendered?: { html: string } | undefined;
  data: { title: string };
}

/** A material's title, the heading its text opens with or else its file title, and its text without that heading. */
export function materialText(material: MaterialPage): { title: string; html: string } {
  const { heading, html } = leadingHeading(material.rendered?.html ?? '');
  return { title: heading ? heading : material.data.title, html };
}

export const materialTitle = (material: MaterialPage) => materialText(material).title;

/** The course's name: its title without the code in front, as in `NSWI035 - Principy…`. */
export function courseName(title: string, code: string): string {
  const rest = title.slice(code.length);
  if (!title.startsWith(code) || !/^[\s\-–—:·]/.test(rest)) return title;
  return rest.replace(/^[\s\-–—:·]+/, '') || title;
}

/** A rating as written: `4`, or `3.5` for a half step. */
export const formatRating = (value: number) => (Number.isInteger(value) ? String(value) : value.toFixed(1));

interface MeterRun {
  part: 'on' | 'off';
  text: string;
}

const FULL = '█';
const EMPTY = '░';

/**
 * A rating from 1 to 5 as a short meter: five cells two characters wide, a whole point filling a
 * cell and a half point half of one. The filled part comes first, then the rest.
 */
export function meter(value: number): MeterRun[] {
  const cells = [1, 2, 3, 4, 5].map((point) =>
    value >= point ? FULL + FULL : value >= point - 0.5 ? FULL + EMPTY : EMPTY + EMPTY,
  );
  const drawn = cells.join(' ');
  const end = drawn.lastIndexOf(FULL) + 1;
  return [
    { part: 'on' as const, text: drawn.slice(0, end) },
    { part: 'off' as const, text: drawn.slice(end) },
  ].filter((run) => run.text);
}

const SEMESTERS: Semester[] = ['winter', 'summer'];

/** Courses in the order I took them: by academic year, winter before summer, then by code. */
export function oldestFirst<C extends Placed>(courses: readonly C[]): C[] {
  return [...courses].sort(
    ({ data: a }, { data: b }) =>
      a.year.localeCompare(b.year) ||
      SEMESTERS.indexOf(a.semester) - SEMESTERS.indexOf(b.semester) ||
      a.code.localeCompare(b.code),
  );
}

interface Year<C> {
  year: string;
  semesters: { semester: Semester; courses: C[] }[];
}

/** Courses grouped by academic year and then by semester, oldest first. */
export function byYearAndSemester<C extends Placed>(courses: readonly C[]): Year<C>[] {
  const years: Year<C>[] = [];
  for (const course of oldestFirst(courses)) {
    const { year, semester } = course.data;
    let last = years.at(-1);
    if (last?.year !== year) years.push((last = { year, semesters: [] }));
    const group = last.semesters.at(-1);
    if (group?.semester === semester) group.courses.push(course);
    else last.semesters.push({ semester, courses: [course] });
  }
  return years;
}

/** How many courses there are and the academic years they span: `3 courses · 2023/24–2025/26`. */
export function courseFacts(courses: readonly Placed[]): string {
  const count = `${courses.length} ${courses.length === 1 ? 'course' : 'courses'}`;
  if (courses.length === 0) return count;
  const years = courses.map(({ data }) => data.year).sort();
  const [first, last] = [years[0], years.at(-1)];
  return `${count} · ${first === last ? first : `${first}–${last}`}`;
}

interface Ratings {
  difficulty: number;
  usefulness: number;
  teaching: number;
}

/** The three ratings in their order on the page. */
export const RATED = ['difficulty', 'usefulness', 'teaching'] as const;

/** The ratings on one line, for a course in a list: `difficulty 3.5 · usefulness 4 · teaching 5`. */
export const compactScores = (ratings: Ratings) =>
  RATED.map((name) => `${name} ${formatRating(ratings[name])}`).join(' · ');
