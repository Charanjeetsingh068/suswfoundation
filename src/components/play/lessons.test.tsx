import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import BowlLength from './BowlLength';
import RecordPace from './RecordPace';

afterEach(() => vi.useRealTimers());

it('runs the record race in real time and stops the clock on the last runner', () => {
  vi.useFakeTimers();
  render(<RecordPace />);
  fireEvent.click(screen.getByRole('button', { name: 'Start the race' }));
  act(() => vi.advanceTimersByTime(5000));
  expect(Number.parseFloat(screen.getByTestId('pace-clock').textContent!)).toBeCloseTo(5, 0);
  act(() => vi.advanceTimersByTime(20000));
  expect(screen.getByTestId('pace-clock')).toHaveTextContent('15.00');
  expect(screen.getByRole('status')).toHaveTextContent(/5.42 s behind/i);
});

it('changes the records with the distance', async () => {
  render(<RecordPace />);
  const lanes = screen.getByRole('list', { name: /lanes/i });
  expect(within(lanes).getByText('9.58 s')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: '200 m' }));
  expect(within(lanes).getByText('19.19 s')).toBeInTheDocument();
});

it('says where each bowling length pitches', async () => {
  render(<BowlLength />);
  expect(screen.getByRole('button', { name: 'Good length' })).toHaveAttribute('aria-pressed', 'true');
  await userEvent.click(screen.getByRole('button', { name: 'Yorker' }));
  expect(screen.getByRole('status')).toHaveTextContent(/batter's feet/i);
});
