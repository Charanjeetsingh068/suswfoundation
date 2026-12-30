import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import AthleticsTable from './Athletics/components/AthleticsTable';
import FixturesTable from './Cricket/components/FixturesTable';

it('orders athletes by rank', () => {
  const base = { eventSlug: 'x', discipline: '100 m', group: 'Under 14 Girls', club: 'Saha' };
  render(<AthleticsTable rows={[{ ...base, rank: 2, name: 'Second', mark: '13.9 s' }, { ...base, rank: 1, name: 'First', mark: '13.2 s' }]} />);
  const names = screen.getAllByRole('row').slice(1).map((row) => row.textContent);
  expect(names[0]).toContain('First');
  expect(names[1]).toContain('Second');
});
it('shows a fixture without a result as to be played', () => {
  render(<FixturesTable rows={[{ eventSlug: 'x', match: '1', teamA: 'A', teamB: 'B', time: '9 am', result: null }]} />);
  expect(screen.getByText(/to be played/i)).toBeInTheDocument();
});
