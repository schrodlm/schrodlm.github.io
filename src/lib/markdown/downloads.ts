import { defineHastPlugin, type HastNode } from 'satteri';
import { h, text } from './hast';

// Normalized markdown embeds a PDF the way it embeds an image, `![alt](/assets/img/x.pdf)`, and a
// browser draws no image for it. A PDF becomes the button the CV's PDF has, labelled by its alt
// text, or by its file name when it has none. Inside a link it can't be a link itself, so it
// shows only its label there.

// Normalized markdown gives an embed without alt text the alt `Image`, which is no label.
const NO_LABEL = new Set(['', 'Image']);

// The decoded file name of the PDF a link points at, or undefined for any other file.
export function pdfName(src: string): string | undefined {
  const path = src.split(/[?#]/)[0] ?? '';
  if (!path.toLowerCase().endsWith('.pdf')) return undefined;
  return decodeURIComponent(path.slice(path.lastIndexOf('/') + 1));
}

export const downloadPlugin = defineHastPlugin({
  name: 'downloads',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      const src = node.properties['src'];
      const name = typeof src === 'string' ? pdfName(src) : undefined;
      if (name === undefined) return;
      const alt = String(node.properties['alt'] ?? '').trim();
      const label = h('span', { className: ['download-label'] }, [text(NO_LABEL.has(alt) ? name : alt)]);
      if (insideLink(node, (child) => ctx.parent(child))) return h('span', { className: ['download'] }, [label]);
      return h('span', { className: ['download'] }, [
        h('a', { className: ['download-button'], href: src }, [text('Download PDF ↓')]),
        text(' '),
        label,
      ]);
    },
  },
});

type ParentOf = (child: Readonly<HastNode>) => Readonly<HastNode> | undefined;

function insideLink(node: Readonly<HastNode>, parentOf: ParentOf): boolean {
  for (let at = parentOf(node); at !== undefined; at = parentOf(at)) {
    if (at.type === 'element' && at.tagName === 'a') return true;
  }
  return false;
}
