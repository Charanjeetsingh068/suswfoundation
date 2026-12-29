import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';
import { registrationMessage } from './message';

const next = () => userEvent.click(screen.getByRole('button', { name: /^next/i }));

it('stops an incomplete athlete form at the field', async () => {
  renderApp('/register?as=athlete');
  await next();
  const name = screen.getByLabelText(/athlete's full name/i);
  expect(name).toHaveAttribute('aria-invalid', 'true');
  expect(name).toHaveAccessibleDescription(/enter the athlete's name/i);
});

it('takes an athlete to review, keeps data on going back, and does not claim success', async () => {
  renderApp('/register?as=athlete');
  await userEvent.type(screen.getByLabelText(/athlete's full name/i), 'Test Runner');
  await userEvent.click(screen.getByLabelText('Girls'));
  await userEvent.selectOptions(screen.getByLabelText(/age group/i), 'Under 14');
  await userEvent.type(screen.getByLabelText(/village or city/i), 'Saha');
  await next();
  await userEvent.click(screen.getByLabelText('Long jump'));
  await userEvent.type(screen.getByLabelText(/parent or guardian's name/i), 'Test Parent');
  await userEvent.type(screen.getByLabelText(/mobile/i), '12345');
  await userEvent.click(screen.getByLabelText(/i am the parent/i));
  await next();
  expect(screen.getByLabelText(/mobile/i)).toHaveAccessibleDescription(/10-digit/i);
  await userEvent.clear(screen.getByLabelText(/mobile/i));
  await userEvent.type(screen.getByLabelText(/mobile/i), '9876543210');
  await userEvent.click(screen.getByRole('button', { name: /^back/i }));
  expect(screen.getByLabelText(/athlete's full name/i)).toHaveValue('Test Runner');
  await next();
  await next();
  expect(screen.getByText('Test Runner', { selector: 'dd' })).toBeInTheDocument();
  expect(screen.getByText(/not registered until/i)).toBeInTheDocument();
});

it('takes a cricket team to review', async () => {
  renderApp('/register?as=team');
  await userEvent.type(screen.getByLabelText(/team name/i), 'Saha XI');
  await userEvent.type(screen.getByLabelText(/captain's name/i), 'Test Captain');
  await userEvent.type(screen.getByLabelText(/mobile/i), '9876543210');
  await userEvent.type(screen.getByLabelText(/village or city/i), 'Saha');
  await next();
  await next();
  expect(screen.getByLabelText(/players/i)).toHaveAttribute('aria-invalid', 'true');
  await userEvent.type(screen.getByLabelText(/players/i), 'One{enter}Two');
  await next();
  expect(screen.getByText('Saha XI', { selector: 'dd' })).toBeInTheDocument();
});

it('writes a readable message', () => {
  expect(registrationMessage('Cricket team entry', [['Team', 'Saha XI'], ['City', 'Saha']])).toBe('Cricket team entry\n\nTeam: Saha XI\nCity: Saha');
});

it('clears an error as soon as the field is right', async () => {
  renderApp('/register?as=athlete');
  await next();
  const name = screen.getByLabelText(/athlete's full name/i);
  await userEvent.type(name, 'Test Runner');
  expect(name).toHaveAttribute('aria-invalid', 'false');
  await userEvent.click(screen.getByLabelText('Boys'));
  expect(screen.queryByText('Choose boys or girls')).toBeNull();
});
