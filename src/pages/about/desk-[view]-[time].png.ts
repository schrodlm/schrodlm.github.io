// The desk's resting frame, drawn at build time by the same renderer the page turns it with: the
// picture a visitor sees before the script runs, without JavaScript, and with reduced motion.
// /about/desk-wide-day.png frames the whole desk, /about/desk-narrow-day.png the tower, for a phone,
// and each has a night print beside it.
import type { APIRoute, GetStaticPaths } from 'astro';
import { PAPERS, render, REST, VIEWS, type Time } from '../../lib/desk/render';
import { png } from '../../lib/png';

type View = keyof typeof VIEWS;

export const getStaticPaths = (() =>
  (Object.keys(VIEWS) as View[]).flatMap((view) =>
    (Object.keys(PAPERS) as Time[]).map((time) => ({ params: { view, time } })),
  )) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => {
  const frame = render(REST, VIEWS[params.view as View], PAPERS[params.time as Time]);
  return new Response(new Uint8Array(png({ w: frame.w, h: frame.h, data: frame.pixels })), {
    headers: { 'Content-Type': 'image/png' },
  });
};
