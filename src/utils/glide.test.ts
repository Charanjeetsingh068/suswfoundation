import { afterEach, expect, it, vi } from 'vitest';
import { glideTo } from './glide';

const tops = () => vi.mocked(window.scrollTo).mock.calls.map(([to]) => (to as unknown as ScrollToOptions).top!);
function part(top: number) {
  const el = document.createElement('section');
  el.getBoundingClientRect = () => ({ top }) as DOMRect;
  document.body.append(el);
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 9000, configurable: true });
  vi.mocked(window.scrollTo).mockClear();
  return el;
}
afterEach(() => document.body.replaceChildren());

it('moves in many small steps and ends exactly at the part', async () => {
  glideTo(part(1000));
  await vi.waitFor(() => expect(tops().at(-1)).toBe(1000), { timeout: 3000 });
  expect(tops().length).toBeGreaterThan(10);
  expect([...tops()].sort((a, b) => a - b)).toEqual(tops());
});
it('stops as soon as the visitor scrolls', async () => {
  glideTo(part(1000));
  await vi.waitFor(() => expect(tops().length).toBeGreaterThan(3));
  window.dispatchEvent(new Event('wheel'));
  const seen = tops().length;
  await new Promise((resolve) => setTimeout(resolve, 100));
  expect(tops().length).toBe(seen);
});
