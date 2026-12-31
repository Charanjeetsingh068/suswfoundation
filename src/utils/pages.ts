const run = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** The page numbers to show, seven places at most. `null` stands for the pages left out. */
export function pageList(now: number, last: number): (number | null)[] {
  if (last <= 7) return run(1, last);
  if (now <= 4) return [...run(1, 5), null, last];
  if (now >= last - 3) return [1, null, ...run(last - 4, last)];
  return [1, null, now - 1, now, now + 1, null, last];
}
