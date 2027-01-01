import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import HowToEnter from './HowToEnter';

it('shows the three steps in order, for an athlete first', () => {
  render(<MemoryRouter><HowToEnter /></MemoryRouter>);
  expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Choose', 'Fill in', 'Send']);
  expect(screen.getByRole('button', { name: 'Athlete' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('Boys and girls, Under 12 to Under 20', { selector: 'li' })).toBeInTheDocument();
  expect(screen.getByText('Age group', { selector: 'li' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Start your entry' })).toHaveAttribute('href', '/register?for=athletics-meet-ambala#entry');
});

it('changes the questions and the link for a cricket team', async () => {
  render(<MemoryRouter><HowToEnter /></MemoryRouter>);
  await userEvent.click(screen.getByRole('button', { name: 'Cricket team' }));
  expect(screen.getByRole('button', { name: 'Cricket team' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Athlete' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByText('The captain sends one form', { selector: 'li' })).toBeInTheDocument();
  expect(screen.getByText('Team name', { selector: 'li' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Start your entry' })).toHaveAttribute('href', '/register?for=cricket-tournament-ambala#entry');
});
