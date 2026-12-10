// Whether the garden is shown by day or by night. The reader's system decides, unless the nav's
// switch has set data-theme on <html>, which Head.astro restores from storage (under KEY) before
// the first paint. garden.css reads the same attribute.

export type Time = 'day' | 'night';

const KEY = 'time-of-day';
const CHANGE = 'time-of-day-change';
const systemNight = matchMedia('(prefers-color-scheme: dark)');

const systemTime = (): Time => (systemNight.matches ? 'night' : 'day');

export function timeOfDay(): Time {
  const chosen = document.documentElement.dataset.theme;
  return chosen === 'day' || chosen === 'night' ? chosen : systemTime();
}

/** Shows the garden at this time of day. Choosing the system's own time forgets the choice, so the
 * system leads again. */
export function setTimeOfDay(time: Time) {
  const root = document.documentElement;
  if (time === systemTime()) {
    delete root.dataset.theme;
    store(null);
  } else {
    root.dataset.theme = time;
    store(time);
  }
  document.dispatchEvent(new Event(CHANGE));
}

function store(time: Time | null) {
  try {
    if (time) localStorage.setItem(KEY, time);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage may be blocked. The choice then lasts until the page is left.
  }
}

/** Calls `listener` whenever the time of day changes, by the switch or by the system. */
export function onTimeOfDay(listener: (time: Time) => void) {
  const changed = () => listener(timeOfDay());
  document.addEventListener(CHANGE, changed);
  systemNight.addEventListener('change', changed);
}
