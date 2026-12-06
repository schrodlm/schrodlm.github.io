// A card's markdown as HTML: CommonMark, LaTeX between dollar signs, and images that are fetched
// later, because they live in the private repository and a plain <img> could not load them.
import katex from 'katex';
import { Marked, type Tokens } from 'marked';

const INLINE_MATH = /^\$\$([\s\S]+?)\$\$|^\$((?:[^$\\\n]|\\.)+?)\$/;

function escapeAttribute(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

const markdown = new Marked({
  extensions: [
    {
      name: 'math',
      level: 'inline',
      start: (source: string) => source.indexOf('$'),
      tokenizer(source: string) {
        const match = INLINE_MATH.exec(source);
        if (match === null) return undefined;
        const display = match[1] !== undefined;
        return { type: 'math', raw: match[0], tex: (match[1] ?? match[2] ?? '').trim(), display };
      },
      renderer: (token: Tokens.Generic) =>
        katex.renderToString(token['tex'] as string, { displayMode: token['display'] as boolean, throwOnError: false }),
    },
  ],
  renderer: {
    image({ href, text }: Tokens.Image) {
      const remote = /^[a-z]+:/i.test(href);
      if (remote) return `<img src="${escapeAttribute(href)}" alt="${escapeAttribute(text)}">`;
      return `<img data-repository-path="${escapeAttribute(href)}" alt="${escapeAttribute(text)}">`;
    },
  },
});

// The HTML is not sanitized: the markdown comes only from my own repository, and whoever could
// write there already holds the token this page would be protecting.
export function renderMarkdown(source: string): string {
  return markdown.parse(source, { async: false });
}
