import { act, fireEvent, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useSmoothWheel } from './useSmoothWheel';

function Page() {
  useSmoothWheel();
  return <div style={{ overflowY: 'auto' }} data-testid="box">text</div>;
}
const original = window.matchMedia;
const setMedia = (reduce: boolean) => {
  window.matchMedia = ((query: string) => ({ matches: query.includes('reduce') ? reduce : true })) as unknown as typeof window.matchMedia;
};
const tall = () => Object.defineProperty(document.documentElement, 'scrollHeight', { value: 5000, configurable: true });
afterEach(() => {
  window.matchMedia = original;
  vi.useRealTimers();
});

it('glides to where the wheel points instead of jumping', () => {
  vi.useFakeTimers();
  setMedia(false);
  tall();
  vi.mocked(window.scrollTo).mockClear();
  render(<Page />);
  // fireEvent returns false when the page takes over the event.
  expect(fireEvent.wheel(window, { deltaY: 100 })).toBe(false);
  act(() => { vi.advanceTimersByTime(34); });
  const { top } = vi.mocked(window.scrollTo).mock.calls[0][0] as unknown as { top: number };
  expect(top).toBeGreaterThan(0);
  expect(top).toBeLessThan(100);
});
it('leaves zoom, trackpads and people who prefer less motion alone', () => {
  setMedia(false);
  tall();
  const { unmount } = render(<Page />);
  expect(fireEvent.wheel(window, { deltaY: 100, ctrlKey: true })).toBe(true);
  expect(fireEvent.wheel(window, { deltaY: 6 })).toBe(true);
  unmount();
  setMedia(true);
  render(<Page />);
  expect(fireEvent.wheel(window, { deltaY: 100 })).toBe(true);
});
