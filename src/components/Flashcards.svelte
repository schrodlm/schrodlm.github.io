<script lang="ts">
  // The whole flashcards page as one island: unlocking with a token, the overview of my decks, a
  // review session, its end, and the pages behind "statistiky", "proč" and "nastavení".
  import { onMount, tick } from 'svelte';
  import FlashcardStats from './FlashcardStats.svelte';
  import { plural, RATING_LABELS } from '../lib/flashcards/czech';
  import { parseCards, parseSession, serializeSession, sessionName, RATINGS } from '../lib/flashcards/deck';
  import type { Flashcard, Rating, Review, Session } from '../lib/flashcards/deck';
  import { Offline, Repository, RepositoryHidden, TokenRejected, type RepositoryFile } from '../lib/flashcards/github';
  import { renderMarkdown } from '../lib/flashcards/render';
  import { DeckSchedule, SECONDS_PER_CARD, SESSION_MINUTES, type CardState } from '../lib/flashcards/schedule';
  import { stats as statsOf } from '../lib/flashcards/stats';
  import * as storage from '../lib/flashcards/storage';

  type View = 'loading' | 'locked' | 'overview' | 'question' | 'answer' | 'done' | 'stats' | 'why' | 'settings';

  const CARDS_FILE = 'cards.json';
  const WHY_FILE = 'why.md';
  const REVIEWS_FOLDER = 'reviews/';
  // A second tap of "Odkrýt" lands where the rating buttons appear; they wake up after this long.
  const RATING_GUARD_MS = 350;
  // A card I did not know, or knew with effort, comes back after this many others.
  const SOON_GAP = 3;
  // A page that comes back to the front after this long reads the repository again.
  const STALE_AFTER_MS = 5 * 60_000;
  // A card left open while I walked away says nothing about how long I thought.
  const LONGEST_COUNTED_SECONDS = 120;

  let view = $state<View>('loading');
  let problem = $state('');
  let tokenInput = $state('');
  let offline = $state(false);

  let repository: Repository | undefined;
  let files = $state<RepositoryFile[]>([]);
  let decks = $state<DeckSchedule[]>([]);
  let reviews = $state<Review[]>([]);
  // The schedules keep their cards' states to themselves; this counts their changes so that what
  // is drawn from them is worked out again.
  let changes = $state(0);
  let whyHtml = $state('');
  let waitingToSend = $state(0);
  // True once a rating could not be saved in this browser: the session then lives only in this tab.
  let unsaved = $state(false);
  // Lets go of the running session, which this tab holds so that no other tab sends it half done.
  let releaseSession: (() => Promise<void>) | undefined;

  let deckId = $state<string | undefined>();
  let topic = $state<string | undefined>();
  let note = $state<string | undefined>();
  let now = $state(new Date());
  let loadedAt = Date.now();

  let session = $state<Session | undefined>();
  let pending = $state<string[]>([]);
  let history = $state<{ pending: string[]; state: CardState }[]>([]);
  let shownAt = new Date();
  let revealedAt = new Date();
  let ratingAwake = $state(false);
  let timeIsUp = $state(false);
  let sent = $state<'sending' | 'sent' | 'kept'>('sending');
  let cardElement = $state<HTMLElement | null>(null);
  let pageElement = $state<HTMLElement | null>(null);

  const deck = $derived(decks.find((candidate) => candidate.deck.id === deckId) ?? decks[0]);
  const topics = $derived.by(() => {
    void changes;
    return deck?.topics(now) ?? [];
  });
  // A topic I finished has nothing left to review; the choice then falls back to all topics.
  const activeTopic = $derived(topics.some((entry) => entry.tag === topic) ? topic : undefined);
  const notes = $derived.by(() => {
    void changes;
    return deck?.notes(now, activeTopic) ?? [];
  });
  // The same for a note, and for one the chosen topic does not hold.
  const activeNote = $derived(notes.some((entry) => entry.note === note) ? note : undefined);
  const planned = $derived.by(() => {
    void changes;
    return deck?.plan(now, Math.random, { tag: activeTopic, note: activeNote }) ?? { ids: [], newCards: 0, backlog: false };
  });
  const dueByDeck = $derived.by(() => {
    void changes;
    return new Map(decks.map((candidate) => [candidate.deck.id, candidate.plan(now, Math.random).ids.length]));
  });
  const current = $derived.by(() => {
    void changes;
    return pending[0] === undefined ? undefined : deck?.state(pending[0]);
  });
  const intervals = $derived(current === undefined || deck === undefined ? undefined : deck.comesBack(current.card.id, now));
  const elapsedSeconds = $derived(session === undefined ? 0 : Math.floor((now.getTime() - new Date(session.startedAt).getTime()) / 1000));
  const missedNotes = $derived(
    session === undefined || deck === undefined
      ? []
      : [...new Map(
          session.reviews
            .filter((entry) => entry.rating === 'again')
            .map((entry) => deck.state(entry.card)?.card)
            .filter((card): card is Flashcard => card !== undefined)
            .map((card) => [card.note, card]),
        ).values()],
  );
  const deckStats = $derived.by(() => {
    void changes;
    return deck === undefined ? undefined : statsOf(deck.states, reviews, now);
  });

  function describe(error: unknown): string {
    if (error instanceof TokenRejected) return 'GitHub tenhle token nepřijal. Zkontroluj, že je celý a že nevypršel.';
    if (error instanceof RepositoryHidden) return 'Token je platný, ale nevidí repozitář s kartičkami.';
    if (error instanceof Offline) return 'GitHub není dostupný. Zkus to, až budeš online.';
    return `Něco se nepovedlo: ${error instanceof Error ? error.message : String(error)}`;
  }

  function isSessionFile(path: string): boolean {
    return path.startsWith(REVIEWS_FOLDER) && path.endsWith('.json');
  }

  async function readFiles(wanted: RepositoryFile[]): Promise<Map<string, string>> {
    const contents = new Map<string, string>();
    const missing: RepositoryFile[] = [];
    for (const file of wanted) {
      const copy = storage.fileCopy(file.sha);
      if (copy === undefined) missing.push(file);
      else contents.set(file.path, copy);
    }
    if (offline && missing.length > 0) throw new Offline('a listed file has no copy in this browser');
    if (!offline && repository !== undefined) {
      const BATCH = 8;
      for (let start = 0; start < missing.length; start += BATCH) {
        const batch = missing.slice(start, start + BATCH);
        const texts = await Promise.all(batch.map((file) => repository!.text(file.sha)));
        batch.forEach((file, index) => {
          contents.set(file.path, texts[index]!);
          storage.keepFileCopy(file.sha, texts[index]!);
        });
      }
      storage.keepOnlyFileCopies(new Set(wanted.map((file) => file.sha)));
    }
    return contents;
  }

  function sessionLock(name: string): string {
    return `flashcards.session.${name}`;
  }

  /** Holds a session for this tab until the returned function is called and has finished. */
  function holdSession(name: string): () => Promise<void> {
    if (!('locks' in navigator)) return async () => {};
    let letGo = () => {};
    const held = new Promise<void>((resolve) => (letGo = resolve));
    const released = navigator.locks.request(sessionLock(name), () => held);
    // The browser frees the lock a moment after its holder returns; sending waits for that.
    return async () => {
      letGo();
      await released;
    };
  }

  /** True while another tab is still reviewing the session. */
  async function isHeldElsewhere(name: string): Promise<boolean> {
    if (!('locks' in navigator)) return false;
    return navigator.locks.request(sessionLock(name), { ifAvailable: true }, async (lock) => lock === null);
  }

  async function writeSession(finished: Session): Promise<void> {
    if (repository === undefined) throw new Offline('no repository');
    await repository.add(`${REVIEWS_FOLDER}${finished.name}`, serializeSession(finished), `Review ${finished.reviews.length} cards`);
    storage.markSent(finished);
  }

  /**
   * Writes every session kept in this browser to the repository, except one another tab is in the
   * middle of. Returns the sessions that could not be written; they stay in the browser.
   */
  async function sendUnsent(): Promise<Session[]> {
    const stillUnsent: Session[] = [];
    for (const unsent of storage.unsentSessions()) {
      if (await isHeldElsewhere(unsent.name)) continue;
      if (unsent.reviews.length === 0 && unsent.flagged.length === 0) {
        storage.dropUnsent(unsent.name);
        continue;
      }
      try {
        await writeSession(unsent);
      } catch {
        stillUnsent.push(unsent);
      }
    }
    waitingToSend = stillUnsent.length;
    return stillUnsent;
  }

  async function open(token: string): Promise<void> {
    view = 'loading';
    problem = '';
    repository = new Repository(token);
    try {
      offline = false;
      try {
        files = await repository.files();
      } catch (error) {
        const last = storage.lastListing();
        if (!(error instanceof Offline) || last === undefined) throw error;
        offline = true;
        files = last;
      }
      await sendUnsent();
      const wanted = files.filter((file) => file.path === CARDS_FILE || file.path === WHY_FILE || isSessionFile(file.path));
      const contents = await readFiles(wanted);
      // Kept only now, so that a listing in the browser always has its files beside it.
      if (!offline) storage.keepListing(files);
      const cardsJson = contents.get(CARDS_FILE);
      const cardsFile = cardsJson === undefined ? { decks: [], cards: [] } : parseCards(cardsJson);
      const all: Review[] = [];
      const known = new Set<string>();
      for (const [path, json] of contents) {
        if (!isSessionFile(path)) continue;
        const name = path.slice(REVIEWS_FOLDER.length);
        known.add(name);
        all.push(...parseSession(json, name).reviews);
      }
      // What this browser holds and the listing does not show: sessions still waiting to be sent,
      // another tab's running session, and sessions sent after the listing was made.
      for (const sentSession of storage.sentSessions()) {
        if (known.has(sentSession.name)) storage.dropSent(sentSession.name);
        else all.push(...sentSession.reviews);
      }
      for (const unsent of storage.unsentSessions()) if (!known.has(unsent.name)) all.push(...unsent.reviews);
      reviews = all;
      decks = await Promise.all(cardsFile.decks.map((entry) => DeckSchedule.replay(entry, cardsFile.cards, all)));
      deckId = storage.lastDeck();
      whyHtml = renderMarkdown(contents.get(WHY_FILE) ?? 'Text zatím chybí.');
      now = new Date();
      loadedAt = now.getTime();
      view = 'overview';
    } catch (error) {
      if (error instanceof TokenRejected) storage.forgetToken();
      problem = describe(error);
      view = 'locked';
    }
  }

  async function unlock(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    const token = tokenInput.trim();
    if (token === '') return;
    view = 'loading';
    try {
      await new Repository(token).check();
    } catch (error) {
      problem = describe(error);
      view = 'locked';
      return;
    }
    storage.rememberToken(token);
    tokenInput = '';
    await open(token);
  }

  function lock(): void {
    storage.forgetEverything();
    repository = undefined;
    decks = [];
    reviews = [];
    problem = '';
    view = 'locked';
  }

  function chooseDeck(id: string): void {
    deckId = id;
    topic = undefined;
    note = undefined;
    storage.rememberDeck(id);
  }

  function showQuestion(): void {
    shownAt = new Date();
    view = 'question';
  }

  function start(extraNew = 0): void {
    if (deck === undefined) return;
    const startedAt = new Date();
    const plan = deck.plan(startedAt, Math.random, { tag: activeTopic, note: activeNote }, extraNew);
    if (plan.ids.length === 0) return;
    void releaseSession?.();
    session = {
      version: 1,
      name: sessionName(startedAt, storage.device()),
      device: storage.device(),
      startedAt: startedAt.toISOString(),
      endedAt: startedAt.toISOString(),
      reviews: [],
      flagged: [],
    };
    releaseSession = holdSession(session.name);
    pending = plan.ids;
    history = [];
    timeIsUp = false;
    now = startedAt;
    showQuestion();
    // The site's header is of no use during a session; the card takes the whole screen.
    void tick().then(() => pageElement?.scrollIntoView({ block: 'start' }));
  }

  function reveal(): void {
    if (view !== 'question') return;
    revealedAt = new Date();
    now = revealedAt;
    ratingAwake = false;
    view = 'answer';
    setTimeout(() => (ratingAwake = true), RATING_GUARD_MS);
  }

  function counted(from: Date, to: Date): number {
    return Math.min(LONGEST_COUNTED_SECONDS, Math.max(0, Math.round((to.getTime() - from.getTime()) / 1000)));
  }

  function saveSession(): void {
    if (session === undefined) return;
    try {
      storage.keepUnsent(session);
    } catch {
      // The copy the browser still has is short of this change; sent later, it would pass for the session.
      storage.dropUnsent(session.name);
      unsaved = true;
    }
  }

  function rate(rating: Rating): void {
    if (view !== 'answer' || !ratingAwake || session === undefined || current === undefined || deck === undefined) return;
    const at = new Date();
    const id = current.card.id;
    history = [...history, { pending: [...pending], state: current }];
    const entry = deck.review(id, rating, at, { think: counted(shownAt, revealedAt), total: counted(shownAt, at) });
    reviews = [...reviews, entry];
    session = { ...session, endedAt: at.toISOString(), reviews: [...session.reviews, entry] };
    saveSession();

    const rest = pending.slice(1);
    if (deck.returnsThisSession(id)) {
      const position = rating === 'again' || rating === 'hard' ? Math.min(SOON_GAP, rest.length) : rest.length;
      rest.splice(position, 0, id);
    }
    pending = rest;
    changes++;
    now = at;
    timeIsUp = elapsedSeconds >= SESSION_MINUTES * 60 && pending.length > 0;
    if (pending.length === 0 || timeIsUp) void finish();
    else showQuestion();
  }

  function undo(): void {
    const last = history.at(-1);
    if (last === undefined || session === undefined || deck === undefined) return;
    history = history.slice(0, -1);
    deck.restore(last.state);
    reviews = reviews.slice(0, -1);
    session = { ...session, reviews: session.reviews.slice(0, -1) };
    saveSession();
    pending = last.pending;
    changes++;
    showQuestion();
  }

  function toggleFlag(): void {
    if (session === undefined || current === undefined) return;
    const id = current.card.id;
    const flagged = session.flagged.includes(id) ? session.flagged.filter((other) => other !== id) : [...session.flagged, id];
    session = { ...session, flagged };
    saveSession();
  }

  async function finish(): Promise<void> {
    if (session === undefined) return;
    const finished = session;
    const release = releaseSession;
    releaseSession = undefined;
    if (finished.reviews.length === 0 && finished.flagged.length === 0) {
      storage.dropUnsent(finished.name);
      session = undefined;
      view = 'overview';
      void release?.();
      return;
    }
    // The view changes before anything is awaited, so that no key rates a card in the meantime.
    view = 'done';
    sent = 'sending';
    await release?.();
    if (unsaved) await sendUnsaved(finished);
    await sendUnsent();
    const waits = storage.unsentSessions().some((unsent) => unsent.name === finished.name);
    sent = waits || unsaved ? 'kept' : 'sent';
  }

  /** A session the browser could not keep is written straight from this tab. */
  async function sendUnsaved(running: Session): Promise<void> {
    try {
      await writeSession(running);
      unsaved = false;
    } catch {
      // It stays in this tab; the end of the session says so.
    }
  }

  function backToOverview(): void {
    session = undefined;
    now = new Date();
    view = 'overview';
  }

  function clock(seconds: number): string {
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  }

  function until(due: Date): string {
    const minutes = Math.max(1, Math.round((due.getTime() - now.getTime()) / 60_000));
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} h`;
    const days = Math.round(hours / 24);
    if (days < 60) return `${days} d`;
    if (days < 365) return `${Math.round(days / 30)} měs.`;
    return `${(days / 365).toFixed(1).replace('.', ',')} r.`;
  }

  function onKey(event: KeyboardEvent): void {
    if (event.target instanceof HTMLInputElement || event.metaKey || event.ctrlKey || event.altKey) return;
    if (view === 'question' && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      reveal();
    } else if (view === 'answer' && ['1', '2', '3', '4'].includes(event.key)) {
      rate(RATINGS[Number(event.key) - 1]!);
    } else if ((view === 'question' || view === 'answer') && event.key === 'z') {
      undo();
    }
  }

  // Images of the card on screen are fetched with the token and shown from memory.
  $effect(() => {
    void view;
    void pending;
    if (cardElement === null || repository === undefined) return;
    for (const image of cardElement.querySelectorAll<HTMLImageElement>('img[data-repository-path]')) {
      const path = decodeURIComponent(image.dataset['repositoryPath'] ?? '');
      const file = files.find((candidate) => candidate.path === path);
      if (file === undefined || image.src !== '') continue;
      void repository.image(file.sha).then((blob) => (image.src = URL.createObjectURL(blob)));
    }
  });

  onMount(() => {
    const token = storage.token();
    if (token === undefined) view = 'locked';
    else void open(token);
    // A page left open overnight must not keep showing yesterday as done.
    const refresh = () => {
      if (document.visibilityState === 'visible' && (view === 'overview' || view === 'stats')) now = new Date();
    };
    // Nor may it miss what I reviewed on another device since it was loaded.
    const comeBack = () => {
      const again = storage.token();
      const stale = Date.now() - loadedAt > STALE_AFTER_MS;
      if (document.visibilityState === 'visible' && view === 'overview' && stale && again !== undefined) void open(again);
      else refresh();
    };
    document.addEventListener('visibilitychange', comeBack);
    const everyMinute = setInterval(refresh, 60_000);
    return () => {
      document.removeEventListener('visibilitychange', comeBack);
      clearInterval(everyMinute);
    };
  });
</script>

<svelte:window onkeydown={onKey} />

{#snippet deckChips()}
  {#if decks.length > 1}
    <div class="chips" role="group" aria-label="Sada">
      {#each decks as candidate (candidate.deck.id)}
        <button aria-pressed={candidate === deck} onclick={() => chooseDeck(candidate.deck.id)}>
          {candidate.deck.name}
          {dueByDeck.get(candidate.deck.id) ?? 0}
        </button>
      {/each}
    </div>
  {/if}
{/snippet}

<div class="cards" class:session={view === 'question' || view === 'answer'} bind:this={pageElement}>
  {#if view === 'loading'}
    <p class="quiet" role="status">Načítám…</p>
  {:else if view === 'locked'}
    <form class="panel" onsubmit={unlock}>
      <label for="token">Token k repozitáři s kartičkami</label>
      <input id="token" type="password" autocomplete="off" spellcheck="false" bind:value={tokenInput} />
      <p class="quiet">Uloží se jen v tomto prohlížeči.</p>
      {#if problem !== ''}<p class="problem" role="alert">{problem}</p>{/if}
      <button class="primary" type="submit">Odemknout</button>
    </form>
  {:else if view === 'overview'}
    <nav class="bar" aria-label="Kartičky">
      <span>{offline ? 'bez připojení' : ''}</span>
      <span>
        <button class="link" onclick={() => (view = 'stats')}>statistiky</button> ·
        <button class="link" onclick={() => (view = 'why')}>proč</button> ·
        <button class="link" onclick={() => (view = 'settings')}>nastavení</button>
      </span>
    </nav>
    {#if waitingToSend > 0}
      <p class="notice">
        {plural(waitingToSend, 'sezení čeká', 'sezení čekají', 'sezení čeká')} na odeslání.
        <button class="link" onclick={() => void sendUnsent()}>Odeslat</button>
      </p>
    {/if}
    {#if deck === undefined}
      <p class="count">Žádné kartičky</p>
      <p class="quiet">V repozitáři zatím žádné nejsou.</p>
    {:else}
      {@render deckChips()}
      <p class="count">{planned.ids.length === 0 ? 'Hotovo' : plural(planned.ids.length, 'kartička', 'kartičky', 'kartiček')}</p>
      <p class="quiet">
        {#if planned.ids.length > 0}
          na řadě dnes{planned.newCards > 0 ? `, z toho ${plural(planned.newCards, 'nová', 'nové', 'nových')}` : ''} · asi {Math.max(1, Math.round((planned.ids.length * SECONDS_PER_CARD) / 60))} min
          {#if planned.backlog}
            <br />Nahromadilo se jich víc, než se vejde do jednoho sezení. Nové počkají a začnu těmi, které ještě nejspíš vím.
          {/if}
        {:else if deck.nextDue !== undefined}
          Další kartička přijde za {until(deck.nextDue)}.
        {:else}
          Dnešní nové kartičky máš za sebou.
        {/if}
      </p>
      {#if topics.length > 1}
        <div class="chips" role="group" aria-label="Téma">
          <button aria-pressed={activeTopic === undefined} onclick={() => (topic = undefined)}>všechna témata</button>
          {#each topics as entry (entry.tag)}
            <button aria-pressed={activeTopic === entry.tag} onclick={() => (topic = entry.tag)}>{entry.tag} {entry.count}</button>
          {/each}
        </div>
      {/if}
      {#if notes.length > 1}
        <div class="chips" role="group" aria-label="Poznámka">
          <button aria-pressed={activeNote === undefined} onclick={() => (note = undefined)}>všechny poznámky</button>
          {#each notes as entry (entry.note)}
            <button aria-pressed={activeNote === entry.note} onclick={() => (note = entry.note)}>{entry.note} {entry.count}</button>
          {/each}
        </div>
      {/if}
      <div class="actions">
        {#if planned.ids.length > 0}
          <button class="primary" onclick={() => start()}>Začít</button>
        {:else if deck.unseen > 0}
          <button onclick={() => start(deck.deck.newPerDay)}>Ještě {deck.deck.newPerDay} nových</button>
        {/if}
      </div>
    {/if}
  {:else if (view === 'question' || view === 'answer') && current !== undefined && session !== undefined}
    <div class="bar">
      <span>zbývá {pending.length}</span>
      <span>
        <!-- The clock stays hidden while I think, so it does not hurry me. -->
        {#if view === 'answer'}{clock(elapsedSeconds)} z {SESSION_MINUTES}:00 ·{/if}
        <button class="link" onclick={() => void finish()}>Stačí</button>
      </span>
    </div>
    {#if unsaved}
      <p class="notice problem" role="alert">Úložiště prohlížeče je plné. Tohle sezení je jen v této záložce, dokonči ho bez zavření.</p>
    {/if}
    <article class="card" bind:this={cardElement} aria-live="polite">
      <p class="quiet">{current.card.tags.join(' · ')}</p>
      <div class="question">{@html renderMarkdown(current.card.question)}</div>
      {#if view === 'answer'}
        <div class="answer">{@html renderMarkdown(current.card.answer)}</div>
      {/if}
    </article>
    <div class="actions">
      {#if view === 'question'}
        <div class="links">
          {#if history.length > 0}<button class="link" onclick={undo}>vrátit poslední</button>{/if}
        </div>
        <button class="primary" onclick={reveal}>Odkrýt odpověď</button>
        <p class="keys quiet">mezerník</p>
      {:else}
        <div class="links">
          {#if current.card.noteUrl !== undefined}
            <a href={current.card.noteUrl} target="_blank" rel="noopener">poznámka {current.card.note}</a>
          {:else}
            <span>{current.card.note}</span>
          {/if}
          <button class="link" aria-pressed={session.flagged.includes(current.card.id)} onclick={toggleFlag}>
            {session.flagged.includes(current.card.id) ? 'označena k opravě' : 'kartička je špatně'}
          </button>
        </div>
        <div class="ratings">
          {#each RATINGS as rating, index (rating)}
            <button class={rating} disabled={!ratingAwake} onclick={() => rate(rating)}>
              <span>{RATING_LABELS[rating]}</span>
              <small>{intervals === undefined ? '' : until(intervals[rating])}</small>
              <kbd class="keys">{index + 1}</kbd>
            </button>
          {/each}
        </div>
      {/if}
    </div>
  {:else if view === 'done' && session !== undefined && deck !== undefined}
    <p class="count" role="status">
      {sent === 'sending' ? 'Zapisuji…' : sent === 'sent' ? 'Zapsáno' : 'Uloženo tady'}
    </p>
    <p class="quiet">
      {plural(session.reviews.length, 'odpověď', 'odpovědi', 'odpovědí')} za {Math.max(1, Math.round(elapsedSeconds / 60))} min
    </p>
    {#if sent === 'kept' && unsaved}
      <p class="notice problem" role="alert">
        Do repozitáře se to teď nedostalo a úložiště prohlížeče je plné. Sezení je jen v této záložce: nezavírej ji a zkus to znovu.
        <button class="link" onclick={() => void finish()}>Zkusit znovu</button>
      </p>
    {:else if sent === 'kept'}
      <p class="notice">
        Do repozitáře se to teď nedostalo. Sezení zůstává v tomto prohlížeči a odešle se při příštím otevření.
        <button class="link" onclick={() => void finish()}>Zkusit znovu</button>
      </p>
    {/if}
    {#if timeIsUp}
      <p class="notice">{SESSION_MINUTES} minut je pryč. Zbývá {plural(pending.length, 'kartička', 'kartičky', 'kartiček')}, počkají.</p>
    {/if}
    {#if missedNotes.length > 0}
      <p class="quiet">Tohle jsi nevěděl, vrátí se brzy:</p>
      <ul class="missed">
        {#each missedNotes as card (card.note)}
          <li>
            {#if card.noteUrl !== undefined}<a href={card.noteUrl} target="_blank" rel="noopener">{card.note}</a>{:else}{card.note}{/if}
          </li>
        {/each}
      </ul>
    {/if}
    <div class="actions">
      {#if timeIsUp}
        <button onclick={() => start()}>Pokračovat</button>
      {:else if deck.unseen > 0}
        <button onclick={() => start(deck.deck.newPerDay)}>Ještě {deck.deck.newPerDay} nových</button>
      {/if}
      <button class="primary" onclick={backToOverview}>Hotovo</button>
    </div>
  {:else if view === 'stats'}
    <div class="bar">
      <span>statistiky{deck === undefined ? '' : ` · ${deck.deck.name}`}</span>
      <button class="link" onclick={() => (view = 'overview')}>zpět</button>
    </div>
    {@render deckChips()}
    {#if deckStats !== undefined && deck !== undefined}
      <div class="stats"><FlashcardStats stats={deckStats} target={deck.deck.retention} /></div>
    {:else}
      <p>Zatím tu nejsou žádné kartičky.</p>
    {/if}
  {:else if view === 'why'}
    <div class="bar">
      <span>proč to funguje takhle</span>
      <button class="link" onclick={() => (view = 'overview')}>zpět</button>
    </div>
    <div class="why">{@html whyHtml}</div>
  {:else if view === 'settings'}
    <div class="bar">
      <span>nastavení</span>
      <button class="link" onclick={() => (view = 'overview')}>zpět</button>
    </div>
    <ul class="decks">
      {#each decks as entry (entry.deck.id)}
        <li>
          <b>{entry.deck.name}</b>: {plural(entry.states.length, 'kartička', 'kartičky', 'kartiček')}, nejvýš {entry.deck.newPerDay} nových denně,
          cíl {Math.round(100 * entry.deck.retention)} %
        </li>
      {/each}
    </ul>
    <p class="quiet">Sezení trvá nejvýš {SESSION_MINUTES} minut. Sady a jejich limity se nastavují ve vaultu.</p>
    <p class="quiet">Zapomenutím tokenu se z tohoto prohlížeče smaže i všechno neodeslané.</p>
    <div class="actions">
      <button onclick={lock}>Zapomenout token</button>
    </div>
  {/if}
</div>

<style>
  .cards {
    display: flex;
    flex-direction: column;
    min-height: 62dvh;
    font-family: var(--serif);
  }

  .cards.session {
    min-height: 100dvh;
    padding-top: 14px;
  }

  .quiet {
    margin: 0;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 13px;
  }

  .quiet + .quiet {
    margin-top: 18px;
  }

  .bar {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 18px;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }

  .count {
    margin: 28px 0 4px;
    font-family: var(--mono);
    font-size: 30px;
    font-weight: 600;
  }

  .notice,
  .problem {
    margin: 0 0 14px;
    padding: 10px 12px;
    border: 1px solid var(--rule);
    background: var(--paper);
    font-size: 15px;
  }

  .problem {
    border-color: var(--hibiscus-deep);
    color: var(--hibiscus-deep);
  }

  .panel {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 420px;
    margin-top: 12vh;
  }

  label {
    font-family: var(--mono);
    font-size: 14px;
  }

  input {
    min-height: 48px;
    padding: 0 12px;
    border: 1px solid var(--rule);
    background: var(--paper);
    color: var(--ink);
    font: 15px var(--mono);
  }

  button {
    min-height: 48px;
    padding: 0 14px;
    border: 1px solid var(--rule);
    background: var(--paper);
    color: var(--ink);
    font: 15px var(--mono);
    cursor: pointer;
    /* A double tap must not zoom the page while I am rating. */
    touch-action: manipulation;
  }

  button:disabled {
    cursor: default;
    opacity: 0.55;
  }

  button.primary {
    border-color: var(--canopy);
    background: var(--canopy);
    color: var(--paper);
  }

  button.link {
    min-height: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--muted);
    font-size: 13px;
    text-decoration: underline;
  }

  button.link[aria-pressed='true'] {
    color: var(--hibiscus-deep);
  }

  :is(button, input, a):focus-visible {
    outline: 2px solid var(--river);
    outline-offset: 2px;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 18px;
  }

  .chips button {
    min-height: 36px;
    padding: 0 12px;
    border-radius: 18px;
    font-size: 13px;
  }

  .chips button[aria-pressed='true'] {
    border-color: var(--canopy);
    background: var(--sage);
  }

  .card {
    flex: 1 0 auto;
    padding-bottom: 20px;
  }

  .question {
    margin-top: 8px;
    font-size: 20px;
    line-height: 1.45;
  }

  .answer {
    margin-top: 16px;
    padding-top: 14px;
    border-top: 1px dashed var(--rule);
    font-size: 18px;
    line-height: 1.5;
  }

  .card :global(p) {
    margin: 0 0 10px;
  }

  .card :global(img) {
    max-width: 100%;
    height: auto;
  }

  .card :global(pre) {
    overflow-x: auto;
    padding: 10px 12px;
    background: var(--sage);
    font: 14px var(--mono);
  }

  .card :global(:not(pre) > code) {
    padding: 1px 4px;
    background: var(--sage);
    font: 0.88em var(--mono);
  }

  /* The buttons stay at the thumb while a long answer scrolls behind them. */
  .actions {
    position: sticky;
    bottom: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: auto;
    padding: 12px 0 max(12px, env(safe-area-inset-bottom));
    background: var(--sand);
  }

  .links {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    min-height: 20px;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 13px;
  }

  .links a {
    color: var(--muted);
  }

  .ratings {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }

  .ratings button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    min-height: 60px;
    padding: 6px 2px;
    font-size: 14px;
  }

  .ratings small {
    color: var(--muted);
    font-size: 12px;
  }

  .ratings .again {
    border-color: var(--hibiscus-deep);
  }

  .ratings .good {
    border-color: var(--canopy);
    background: var(--sage);
  }

  /* Key hints are for a keyboard; a phone has none. */
  .keys {
    display: none;
    color: var(--muted);
    font: 11px var(--mono);
    text-align: center;
  }

  @media (hover: hover) and (pointer: fine) {
    .keys {
      display: block;
    }
  }

  .stats {
    margin-top: 18px;
  }

  .decks {
    margin: 0 0 14px;
    padding-left: 18px;
  }

  .missed {
    margin: 8px 0 0;
    padding-left: 12px;
    border-left: 2px solid var(--rule);
    list-style: none;
  }

  .why :global(h2) {
    margin: 26px 0 6px;
    font: 600 17px var(--mono);
  }

  .why :global(p) {
    margin: 0 0 10px;
  }

  .why :global(ul) {
    margin: 0 0 10px;
    padding-left: 12px;
    border-left: 2px solid var(--rule);
    list-style: none;
    font-size: 15px;
  }
</style>
