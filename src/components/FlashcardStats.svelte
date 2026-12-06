<script lang="ts">
  // The statistics of one deck, drawn from the review log. Every chart has a line under its title
  // that reads out the mark under the pointer, the finger or the keyboard focus.
  import { formFor, plural, RATING_LABELS } from '../lib/flashcards/czech';
  import type { Rating } from '../lib/flashcards/deck';
  import { SETTLED_DAYS, type Stats } from '../lib/flashcards/stats';

  interface Props {
    stats: Stats;
    // The deck's target, as a share between 0 and 1.
    target: number;
  }

  const { stats, target }: Props = $props();

  const WEEKDAYS = ['po', 'út', 'st', 'čt', 'pá', 'so', 'ne'];
  const dayFormat = new Intl.DateTimeFormat('cs', { weekday: 'short', day: 'numeric', month: 'numeric' });
  const shortFormat = new Intl.DateTimeFormat('cs', { day: 'numeric', month: 'numeric' });

  let forecastPick = $state<number | undefined>();
  let dayPick = $state<number | undefined>();
  let weekPick = $state<number | undefined>();

  function cards(count: number): string {
    return plural(count, 'kartička', 'kartičky', 'kartiček');
  }

  function percent(correct: number, total: number): string {
    return `${Math.round((100 * correct) / total)} %`;
  }

  function minutes(seconds: number): string {
    return seconds < 60 ? `${Math.round(seconds)} s` : `${Math.round(seconds / 60)} min`;
  }

  const total = $derived(stats.maturity.fresh + stats.maturity.learning + stats.maturity.settled);
  const reviewed = $derived(stats.days.reduce((sum, day) => sum + day.reviews, 0));

  // --- what is coming ---
  const FORECAST = { width: 340, height: 120, base: 96, top: 14 };
  const forecastMax = $derived(Math.max(1, ...stats.forecast.map((day) => day.due)));
  const forecastSlot = $derived(FORECAST.width / stats.forecast.length);
  const forecastBar = $derived(Math.min(24, forecastSlot - 6));
  const forecastTotal = $derived(stats.forecast.reduce((sum, day) => sum + day.due, 0));

  function columnPath(x: number, width: number, top: number, base: number): string {
    const radius = Math.min(4, width / 2, base - top);
    return `M${x},${base} V${top + radius} Q${x},${top} ${x + radius},${top} H${x + width - radius} Q${x + width},${top} ${x + width},${top + radius} V${base} Z`;
  }

  // --- what I did ---
  const CELL = 22;
  const GAP = 3;
  const weeks = $derived(Math.ceil(stats.days.length / 7));
  const busiest = $derived(Math.max(1, ...stats.days.map((day) => day.reviews)));

  function level(count: number): number {
    return count === 0 ? 0 : Math.min(3, Math.ceil((3 * count) / busiest));
  }

  // --- how well I remember ---
  const RECALL = { width: 340, height: 130, left: 34, right: 8, top: 10, base: 104, low: 50 };
  const measuredWeeks = $derived(stats.recallByWeek.map((week, index) => ({ ...week, index })).filter((week) => week.total > 0));

  function recallX(index: number): number {
    const span = RECALL.width - RECALL.left - RECALL.right;
    return RECALL.left + (span * index) / Math.max(1, stats.recallByWeek.length - 1);
  }

  function recallY(share: number): number {
    const clamped = Math.max(RECALL.low, Math.min(100, 100 * share));
    return RECALL.base - ((RECALL.base - RECALL.top) * (clamped - RECALL.low)) / (100 - RECALL.low);
  }

  const ratingMax = $derived(Math.max(1, ...Object.values(stats.ratings)));
  const ratingTotal = $derived(Object.values(stats.ratings).reduce((sum, count) => sum + count, 0));
</script>

{#if reviewed === 0 && stats.streakDays === 0}
  <p>Zatím žádná opakování. Statistiky se objeví po prvním sezení.</p>
{:else}
  <dl class="tiles">
    <div>
      <dt>Dnes</dt>
      <dd>{stats.today.reviews}</dd>
      <dd class="detail">
        {stats.today.reviews === 0 ? 'zatím nic' : `${formFor(stats.today.reviews, 'odpověď', 'odpovědi', 'odpovědí')} za ${minutes(stats.today.seconds)}`}
      </dd>
    </div>
    <div>
      <dt>Série</dt>
      <dd>{stats.streakDays}</dd>
      <dd class="detail">{formFor(stats.streakDays, 'den v řadě', 'dny v řadě', 'dní v řadě')}</dd>
    </div>
    <div>
      <dt>Úspěšnost</dt>
      <dd>{stats.recall.total === 0 ? '–' : percent(stats.recall.correct, stats.recall.total)}</dd>
      <dd class="detail">za 30 dní, cíl {Math.round(100 * target)} %</dd>
    </div>
    <div>
      <dt>Usazené</dt>
      <dd>{stats.maturity.settled}</dd>
      <dd class="detail">z {cards(total)}</dd>
    </div>
  </dl>

  <section>
    <h2>Co mě čeká</h2>
    <p class="readout" aria-live="polite">
      {#if forecastPick === undefined}
        {cards(forecastTotal)} v příštích {stats.forecast.length} dnech, nové kartičky nepočítaje
      {:else}
        {forecastPick === 0 ? 'dnes' : dayFormat.format(stats.forecast[forecastPick]!.date)}: {cards(stats.forecast[forecastPick]!.due)}
      {/if}
    </p>
    <svg viewBox="0 0 {FORECAST.width} {FORECAST.height}" role="group" aria-label="Kartičky na řadě podle dnů">
      <line class="axis" x1="0" x2={FORECAST.width} y1={FORECAST.base + 0.5} y2={FORECAST.base + 0.5} />
      {#each stats.forecast as day, index (index)}
        {@const x = index * forecastSlot + (forecastSlot - forecastBar) / 2}
        {@const top = FORECAST.base - ((FORECAST.base - FORECAST.top) * day.due) / forecastMax}
        {#if day.due > 0}<path class="bar" class:picked={forecastPick === index} d={columnPath(x, forecastBar, top, FORECAST.base)} />{/if}
        {#if day.due === forecastMax && day.due > 0}
          <text class="value" x={x + forecastBar / 2} y={top - 4} text-anchor="middle">{day.due}</text>
        {/if}
        <text class="tick" x={x + forecastBar / 2} y={FORECAST.base + 15} text-anchor="middle">
          {index === 0 ? 'dnes' : WEEKDAYS[(day.date.getDay() + 6) % 7]}
        </text>
        <rect
          class="hit"
          x={index * forecastSlot}
          y="0"
          width={forecastSlot}
          height={FORECAST.height}
          tabindex="0"
          role="img"
          aria-label="{dayFormat.format(day.date)}: {cards(day.due)}"
          onpointerenter={() => (forecastPick = index)}
          onpointerleave={() => (forecastPick = undefined)}
          onfocus={() => (forecastPick = index)}
          onblur={() => (forecastPick = undefined)}
        />
      {/each}
    </svg>
  </section>

  <section>
    <h2>Posledních {weeks} týdnů</h2>
    <p class="readout" aria-live="polite">
      {#if dayPick === undefined}
        {reviewed} odpovědí, nejvíc {busiest} za den
      {:else}
        {dayFormat.format(stats.days[dayPick]!.date)}: {stats.days[dayPick]!.reviews} odpovědí{stats.days[dayPick]!.reviews > 0 ? `, ${minutes(stats.days[dayPick]!.seconds)}` : ''}
      {/if}
    </p>
    <svg viewBox="0 0 {22 + weeks * (CELL + GAP)} {7 * (CELL + GAP)}" role="group" aria-label="Odpovědi podle dnů">
      {#each [0, 2, 4, 6] as row (row)}
        <text class="tick" x="0" y={row * (CELL + GAP) + CELL / 2 + 4}>{WEEKDAYS[row]}</text>
      {/each}
      {#each stats.days as day, index (index)}
        <rect
          class="cell level-{level(day.reviews)}"
          class:picked={dayPick === index}
          x={22 + Math.floor(index / 7) * (CELL + GAP)}
          y={(index % 7) * (CELL + GAP)}
          width={CELL}
          height={CELL}
          rx="3"
          tabindex="0"
          role="img"
          aria-label="{dayFormat.format(day.date)}: {day.reviews} odpovědí"
          onpointerenter={() => (dayPick = index)}
          onpointerleave={() => (dayPick = undefined)}
          onfocus={() => (dayPick = index)}
          onblur={() => (dayPick = undefined)}
        />
      {/each}
    </svg>
    <p class="legend">
      méně
      {#each [0, 1, 2, 3] as step (step)}<svg class="swatch" viewBox="0 0 12 12"><rect class="cell level-{step}" width="12" height="12" rx="2" /></svg>{/each}
      více
    </p>
  </section>

  <section>
    <h2>Jak dobře si pamatuju</h2>
    {#if measuredWeeks.length < 2}
      <p class="readout">Podíl kartiček, které jsem věděl, když se po dni a déle vrátily. Graf se objeví po dvou týdnech opakování.</p>
    {:else}
      <p class="readout" aria-live="polite">
        {#if weekPick === undefined}
          podíl kartiček, které jsem věděl, když se po dni a déle vrátily
        {:else}
          týden od {shortFormat.format(stats.recallByWeek[weekPick]!.start)}: {percent(stats.recallByWeek[weekPick]!.correct, stats.recallByWeek[weekPick]!.total)} z {stats.recallByWeek[weekPick]!.total} odpovědí
        {/if}
      </p>
      <svg viewBox="0 0 {RECALL.width} {RECALL.height}" role="group" aria-label="Úspěšnost po týdnech">
        {#each [50, 75, 100] as tick (tick)}
          <line class="grid" x1={RECALL.left} x2={RECALL.width - RECALL.right} y1={recallY(tick / 100)} y2={recallY(tick / 100)} />
          <text class="tick" x={RECALL.left - 6} y={recallY(tick / 100) + 4} text-anchor="end">{tick} %</text>
        {/each}
        <line class="target" x1={RECALL.left} x2={RECALL.width - RECALL.right} y1={recallY(target)} y2={recallY(target)} />
        <text class="tick" x={RECALL.width - RECALL.right} y={recallY(target) - 5} text-anchor="end">cíl {Math.round(100 * target)} %</text>
        <polyline class="line" points={measuredWeeks.map((week) => `${recallX(week.index)},${recallY(week.correct / week.total)}`).join(' ')} />
        {#each measuredWeeks as week (week.index)}
          <circle class="dot" class:picked={weekPick === week.index} cx={recallX(week.index)} cy={recallY(week.correct / week.total)} r="4" />
          <rect
            class="hit"
            x={recallX(week.index) - 13}
            y="0"
            width="26"
            height={RECALL.height}
            tabindex="0"
            role="img"
            aria-label="týden od {shortFormat.format(week.start)}: {percent(week.correct, week.total)} z {week.total} odpovědí"
            onpointerenter={() => (weekPick = week.index)}
            onpointerleave={() => (weekPick = undefined)}
            onfocus={() => (weekPick = week.index)}
            onblur={() => (weekPick = undefined)}
          />
        {/each}
        <text class="tick" x={RECALL.left} y={RECALL.height - 4}>{shortFormat.format(stats.recallByWeek[0]!.start)}</text>
        <text class="tick" x={RECALL.width - RECALL.right} y={RECALL.height - 4} text-anchor="end">tento týden</text>
      </svg>
    {/if}
  </section>

  {#if stats.topics.length > 0}
    <section>
      <h2>Témata</h2>
      <p class="legend">
        <svg class="swatch" viewBox="0 0 12 12"><rect class="settled" width="12" height="12" rx="2" /></svg> usazené ({SETTLED_DAYS} dní a déle)
        <svg class="swatch" viewBox="0 0 12 12"><rect class="learning" width="12" height="12" rx="2" /></svg> učím se
        <svg class="swatch" viewBox="0 0 12 12"><rect class="fresh" width="12" height="12" rx="2" /></svg> nové
      </p>
      <ul class="meters">
        {#each stats.topics as topic (topic.tag)}
          {@const all = topic.fresh + topic.learning + topic.settled}
          <li>
            <span>{topic.tag}</span>
            <span class="figure">{topic.settled} / {all}</span>
            <span class="track" role="img" aria-label="{topic.tag}: usazené {topic.settled}, učím se {topic.learning}, nové {topic.fresh}">
              {#if topic.settled > 0}<span class="settled" style:flex-grow={topic.settled}></span>{/if}
              {#if topic.learning > 0}<span class="learning" style:flex-grow={topic.learning}></span>{/if}
              {#if topic.fresh > 0}<span class="fresh" style:flex-grow={topic.fresh}></span>{/if}
            </span>
          </li>
        {/each}
      </ul>
    </section>
  {/if}

  {#if ratingTotal > 0}
    <section>
      <h2>Jak hodnotím</h2>
      <p class="readout">{ratingTotal} odpovědí za 30 dní</p>
      <ul class="meters">
        {#each Object.entries(stats.ratings) as [rating, count] (rating)}
          <li>
            <span>{RATING_LABELS[rating as Rating]}</span>
            <span class="figure">{count} · {percent(count, ratingTotal)}</span>
            <span class="track plain"><span class="settled" style:width="{(100 * count) / ratingMax}%"></span></span>
          </li>
        {/each}
      </ul>
    </section>
  {/if}

  {#if stats.hardest.length > 0}
    <section>
      <h2>Nejtěžší kartičky</h2>
      <p class="readout">Co opakovaně nevím, tomu spíš nerozumím. Patří to na <code>/learn</code>, ne na další opakování.</p>
      <ul class="hardest">
        {#each stats.hardest as entry (entry.card.id)}
          <li>
            <span>{entry.card.question}</span>
            <span class="figure">
              {entry.failures}× nevěděl ·
              {#if entry.card.noteUrl !== undefined}<a href={entry.card.noteUrl} target="_blank" rel="noopener">{entry.card.note}</a>{:else}{entry.card.note}{/if}
            </span>
          </li>
        {/each}
      </ul>
    </section>
  {/if}
{/if}

<style>
  section {
    margin-top: 34px;
  }

  h2 {
    margin: 0 0 2px;
    font: 600 16px var(--mono);
  }

  .readout,
  .legend {
    min-height: 20px;
    margin: 0 0 10px;
    color: var(--muted);
    font-family: var(--mono);
    font-size: 13px;
  }

  .legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 6px;
    margin-top: 8px;
  }

  .swatch {
    display: inline-block;
    width: 12px;
    height: 12px;
  }

  .tiles {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin: 0;
  }

  @media (min-width: 620px) {
    .tiles {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  .tiles div {
    padding: 12px 14px;
    border: 1px solid var(--rule);
    background: var(--paper);
  }

  .tiles dt,
  .tiles .detail {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 12px;
  }

  .tiles dd {
    margin: 0;
    font: 600 26px var(--mono);
    font-variant-numeric: tabular-nums;
  }

  .tiles dd.detail {
    font-weight: 400;
  }

  svg {
    display: block;
    width: 100%;
    max-width: 460px;
    height: auto;
    overflow: visible;
  }

  .axis,
  .grid {
    stroke: var(--rule);
    stroke-width: 1;
  }

  .target {
    stroke: var(--earth);
    stroke-width: 1;
  }

  .bar,
  .dot,
  .settled {
    fill: var(--canopy);
    background: var(--canopy);
  }

  .bar.picked,
  .dot.picked {
    fill: var(--ink);
  }

  .dot {
    stroke: var(--sand);
    stroke-width: 2;
  }

  .line {
    fill: none;
    stroke: var(--canopy);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .tick,
  .value {
    fill: var(--muted);
    font: 10px var(--mono);
  }

  .value {
    fill: var(--ink);
  }

  .hit {
    fill: transparent;
    outline: none;
  }

  .hit:focus-visible,
  .cell:focus-visible {
    outline: 2px solid var(--river);
    outline-offset: -1px;
  }

  .cell {
    outline: none;
  }

  .level-0 {
    fill: var(--sand-deep);
  }

  .level-1 {
    fill: var(--sprout);
  }

  .level-2 {
    fill: var(--leafage);
  }

  .level-3 {
    fill: var(--canopy);
  }

  .cell.picked {
    stroke: var(--ink);
    stroke-width: 2;
  }

  .learning {
    fill: var(--sprout);
    background: var(--sprout);
  }

  .fresh {
    fill: var(--rule);
    background: var(--rule);
  }

  .meters,
  .hardest {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .meters li {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px 12px;
    margin-bottom: 12px;
    font-family: var(--mono);
    font-size: 14px;
  }

  .figure {
    color: var(--muted);
    font-family: var(--mono);
    font-size: 13px;
    font-variant-numeric: tabular-nums;
  }

  .track {
    display: flex;
    grid-column: 1 / -1;
    gap: 2px;
    height: 8px;
  }

  .track span {
    border-radius: 4px;
  }

  .track.plain span {
    border-radius: 0 4px 4px 0;
  }

  .hardest li {
    display: flex;
    flex-direction: column;
    gap: 2px;
    margin-bottom: 14px;
    padding-left: 12px;
    border-left: 2px solid var(--rule);
  }

  code {
    padding: 1px 4px;
    background: var(--sage);
    font: 0.92em var(--mono);
  }
</style>
