/** Random helpers with no-immediate-repeat behaviour. */

export function randomInt(maxExclusive: number): number {
  return Math.floor(Math.random() * maxExclusive);
}

export function pick<T>(items: readonly T[]): T {
  return items[randomInt(items.length)];
}

/**
 * Pick a random item that is not the previous one (when possible).
 * With fewer than 2 items it just returns what it can.
 */
export function pickDifferent<T>(items: readonly T[], previous: T | undefined): T {
  if (items.length === 0) throw new Error('pickDifferent: empty bank');
  if (items.length === 1 || previous === undefined) return pick(items);
  let candidate = pick(items);
  // Bounded retry keeps it O(1) in practice and can't loop forever.
  for (let i = 0; i < 10 && candidate === previous; i++) candidate = pick(items);
  if (candidate === previous) {
    const idx = items.indexOf(previous);
    candidate = items[(idx + 1 + randomInt(items.length - 1)) % items.length];
  }
  return candidate;
}

/**
 * Stateful picker for object banks: avoids returning the same index twice
 * in a row. Keyed by the caller-held ref value it returns.
 */
export function pickIndexDifferent(length: number, previousIndex: number | null): number {
  if (length <= 1) return 0;
  let idx = randomInt(length);
  while (idx === previousIndex) idx = randomInt(length);
  return idx;
}

/** Pick `n` distinct random items. */
export function pickMany<T>(items: readonly T[], n: number): T[] {
  const copy = [...items];
  const out: T[] = [];
  const count = Math.min(n, copy.length);
  for (let i = 0; i < count; i++) {
    out.push(copy.splice(randomInt(copy.length), 1)[0]);
  }
  return out;
}
