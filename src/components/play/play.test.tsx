import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import BeatTheGun from './BeatTheGun';
import CoinToss from './CoinToss';

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(Math, 'random').mockReturnValue(0);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

describe('BeatTheGun', () => {
  const start = () => {
    render(<BeatTheGun />);
    const pad = screen.getByRole('button');
    return { pad, tap: () => fireEvent.pointerDown(pad) };
  };
  const bar = (name: string) => screen.getByText(name).closest('li')!;
  const part = (name: string) => Number(bar(name).querySelector('i')!.style.getPropertyValue('--part'));
  /** One clean try; the finger is off the button again before the next. */
  const run = (tap: () => void, ms: number) => {
    tap();
    wait(1500 + ms);
    tap();
    wait(1000);
  };
  it('says what to do at every moment, on the one button', () => {
    const { pad, tap } = start();
    const step = () => screen.getByRole('list', { name: 'How it works' }).querySelector('[aria-current="step"]')?.textContent;
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(pad).toHaveTextContent('Start');
    expect(step()).toMatch(/Tap Start/);
    tap();
    expect(pad).toHaveTextContent('WaitDo not tap yet');
    expect(step()).toMatch(/Wait/);
    wait(1500);
    expect(pad).toHaveTextContent('Go!Tap now');
    expect(step()).toMatch(/green circle/);
    wait(250);
    tap();
    expect(pad).toHaveTextContent('AgainTap for try 2');
  });
  it('runs the clock and your bar live from Go until the tap', () => {
    const { tap } = start();
    tap();
    wait(1500);
    wait(300);
    const early = part('This try');
    expect(early).toBeGreaterThan(0);
    expect(Number.parseFloat(screen.getByTestId('gun-clock').textContent!)).toBeCloseTo(0.3, 1);
    wait(150);
    expect(part('This try')).toBeGreaterThan(early);
    tap();
    expect(screen.getByTestId('gun-clock')).toHaveTextContent('0.450 s');
  });
  it('shows a difference between two slow tries: the scale grows with the time', () => {
    const { tap } = start();
    run(tap, 1300);
    const first = part('This try');
    expect(first).toBeLessThan(1);
    expect(screen.getByRole('status')).toHaveTextContent('1.150 s behind a top sprinter.');
    run(tap, 900);
    expect(part('This try')).toBeLessThan(first);
    expect(screen.getByRole('status')).toHaveTextContent('New best, 0.400 s faster.');
    run(tap, 1000);
    expect(screen.getByRole('status')).toHaveTextContent('0.100 s off your best.');
    expect(bar('Your best')).toHaveTextContent('0.900 s');
  });
  it('never moves the bar back while the clock runs', () => {
    const { tap } = start();
    tap();
    wait(1500);
    const seen = Array.from({ length: 12 }, () => {
      wait(200);
      return part('This try');
    });
    expect(seen).toEqual([...seen].sort((a, b) => a - b));
    tap();
    expect(part('This try')).toBeLessThan(1);
  });
  it('stops by itself when nobody taps', () => {
    const { pad, tap } = start();
    tap();
    wait(1500 + 5100);
    expect(pad).toHaveTextContent('Too late');
    expect(screen.getByRole('status')).toHaveTextContent('No tap in 5 seconds.');
  });
  it('takes a double tap on Start as one tap, not as a false start', () => {
    const { pad, tap } = start();
    tap();
    wait(150);
    tap();
    expect(pad).toHaveTextContent('Wait');
    wait(1500);
    expect(pad).toHaveTextContent('Go!');
  });
  it('does not start again when the finger bounces on the result', () => {
    const { pad, tap } = start();
    tap();
    wait(1800);
    tap();
    wait(150);
    tap();
    expect(pad).toHaveTextContent('Again');
    expect(screen.getByTestId('gun-clock')).toHaveTextContent('0.300 s');
  });
  it('explains a false start for moving before Go', () => {
    const { pad, tap } = start();
    tap();
    wait(900);
    tap();
    expect(pad).toHaveTextContent('Too early');
    expect(screen.getByRole('status')).toHaveTextContent('False start: you tapped before Go.');
    wait(5000);
    expect(pad).not.toHaveTextContent('Go!');
  });
  it('calls a false start under a tenth of a second, as the sport does', () => {
    const { tap } = start();
    tap();
    wait(1550);
    tap();
    expect(screen.getByRole('status')).toHaveTextContent('False start: faster than 0.100 s is a guess.');
  });
  it('works from the keyboard and from a screen reader', () => {
    const { pad } = start();
    fireEvent.keyDown(pad, { key: ' ' });
    expect(pad).toHaveTextContent('Wait');
    wait(1700);
    fireEvent.click(pad, { detail: 0 });
    expect(screen.getByTestId('gun-clock')).toHaveTextContent('0.200 s');
  });
});

it('tosses a coin and says how it landed', () => {
  render(<CoinToss />);
  fireEvent.click(screen.getByRole('button', { name: /toss/i }));
  wait(1500);
  expect(screen.getByRole('status')).toHaveTextContent(/heads|tails/i);
});
