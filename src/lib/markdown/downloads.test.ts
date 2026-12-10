import { markdownToHtml } from 'satteri';
import { describe, expect, it } from 'vitest';
import { downloadPlugin, pdfName } from './downloads.ts';
import { figurePlugin } from './figures.ts';

async function render(markdown: string) {
  return (await markdownToHtml(markdown, { hastPlugins: [downloadPlugin, figurePlugin] })).html.trim();
}

describe('downloadPlugin', () => {
  it('turns an embedded PDF into a button that opens it, labelled by its file name', async () => {
    expect(await render('![Image](/assets/img/Sample%20document.pdf)')).toBe(
      '<p><span class="download"><a class="download-button" href="/assets/img/Sample%20document.pdf">Download PDF ↓</a> <span class="download-label">Sample document.pdf</span></span></p>',
    );
  });

  it('labels the button by real alt text', async () => {
    expect(await render('![Semester report](/assets/img/a.pdf)')).toContain('<span class="download-label">Semester report</span>');
  });

  it('shows only the label of a PDF inside a link, so no link sits in another', async () => {
    expect(await render('[![Image](/assets/img/a.pdf)](https://example.com)')).toBe(
      '<p><a href="https://example.com"><span class="download"><span class="download-label">a.pdf</span></span></a></p>',
    );
  });

  it('turns a PDF inside a line of text into a button in the line', async () => {
    expect(await render('Text ![Image](/assets/img/a.pdf) more.')).toMatch(/^<p>Text <span class="download">.*<\/span> more\.<\/p>$/);
  });

  it('leaves an image an image', async () => {
    expect(await render('![A flow](/assets/img/a.png)')).toMatch(/^<figure class="figure"><img /);
  });
});

describe('the name of an embedded PDF', () => {
  it('is its decoded file name', () => {
    expect(pdfName('/assets/img/FEX%20semestr%C3%A1ln%C3%AD%20pr%C3%A1ce.PDF?v=1')).toBe('FEX semestrální práce.PDF');
  });

  it('is undefined for any other file', () => {
    expect(pdfName('/assets/img/a.png')).toBeUndefined();
    expect(pdfName('/notes/pdf/')).toBeUndefined();
  });
});
