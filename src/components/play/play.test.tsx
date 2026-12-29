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
  it('measures the time from the gun to the tap and keeps the best', () => {
    render(<BeatTheGun />);
    const pad = screen.getByRole('button');
    fireEvent.pointerDown(pad);
    expect(pad).toHaveTextContent(/set/i);
    wait(1500);
    expect(pad).toHaveTextContent(/go/i);
    wait(250);
    fireEvent.pointerDown(pad);
    expect(screen.getByRole('status')).toHaveTextContent('0.250 s');
    expect(screen.getByText(/best/i)).toHaveTextContent('0.250 s');
  });
  it('calls a false start for moving before the gun', () => {
    render(<BeatTheGun />);
    const pad = screen.getByRole('button');
    fireEvent.pointerDown(pad);
    wait(500);
    fireEvent.pointerDown(pad);
    expect(screen.getByRole('status')).toHaveTextContent(/false start/i);
    wait(5000);
    expect(pad).not.toHaveTextContent(/^go/i);
  });
  it('calls a false start under a tenth of a second, as the sport does', () => {
    render(<BeatTheGun />);
    const pad = screen.getByRole('button');
    fireEvent.pointerDown(pad);
    wait(1550);
    fireEvent.pointerDown(pad);
    expect(screen.getByRole('status')).toHaveTextContent(/false start/i);
  });
  it('works from the keyboard', () => {
    render(<BeatTheGun />);
    fireEvent.keyDown(screen.getByRole('button'), { key: ' ' });
    expect(screen.getByRole('button')).toHaveTextContent(/set/i);
  });
});

it('tosses a coin and says how it landed', () => {
  render(<CoinToss />);
  fireEvent.click(screen.getByRole('button', { name: /toss/i }));
  wait(1500);
  expect(screen.getByRole('status')).toHaveTextContent(/heads|tails/i);
});
