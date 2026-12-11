import { expect, test, type Page } from '@playwright/test';

// The flashcards page talks to GitHub from the browser. Here GitHub is played by the test: an
// invented repository with two decks, one earlier session, and a record of what the page writes.

const TOKEN = 'a-token-that-works';

const CARDS = {
  version: 1,
  decks: [
    { id: 'notes', name: 'Poznámky', newPerDay: 2, retention: 0.9 },
    { id: 'words', name: 'Slovíčka', newPerDay: 3, retention: 0.85 },
  ],
  cards: [
    { id: 'tea', deck: 'notes', note: 'Brewing tea', noteUrl: '/notes/brewing-tea/', tags: ['kitchen'], question: 'Proč ne vroucí vodou?', answer: 'Čaj **zhořkne**. Stačí $80\\,°\\text{C}$.' },
    { id: 'knot', deck: 'notes', note: 'Knots', noteUrl: null, tags: ['outdoors'], question: 'K čemu je lodní smyčka?', answer: 'K uvázání lana ke kůlu.\n\n![uzel](images/knot.png)' },
    { id: 'star', deck: 'notes', note: 'Stars', noteUrl: null, tags: ['sky'], question: 'Která hvězda je nejblíž?', answer: 'Proxima Centauri.' },
    { id: 'dog', deck: 'words', note: 'Animals', noteUrl: null, tags: [], question: 'dog', answer: 'pes' },
  ],
};

interface WrittenSession {
  path: string;
  reviews: { card: string; rating: string; thinkSeconds: number; seconds: number }[];
  flagged: string[];
}

interface FakeRepository {
  written: WrittenSession[];
  failWrites: boolean;
  rejectToken: boolean;
}

// A single transparent pixel.
const PIXEL = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');

function daysAgo(days: number): string {
  return new Date(Date.now() - days * 86_400_000).toISOString();
}

async function fakeRepository(page: Page): Promise<FakeRepository> {
  const repository: FakeRepository = { written: [], failWrites: false, rejectToken: false };
  // The star was learned a month ago and failed twice last week.
  const earlier = {
    version: 1,
    device: 'before',
    startedAt: daysAgo(30),
    endedAt: daysAgo(6),
    flagged: [],
    reviews: [
      { card: 'star', rating: 'good', at: daysAgo(30), dueAt: daysAgo(30), stability: 2, scheduledDays: 0, thinkSeconds: 5, seconds: 9 },
      { card: 'star', rating: 'good', at: daysAgo(29.99), dueAt: daysAgo(27), stability: 2, scheduledDays: 3, thinkSeconds: 5, seconds: 9 },
      { card: 'star', rating: 'again', at: daysAgo(8), dueAt: daysAgo(8), stability: 1, scheduledDays: 0, thinkSeconds: 5, seconds: 9 },
      { card: 'star', rating: 'good', at: daysAgo(7.99), dueAt: daysAgo(7), stability: 1, scheduledDays: 1, thinkSeconds: 5, seconds: 9 },
      { card: 'star', rating: 'again', at: daysAgo(6), dueAt: daysAgo(6), stability: 1, scheduledDays: 0, thinkSeconds: 5, seconds: 9 },
    ],
  };
  const blobs: Record<string, string | Buffer> = {
    cards: JSON.stringify(CARDS),
    earlier: JSON.stringify(earlier),
    why: '## Odpověď je skrytá\n\nVybavování drží déle než čtení.\n',
    knot: PIXEL,
  };
  const tree = [
    { path: 'cards.json', sha: 'cards', type: 'blob' },
    { path: 'why.md', sha: 'why', type: 'blob' },
    { path: 'reviews/earlier.json', sha: 'earlier', type: 'blob' },
    { path: 'images/knot.png', sha: 'knot', type: 'blob' },
  ];
  await page.route('https://api.github.com/**', async (route) => {
    const request = route.request();
    if (repository.rejectToken || request.headers()['authorization'] !== `Bearer ${TOKEN}`) return route.fulfill({ status: 401, json: {} });
    const path = new URL(request.url()).pathname.replace('/repos/schrodlm/flashcards', '');
    if (path === '') return route.fulfill({ json: { name: 'flashcards' } });
    if (path === '/git/trees/HEAD') return route.fulfill({ json: { tree } });
    if (path.startsWith('/git/blobs/')) {
      const blob = blobs[path.slice('/git/blobs/'.length)];
      if (blob === undefined) return route.fulfill({ status: 404, json: {} });
      return route.fulfill({ body: blob, contentType: typeof blob === 'string' ? 'text/plain' : 'image/png' });
    }
    if (path.startsWith('/contents/') && request.method() === 'PUT') {
      if (repository.failWrites) return route.abort();
      const body = JSON.parse(request.postData() ?? '{}') as { content: string };
      const session = JSON.parse(Buffer.from(body.content, 'base64').toString()) as Omit<WrittenSession, 'path'>;
      repository.written.push({ ...session, path: path.slice('/contents/'.length) });
      return route.fulfill({ status: 201, json: {} });
    }
    return route.fulfill({ status: 404, json: {} });
  });
  return repository;
}

async function unlock(page: Page) {
  await page.goto('/cards/');
  await page.getByLabel('Token').fill(TOKEN);
  await page.getByRole('button', { name: 'Odemknout' }).click();
  await expect(page.locator('.count')).toBeVisible();
}

/** Uncovers the answer and rates it, once the rating buttons have woken up. */
async function answer(page: Page, rating: 'Nevěděl' | 'S námahou' | 'Dobře' | 'Snadno') {
  await page.getByRole('button', { name: 'Odkrýt odpověď' }).click();
  const button = page.getByRole('button', { name: rating });
  await expect(button).toBeEnabled();
  await button.click();
}

async function answerUntilDone(page: Page) {
  const reveal = page.getByRole('button', { name: 'Odkrýt odpověď' });
  const done = page.getByRole('button', { name: 'Hotovo' });
  for (let asked = 0; asked < 30; asked++) {
    await expect(reveal.or(done)).toBeVisible();
    if (await done.isVisible()) return;
    await answer(page, 'Dobře');
  }
  throw new Error('the session does not end');
}

test.describe('the flashcards page without a token', () => {
  test('shows a field for the token and nothing of mine', async ({ page }) => {
    await fakeRepository(page);
    await page.goto('/cards/');
    await expect(page.getByLabel('Token')).toBeVisible();
    await expect(page.locator('main')).not.toContainText('Poznámky');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /cards|kartičky/i })).toHaveCount(0);
  });

  test('says so when GitHub refuses the token', async ({ page }) => {
    await fakeRepository(page);
    await page.goto('/cards/');
    await page.getByLabel('Token').fill('a-wrong-token');
    await page.getByRole('button', { name: 'Odemknout' }).click();
    await expect(page.getByRole('alert')).toContainText('token nepřijal');
    await expect(page.getByLabel('Token')).toBeVisible();
  });
});

test.describe('the flashcards page', () => {
  test('opens on what is due today and stays unlocked after a reload', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await expect(page.locator('.count')).toHaveText('3 kartičky');
    await expect(page.locator('.count + .quiet')).toContainText('z toho 2 nové');
    await page.reload();
    await expect(page.locator('.count')).toHaveText('3 kartičky');
  });

  test('reviews each deck on its own and remembers the one I chose', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /Slovíčka/ }).click();
    await expect(page.locator('.count')).toHaveText('1 kartička');
    await page.reload();
    await expect(page.getByRole('button', { name: /Slovíčka/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.count')).toHaveText('1 kartička');
  });

  test('narrows a session to one topic', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^sky/ }).click();
    await expect(page.locator('.count')).toHaveText('1 kartička');
    await page.getByRole('button', { name: 'Začít' }).click();
    await expect(page.locator('.question')).toHaveText('Která hvězda je nejblíž?');
  });

  test('narrows a session to one note', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^Knots/ }).click();
    await expect(page.locator('.count')).toHaveText('1 kartička');
    await page.getByRole('button', { name: 'Začít' }).click();
    await expect(page.locator('.question')).toHaveText('K čemu je lodní smyčka?');
  });

  test('offers only the notes of the chosen topic', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await expect(page.getByRole('group', { name: 'Poznámka' })).toBeVisible();
    await page.getByRole('button', { name: /^sky/ }).click();
    await expect(page.getByRole('group', { name: 'Poznámka' })).toHaveCount(0);
  });

  test('hides the answer, the ratings and the clock until I uncover the answer', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: 'Začít' }).click();
    await expect(page.locator('.question')).toBeVisible();
    await expect(page.locator('.answer')).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Dobře' })).toHaveCount(0);
    await expect(page.locator('.bar')).not.toContainText('15:00');
    await page.getByRole('button', { name: 'Odkrýt odpověď' }).click();
    await expect(page.locator('.answer')).toBeVisible();
    await expect(page.locator('.bar')).toContainText('z 15:00');
    await expect(page.getByRole('button', { name: 'Dobře' })).toContainText(/\d+ (min|h|d)/);
  });

  test('renders a formula and an image from the repository on a card', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^kitchen/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    await page.getByRole('button', { name: 'Odkrýt odpověď' }).click();
    await expect(page.locator('.answer .katex').first()).toBeVisible();
    await page.getByRole('button', { name: 'Stačí' }).click();
    await page.getByRole('button', { name: /^outdoors/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    await page.getByRole('button', { name: 'Odkrýt odpověď' }).click();
    await expect(page.locator('.answer img')).toHaveJSProperty('naturalWidth', 1);
  });

  test('writes a finished session to the repository as one new file', async ({ page }) => {
    const repository = await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: 'Začít' }).click();
    await answerUntilDone(page);
    await expect(page.getByRole('status')).toHaveText('Zapsáno');
    expect(repository.written).toHaveLength(1);
    const session = repository.written[0]!;
    expect(session.path).toMatch(/^reviews\/\d{4}-\d{2}-\d{2}T[\d-]+Z-[a-z0-9]{6}\.json$/);
    // A new card is asked twice before it leaves the session; the star, known already, once.
    expect(session.reviews.map((review) => review.card).sort()).toEqual(['knot', 'knot', 'star', 'tea', 'tea']);
    for (const review of session.reviews) expect(review.seconds).toBeGreaterThanOrEqual(review.thinkSeconds);
    await page.getByRole('button', { name: 'Hotovo' }).click();
    await expect(page.locator('.count')).toHaveText('Hotovo');
  });

  test('asks a card I did not know again in the same session and names its note at the end', async ({ page }) => {
    const repository = await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^sky/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    await answer(page, 'Nevěděl');
    await expect(page.locator('.question')).toHaveText('Která hvězda je nejblíž?');
    await answerUntilDone(page);
    await expect(page.locator('.missed')).toHaveText('Stars');
    await expect(page.getByRole('status')).toHaveText('Zapsáno');
    expect(repository.written[0]!.reviews[0]).toMatchObject({ card: 'star', rating: 'again' });
  });

  test('takes the last rating back', async ({ page }) => {
    const repository = await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^sky/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    await answer(page, 'Nevěděl');
    await page.getByRole('button', { name: 'vrátit poslední' }).click();
    await answer(page, 'Snadno');
    await expect(page.getByRole('status')).toHaveText('Zapsáno');
    expect(repository.written[0]!.reviews.map((review) => review.rating)).toEqual(['easy']);
  });

  test('records a card I marked as badly written', async ({ page }) => {
    const repository = await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^sky/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    await page.getByRole('button', { name: 'Odkrýt odpověď' }).click();
    await page.getByRole('button', { name: 'kartička je špatně' }).click();
    await expect(page.getByRole('button', { name: 'označena k opravě' })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: 'Snadno' }).click();
    await expect(page.getByRole('status')).toHaveText('Zapsáno');
    expect(repository.written[0]!.flagged).toEqual(['star']);
  });

  test('keeps a session that could not be written and sends it the next time the page opens', async ({ page }) => {
    const repository = await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^sky/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    repository.failWrites = true;
    await answer(page, 'Snadno');
    await expect(page.getByRole('status')).toHaveText('Uloženo tady');
    expect(repository.written).toHaveLength(0);
    repository.failWrites = false;
    await page.reload();
    await expect(page.locator('.count')).toBeVisible();
    expect(repository.written).toHaveLength(1);
    // The card is not due again: the review counted although the listing does not show its file yet.
    await expect(page.getByRole('button', { name: /^sky/ })).toHaveCount(0);
  });

  test('keeps an unsent session when the token has expired and sends it under the next one', async ({ page }) => {
    const repository = await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: /^sky/ }).click();
    await page.getByRole('button', { name: 'Začít' }).click();
    repository.failWrites = true;
    await answer(page, 'Snadno');
    await expect(page.getByRole('status')).toHaveText('Uloženo tady');
    repository.rejectToken = true;
    await page.reload();
    await expect(page.getByLabel('Token')).toBeVisible();
    repository.rejectToken = false;
    repository.failWrites = false;
    await page.getByLabel('Token').fill(TOKEN);
    await page.getByRole('button', { name: 'Odemknout' }).click();
    await expect(page.locator('.count')).toBeVisible();
    expect(repository.written).toHaveLength(1);
  });

  test('forgets the token and everything else when asked', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: 'nastavení' }).click();
    await page.getByRole('button', { name: 'Zapomenout token' }).click();
    await expect(page.getByLabel('Token')).toBeVisible();
    await page.reload();
    await expect(page.getByLabel('Token')).toBeVisible();
  });

  test('draws statistics that read out the mark under the pointer, inside the page', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: 'statistiky' }).click();
    await expect(page.getByRole('heading', { name: 'Co mě čeká' })).toBeVisible();
    await expect(page.locator('.tiles')).toContainText('Úspěšnost');
    // The star came back after a day or more twice, and I knew it neither time. Its repeats
    // within a session do not count.
    await expect(page.locator('.tiles div').nth(2)).toContainText('0 %');
    const forecast = page.getByRole('group', { name: 'Kartičky na řadě podle dnů' });
    await forecast.getByRole('img').first().hover();
    await expect(page.locator('section').first().locator('.readout')).toHaveText('dnes: 1 kartička');
    await expect(page.getByRole('heading', { name: 'Nejtěžší kartičky' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test('shows why it works the way it does', async ({ page }) => {
    await fakeRepository(page);
    await unlock(page);
    await page.getByRole('button', { name: 'proč' }).click();
    await expect(page.getByRole('heading', { name: 'Odpověď je skrytá' })).toBeVisible();
  });
});
