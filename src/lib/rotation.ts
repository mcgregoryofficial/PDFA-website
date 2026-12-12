import { PROTEINS } from '@/data/proteins';

export const TZ = 'Africa/Lagos';

/** Calendar date in Africa/Lagos as YYYY-MM-DD, regardless of where the visitor is. */
export function lagosDate(at: Date = new Date()): string {
  // en-CA gives ISO-style YYYY-MM-DD
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(at);
}

/** Whole days since the epoch, counted on the Lagos calendar. */
export function lagosDayIndex(at: Date = new Date()): number {
  const [y, m, d] = lagosDate(at).split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Deterministic shuffle of 0..n-1 for a given cycle number. */
function cycleOrder(n: number, cycle: number): number[] {
  const rnd = mulberry32(0x9e37 + cycle * 2654435761);
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Index of the featured protein for a given Lagos day.
 *
 * The collection is shuffled once per cycle and walked in order, so every protein is shown
 * once before any repeats. When a cycle ends the next one is reshuffled; if its first entry
 * would repeat the last entry of the previous cycle, that entry is swapped away from the
 * front, so the same protein never appears on two consecutive days.
 */
export function featuredIndexForDay(day: number, n = PROTEINS.length): number {
  if (n <= 1) return 0;
  const cycle = Math.floor(day / n);
  const pos = ((day % n) + n) % n;
  const order = cycleOrder(n, cycle);
  if (cycle > 0) {
    const prev = cycleOrder(n, cycle - 1);
    const lastOfPrev = prev[n - 1];
    if (order[0] === lastOfPrev) {
      [order[0], order[1]] = [order[1], order[0]];
    }
  }
  return order[pos];
}

export function proteinForDay(at: Date = new Date()) {
  return PROTEINS[featuredIndexForDay(lagosDayIndex(at))];
}

/** The n most recent previously-featured proteins, newest first. */
export function recentlyFeatured(count: number, at: Date = new Date()) {
  const today = lagosDayIndex(at);
  const out: { date: string; pdb: string }[] = [];
  for (let k = 1; k <= count; k++) {
    const day = today - k;
    const p = PROTEINS[featuredIndexForDay(day)];
    out.push({ date: new Date(day * 86_400_000).toISOString().slice(0, 10), pdb: p.pdb });
  }
  return out;
}

/** Next time the feature changes: the upcoming Lagos midnight, as an epoch millisecond value. */
export function nextRotationAt(at: Date = new Date()): number {
  return (lagosDayIndex(at) + 1) * 86_400_000 - lagosOffsetMs(at);
}

/** Lagos is UTC+01:00 year round (no daylight saving), but this reads it rather than assuming. */
export function lagosOffsetMs(at: Date = new Date()): number {
  const s = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'longOffset' })
    .formatToParts(at)
    .find((p) => p.type === 'timeZoneName')?.value;
  const m = s?.match(/GMT([+-])(\d{2}):(\d{2})/);
  if (!m) return 3_600_000;
  const sign = m[1] === '-' ? -1 : 1;
  return sign * (Number(m[2]) * 3_600_000 + Number(m[3]) * 60_000);
}
