import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import FieldMap from './FieldMap';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const status = () => screen.getByRole('status');
const place = (name: string) => document.querySelector<SVGElement>(`[data-place="${name}"]`)!;
const x = (name: string) => parseFloat(place(name).style.getPropertyValue('--x'));

it('puts eleven named fielders on the ground, each one a button', () => {
  render(<FieldMap />);
  expect(document.querySelectorAll('[data-place]')).toHaveLength(11);
  expect(screen.getByRole('button', { name: 'Fine leg' })).toHaveAttribute('tabindex', '0');
  expect(screen.getByText('0 of 11 met')).toBeInTheDocument();
});
it('says which side of the ground is which, and who bats', () => {
  render(<FieldMap />);
  for (const word of ['Off side', 'Leg side', 'Batter']) expect(screen.getByText(word)).toBeInTheDocument();
  expect(x('Point')).toBeLessThan(600); // from behind the bowler, a right-hander's off side is on the left
  expect(x('Square leg')).toBeGreaterThan(600);
});
it('sends the ball to the fielder you choose, who is named at once and then runs', () => {
  render(<FieldMap />);
  const before = x('Point');
  fireEvent.click(screen.getByRole('button', { name: 'Point' }));
  expect(status()).toHaveTextContent(/^Point/);
  expect(document.querySelector('.is-picked')).toBeNull();
  wait(1500);
  expect(document.querySelector('.is-picked')).toHaveAttribute('data-place', 'Point');
  expect(x('Point')).not.toBe(before);
  expect(screen.getByText('1 of 11 met')).toBeInTheDocument();
});
it('takes a tap beside a fielder for that fielder', () => {
  render(<FieldMap />);
  const ground = document.querySelector('.eleven__ground')!;
  vi.spyOn(ground, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 1200, height: 572 } as DOMRect);
  fireEvent.click(ground, { clientX: x('Point') - 40, clientY: parseFloat(place('Point').style.getPropertyValue('--y')) });
  expect(status()).toHaveTextContent(/^Point/);
});
it('works from the keyboard', () => {
  render(<FieldMap />);
  fireEvent.keyDown(screen.getByRole('button', { name: 'Slip' }), { key: 'Enter' });
  expect(status()).toHaveTextContent(/^Slip/);
});
it('takes no second ball while one is on its way', () => {
  render(<FieldMap />);
  fireEvent.click(screen.getByRole('button', { name: 'Bowl a ball' }));
  wait(100);
  fireEvent.click(screen.getByRole('button', { name: 'Next ball' }));
  wait(1500);
  expect(status()).toHaveTextContent(/^Cover/);
  expect(screen.getByText('1 of 11 met')).toBeInTheDocument();
});
it('meets all eleven in eleven balls, then starts again', () => {
  render(<FieldMap />);
  for (let i = 0; i < 11; i++) {
    fireEvent.click(screen.getByRole('button', { name: /ball/i }));
    wait(1500);
  }
  expect(screen.getByText('All eleven met')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Start again' }));
  expect(screen.getByText('0 of 11 met')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Bowl a ball' })).toBeInTheDocument();
});
