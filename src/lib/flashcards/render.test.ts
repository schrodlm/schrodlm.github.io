import { describe, expect, it } from 'vitest';
import { renderMarkdown } from './render';

describe('a card’s markdown', () => {
  it('renders inline and display LaTeX', () => {
    expect(renderMarkdown('mass $m = 2$ grams')).toContain('class="katex"');
    expect(renderMarkdown('$$\\frac{a}{b}$$')).toContain('katex-display');
  });

  it('leaves dollar signs in code alone', () => {
    const html = renderMarkdown('run `echo $HOME and $PATH` now');
    expect(html).not.toContain('katex');
    expect(html).toContain('<code>echo $HOME and $PATH</code>');
  });

  it('does not take a price for a formula', () => {
    expect(renderMarkdown('it costs $5')).not.toContain('katex');
  });

  it('marks an image of the repository to be fetched later', () => {
    const html = renderMarkdown('![a knot](images/knot.png)');
    expect(html).toContain('data-repository-path="images/knot.png"');
    expect(html).not.toContain('src=');
  });

  it('keeps an image from the web as it is', () => {
    expect(renderMarkdown('![x](https://example.org/x.png)')).toContain('src="https://example.org/x.png"');
  });

  it('renders fenced code', () => {
    expect(renderMarkdown('```sh\n# rebuild\nmake\n```')).toContain('<pre><code class="language-sh"># rebuild\nmake\n</code></pre>');
  });
});
