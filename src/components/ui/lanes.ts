/** Shares the words of a title out over three lanes, in order. */
export function lanes(title: string): string[] {
  const words = title.split(' ');
  const out: string[] = [];
  for (let left = 3; left > 0 && words.length; left--) out.push(words.splice(0, Math.ceil(words.length / left)).join(' '));
  return out;
}
