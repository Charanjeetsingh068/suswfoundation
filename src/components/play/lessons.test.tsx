import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, it, vi } from 'vitest';
import BowlLength from './BowlLength';
import RecordPace from './RecordPace';

afterEach(() => vi.useRealTimers());

it('shows how far behind you are when the record holder finishes', () => {
  render(<RecordPace />);
  expect(screen.getByRole('status')).toHaveTextContent(/36 m behind Usain Bolt/i);
  const lanes = screen.getByRole('list', { name: /lanes/i });
  expect(within(lanes).getByText('100 m')).toBeInTheDocument();
  expect(within(lanes).getByText('91 m')).toBeInTheDocument();
  expect(within(lanes).getByText('64 m')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('slider', { name: /your time/i }), { target: { value: '12' } });
  expect(screen.getByRole('status')).toHaveTextContent(/20 m behind/i);
});

it('tells you what to do in three steps', () => {
  render(<RecordPace />);
  const steps = within(screen.getByRole('list', { name: 'How it works' })).getAllByRole('listitem');
  expect(steps.map((li) => li.querySelector('.play-step')!.textContent)).toEqual(['1Choose the distance', '2Slide to your time', '3Watch the race']);
});

it('runs the race in real time and stops when the record holder finishes', () => {
  vi.useFakeTimers();
  render(<RecordPace />);
  fireEvent.click(screen.getByRole('button', { name: 'Run the race' }));
  act(() => vi.advanceTimersByTime(5000));
  expect(Number.parseFloat(screen.getByTestId('pace-clock').textContent!)).toBeCloseTo(5, 0);
  act(() => vi.advanceTimersByTime(20000));
  expect(screen.getByTestId('pace-clock')).toHaveTextContent('9.58');
  expect(screen.getByRole('button', { name: 'Run the race' })).toBeInTheDocument();
});

it('changes the records with the distance', async () => {
  render(<RecordPace />);
  await userEvent.click(screen.getByRole('button', { name: '200 m' }));
  expect(screen.getByTestId('pace-clock')).toHaveTextContent('19.19');
  expect(screen.getByRole('status')).toHaveTextContent(/80 m behind/i);
  expect(screen.getByRole('slider', { name: /your time/i })).toHaveValue('32');
});

it('says where each bowling length pitches', async () => {
  render(<BowlLength />);
  expect(screen.getByRole('button', { name: 'Good length 6 to 8 m' })).toHaveAttribute('aria-pressed', 'true');
  await userEvent.click(screen.getByRole('button', { name: 'Yorker 0 to 2 m' }));
  expect(screen.getByRole('status')).toHaveTextContent(/batter's feet/i);
});
it('bowls in real time and says how long the batter has at each speed', () => {
  vi.useFakeTimers();
  render(<BowlLength />);
  const clock = () => screen.getByTestId('bowl-clock');
  expect(clock()).toHaveTextContent('0.62 s');
  fireEvent.click(screen.getByRole('button', { name: 'Fast 135 km/h' }));
  act(() => vi.advanceTimersByTime(200));
  expect(Number.parseFloat(clock().textContent!)).toBeLessThan(0.3);
  act(() => vi.advanceTimersByTime(1000));
  expect(clock()).toHaveTextContent('0.50 s');
  fireEvent.click(screen.getByRole('button', { name: 'Slow 80 km/h' }));
  act(() => vi.advanceTimersByTime(1500));
  expect(clock()).toHaveTextContent('0.85 s');
  fireEvent.click(screen.getByRole('button', { name: 'Bowl again' }));
  act(() => vi.advanceTimersByTime(100));
  expect(clock()).not.toHaveTextContent('0.85 s');
});
