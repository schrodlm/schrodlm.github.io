import { expect, test, type Page } from '@playwright/test';

const settled = async (page: Page) => {
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  await page.evaluate(() => document.fonts.ready);
};

const shown = (page: Page) => page.locator('tbody tr:visible .topic');

test('a university with question sets opens with its state exam, in Czech', async ({ page }) => {
  await page.goto('/universities/example-university/');
  const panel = page.getByRole('region', { name: 'Státnice' });
  await expect(panel).toHaveAttribute('lang', 'cs');
  await expect(panel.getByRole('listitem')).toHaveText([/FEX-SPOL\.1\s*společná část\s*3 otázky/, /FEX-OB\.2\s*oborová část\s*1 otázka/]);
  await expect(panel.getByRole('link', { name: 'FEX-SPOL.1' })).toHaveAttribute('href', '/universities/example-university/statnice/fex-spol1/');
  await expect(panel.getByRole('link', { name: 'všechny otázky →' })).toHaveAttribute('href', '/universities/example-university/statnice/');
});

test('a university without question sets has no state exam', async ({ page }) => {
  await page.goto('/universities/placeholder-institute/');
  await expect(page.getByRole('region', { name: 'Státnice' })).toHaveCount(0);
  const response = await page.goto('/universities/placeholder-institute/statnice/');
  expect(response?.status()).toBe(404);
});

test('the state exam lists every question, and chips narrow them by set, course and author', async ({ page }) => {
  await page.goto('/universities/example-university/statnice/');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toHaveText('courses / FEX / státnice');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Státnice');
  await expect(page.getByText('FEX · 4 otázky · 2 okruhy')).toBeVisible();
  await expect(page.locator('.number')).toHaveText(['FEX-SPOL.1 1', 'FEX-SPOL.1 2', 'FEX-SPOL.1 10', 'FEX-OB.2 1']);
  await expect(page.getByText('zobrazeno 4 z 4')).toBeVisible();

  const chip = (group: string, name: RegExp) => page.locator(`[data-filter="${group}"]`).getByRole('button', { name });

  // The compost question belongs to two courses, so it is found under the one it does not list
  // first.
  await chip('predmet', /^FEX-PUD\.1/).click();
  await expect(shown(page)).toHaveText(['Půda a její vrstvy: ornice, podorničí a matečná hornina.', 'Kompost: co do něj patří a jak dlouho zraje.']);
  await expect(chip('predmet', /^FEX-PUD\.1/)).toHaveAttribute('aria-pressed', 'true');

  await chip('okruh', /^FEX-SPOL\.1/).click();
  await expect(shown(page)).toHaveText(['Půda a její vrstvy: ornice, podorničí a matečná hornina.']);
  await expect(page.getByText('zobrazeno 1 z 4')).toBeVisible();
  // An author with no question left among the rows cannot be picked.
  await expect(chip('autor', /^Jana Ukázková/)).toBeDisabled();

  await chip('predmet', /^vše/).click();
  await chip('okruh', /^vše/).click();
  await expect(shown(page)).toHaveCount(4);

  await settled(page);
  await expect(page).toHaveScreenshot('state-exam.png', { fullPage: true });
});

test('a chip picked from the keyboard keeps focus', async ({ page }) => {
  await page.goto('/universities/example-university/statnice/');
  const chip = page.locator('[data-filter="okruh"]').getByRole('button', { name: /^FEX-OB\.2/ });
  await chip.focus();
  await page.keyboard.press('Enter');
  await expect(chip).toHaveAttribute('aria-pressed', 'true');
  await expect(chip).toBeFocused();
  await expect(shown(page)).toHaveCount(1);
});

test('without JavaScript the state exam lists every question and hides the chips', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/universities/example-university/statnice/');
  await expect(shown(page)).toHaveCount(4);
  await expect(page.locator('.filters')).toBeHidden();
  await context.close();
});

test('a question set shows its intro and its own questions', async ({ page }) => {
  await page.goto('/universities/example-university/statnice/fex-spol1/');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toHaveText('courses / FEX / státnice / FEX-SPOL.1');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FEX-SPOL.1');
  await expect(page.getByText('společná část')).toBeVisible();
  await expect(page.getByText('Vymyšlené otázky ke státní zkoušce')).toBeVisible();
  await expect(page.locator('.number')).toHaveText(['1', '2', '10']);
  await expect(page.locator('[data-filter]')).toHaveCount(2);
});

test('a question shows its topic, who wrote and who checked it, and leads to its neighbours', async ({ page }) => {
  await page.goto('/universities/example-university/statnice/fex-spol1/fex-spol1-2/');
  await expect(page).toHaveTitle(/^FEX-SPOL\.1, otázka 2 · /);
  await expect(page.locator('html')).toHaveAttribute('lang', 'cs');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'FEX-SPOL.1' })).toHaveAttribute(
    'href',
    '/universities/example-university/statnice/fex-spol1/',
  );
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('FEX-SPOL.1, otázka 2');
  await expect(page.locator('.topic')).toHaveText('Půda a její vrstvy: ornice, podorničí a matečná hornina.');
  await expect(page.getByRole('term')).toHaveText(['předmět', 'vypracoval', 'kontroloval']);
  await expect(page.getByRole('definition')).toHaveText(['FEX-PUD.1', 'Petr Vzorový', 'Jana Ukázková']);
  // The heading the text opens with is the question's code, which the title already gives.
  await expect(page.getByRole('heading', { name: 'FEX-SPOL.1-2' })).toHaveCount(0);

  const pager = page.getByRole('navigation', { name: 'Otázky' });
  await expect(pager.getByRole('link', { name: '← otázka 1' })).toHaveAttribute('href', '/universities/example-university/statnice/fex-spol1/fex-spol1-1/');
  await expect(pager.getByRole('link', { name: 'otázka 10 →' })).toHaveAttribute('href', '/universities/example-university/statnice/fex-spol1/fex-spol1-10/');
});

test('a question nobody checked yet names no reviewer', async ({ page }) => {
  await page.goto('/universities/example-university/statnice/fex-ob2/fex-ob2-1/');
  await expect(page.getByRole('term')).toHaveText(['předmět', 'vypracoval']);
  await expect(page.getByRole('definition')).toHaveText(['FEX-ZAH.1, FEX-PUD.1', 'Petr Vzorový']);
  const pager = page.getByRole('navigation', { name: 'Otázky' });
  await expect(pager).toHaveText(/první otázka\s*poslední otázka/);
});

test('a question with math and sections renders in the house style', async ({ page }) => {
  await page.goto('/universities/example-university/statnice/fex-spol1/fex-spol1-1/');
  await expect(page.getByRole('heading', { level: 2, name: 'Kontext' })).toBeVisible();
  await settled(page);
  await expect(page).toHaveScreenshot('question.png', { fullPage: true });
});
