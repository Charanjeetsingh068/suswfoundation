import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import TypeLine from './TypeLine';

const now = () => document.querySelector('.type__now')?.textContent;
const calm = (reduce: boolean) =>
  vi.stubGlobal('matchMedia', (query: string) => ({ matches: reduce && query.includes('reduce'), addEventListener() {}, removeEventListener() {} }));

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('types each word, then stops on the full line within five seconds', () => {
  calm(false);
  render(<TypeLine lead="We help with" words={['coaching', 'kit']} full="coaching and kit." />);
  const seen = new Set<string>();
  for (let t = 0; t < 5000; t += 20) {
    act(() => void vi.advanceTimersByTime(20));
    seen.add(now() ?? '');
  }
  expect(seen).toContain('coaching');
  expect(seen).toContain('kit');
  expect(now()).toBeUndefined();
  expect(vi.getTimerCount()).toBe(0);
});

it('always holds the full line for screen readers and search engines', () => {
  calm(false);
  render(<TypeLine lead="We help with" words={['coaching']} full="coaching and kit." />);
  act(() => void vi.advanceTimersByTime(100));
  expect(screen.getByText('coaching and kit.')).toBeInTheDocument();
});

it('stands still for people who ask for less motion', () => {
  calm(true);
  render(<TypeLine lead="We help with" words={['coaching']} full="coaching and kit." />);
  act(() => void vi.advanceTimersByTime(1000));
  expect(now()).toBeUndefined();
});
