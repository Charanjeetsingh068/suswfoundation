import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import Sports from './Sports';

const show = () => render(<MemoryRouter><Sports /></MemoryRouter>);

it('holds both sports in one section, each with its words and links always there', () => {
  show();
  const section = within(screen.getByRole('region', { name: 'Run, jump, bat or bowl' }));
  expect(section.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Two sprints and a jump', 'Bring your team']);
  expect(section.getByRole('link', { name: 'All about athletics' })).toHaveAttribute('href', '/athletics');
  expect(section.getByRole('link', { name: 'Register as an athlete' })).toHaveAttribute('href', '/register?for=athletics-meet-ambala#entry');
  expect(section.getByRole('link', { name: 'All about cricket' })).toHaveAttribute('href', '/cricket');
  expect(section.getByRole('link', { name: 'Enter a cricket team' })).toHaveAttribute('href', '/register?for=cricket-tournament-ambala#entry');
});

it('shows one photograph at a time and changes it with the sport', async () => {
  show();
  expect(screen.getByRole('img')).toHaveAccessibleName(/five runners/i);
  await userEvent.click(screen.getByRole('button', { name: 'Bring your team' }));
  expect(screen.getByRole('button', { name: 'Bring your team' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Two sprints and a jump' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('img')).toHaveAccessibleName(/bowler in whites/i);
});

it('follows the keyboard: a link in the other sport brings up its photograph', async () => {
  show();
  screen.getByRole('link', { name: 'All about cricket' }).focus();
  expect(await screen.findByRole('img', { name: /bowler in whites/i })).toBeInTheDocument();
});
