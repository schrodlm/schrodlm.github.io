import { expect, test, type Page } from '@playwright/test';

const settled = async (page: Page) => {
  await page.waitForFunction(() => [...document.images].every((i) => !i.checkVisibility() || (i.complete && i.naturalWidth > 0)));
  await page.evaluate(() => document.fonts.ready);
};

const ground = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const DAY = 'rgb(241, 236, 223)';
const NIGHT = 'rgb(17, 26, 21)';
const INK_BY_DAY = 'rgb(31, 43, 35)';
const timeSwitch = (page: Page) => page.getByRole('banner').locator('[data-time-switch]');

test.describe('on a dark system', () => {
  test.use({ colorScheme: 'dark' });

  test('the garden is shown by night, and the switch offers the day', async ({ page }) => {
    await page.goto('/');
    expect(await ground(page)).toBe(NIGHT);
    await expect(timeSwitch(page)).toHaveAccessibleName('Switch to day');
    await expect(timeSwitch(page)).toHaveAttribute('data-time', 'night');
  });

  test('the home page and a note read in the house style by night', async ({ page }) => {
    await page.goto('/');
    await settled(page);
    await expect.soft(page).toHaveScreenshot('home-night.png', { fullPage: true });
    await page.goto('/notes/every-construct/');
    await settled(page);
    await expect(page).toHaveScreenshot('note-night.png', { fullPage: true });
  });

  test('the desk is printed by night', async ({ page }) => {
    await page.goto('/about/');
    await expect(page.locator('.desk .by-night img')).toBeVisible();
    await expect(page.locator('.desk .by-day img')).toBeHidden();
    await expect(page.locator('.desk .by-night img')).toHaveAttribute('src', '/about/desk-wide-night.png');
  });

  test('clascii stays the night jungle whatever the switch chose', async ({ page }) => {
    await page.goto('/');
    await timeSwitch(page).click();
    await page.goto('/showcase/clascii/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('dark');
  });
});

test('the switch shows the night, and the choice is kept on the next page', async ({ page }) => {
  await page.goto('/');
  expect(await ground(page)).toBe(DAY);
  await expect(timeSwitch(page)).toHaveAccessibleName('Switch to night');
  await expect(timeSwitch(page)).toHaveAttribute('data-time', 'day');

  await timeSwitch(page).click();
  expect(await ground(page)).toBe(NIGHT);
  await expect(timeSwitch(page)).toHaveAccessibleName('Switch to day');

  await page.goto('/notes/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  expect(await ground(page)).toBe(NIGHT);
});

test("choosing the system's own time again forgets the choice", async ({ page }) => {
  await page.goto('/');
  await timeSwitch(page).click();
  await timeSwitch(page).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
  expect(await page.evaluate(() => localStorage.getItem('time-of-day'))).toBeNull();
});

test('a page printed at night is printed by day', async ({ page }) => {
  await page.goto('/');
  await timeSwitch(page).click();
  await page.emulateMedia({ media: 'print' });
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('light');
  expect(await page.evaluate(() => getComputedStyle(document.body).color)).toBe(INK_BY_DAY);
});

test('without JavaScript the switch stays hidden and the system decides', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(timeSwitch(page)).toBeHidden();
  expect(await ground(page)).toBe(NIGHT);
  await context.close();
});
