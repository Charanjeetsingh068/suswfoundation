import { expect, it } from 'vitest';
import { orTba, rupees } from './format';

it('writes rupees the Indian way', () => {
  expect(rupees(25000)).toBe('₹25,000');
  expect(rupees(100000)).toBe('₹1,00,000');
});
it('shows TBA for anything not confirmed', () => {
  expect(orTba(null)).toBe('TBA');
  expect(orTba('')).toBe('TBA');
  expect(orTba('8 am')).toBe('8 am');
});
