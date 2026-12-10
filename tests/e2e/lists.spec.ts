import { expect, test, type Page } from '@playwright/test';

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

test('the notes list every note in its bed under their intro, each with its mark and subtags', async ({ page }) => {
  await open(page, '/notes/');
  await expect(page.getByRole('link', { name: '[>notes]' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('An invented intro for the notes section')).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 })).toHaveText(['invented systems', 'sample', 'ukazka', 'vymysleno', 'untagged']);
  const links = page.locator('main li a');
  await expect(links).toHaveText([
    'Sample clock',
    'Sample consensus',
    'Sample quorum',
    'Every construct',
    'Ukázková poznámka',
    'Vzorová replikace',
    'A seedling',
    'Lone sample',
    'Sample note',
  ]);
  await expect(page.getByRole('link', { name: 'Vzorová replikace' })).toHaveAttribute('href', '/notes/invented-systems/vzorova-replikace/');
  await expect(page.locator('main li .mark')).toHaveCount(9);
  await expect(page.locator('main li').filter({ hasText: 'Sample quorum' }).locator('.tags')).toHaveText('#agreement #counting');
  await expect(page).toHaveScreenshot('notes.png', { fullPage: true });
});

test.describe('the notes list narrows', () => {
  const shownNotes = (page: Page) => page.locator('main li:visible a');
  const status = (page: Page) => page.locator('[data-shown]');

  test('to a bed picked on the board, and further to one of its subtags', async ({ page }) => {
    await open(page, '/notes/');
    await page.getByRole('group', { name: 'Beds' }).getByRole('button', { name: /invented systems/ }).click();
    await expect(shownNotes(page)).toHaveText(['Sample clock', 'Sample consensus', 'Sample quorum']);
    await expect(page.getByRole('heading', { level: 2 })).toHaveText(['invented systems']);

    await page.getByRole('group', { name: 'Tags in invented systems' }).getByRole('button', { name: '#agreement 2' }).click();
    await expect(shownNotes(page)).toHaveText(['Sample consensus', 'Sample quorum']);
    await expect(status(page)).toHaveText('2 of 9 notes');

    await page.getByRole('button', { name: 'show all' }).click();
    await expect(shownNotes(page)).toHaveCount(9);
    await expect(page.getByRole('searchbox')).toBeFocused();
    await expect(page.getByRole('group', { name: 'Tags in invented systems' })).toBeHidden();
  });

  test('to the notes whose title or tag holds the search, whatever its accents', async ({ page }) => {
    await open(page, '/notes/');
    await page.getByRole('searchbox').fill('ukaz');
    await expect(shownNotes(page)).toHaveText(['Ukázková poznámka', 'Vzorová replikace']);
    await expect(page.locator('main li mark')).toHaveText(['Ukáz']);

    await page.getByRole('searchbox').fill('nothing like it');
    await expect(shownNotes(page)).toHaveCount(0);
    await expect(page.getByText('Nothing grows under that name yet.')).toBeVisible();
  });
});

test('the notes list shows every note, with no search or board, without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/notes/');
  await expect(page.getByRole('searchbox')).toBeHidden();
  await expect(page.getByRole('group', { name: 'Beds' })).toBeHidden();
  await expect(page.locator('main li a')).toHaveCount(9);
  await context.close();
});

test('the posts list every post, the newest first, with its date and mark', async ({ page }) => {
  await open(page, '/posts/');
  await expect(page.locator('main li a')).toHaveText([
    'Notes from the sample garden',
    'Building the sample project',
    'A sample post',
    'Starší ukázkový příspěvek',
  ]);
  await expect(page.locator('main li .date')).toHaveText(['2025-02-20', '2024-06-01', '2024-03-14', '2023-11-02']);
  await expect(page.locator('main li .mark')).toHaveCount(4);
  await expect(page).toHaveScreenshot('posts.png', { fullPage: true });
});
