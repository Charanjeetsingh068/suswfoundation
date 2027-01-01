import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

const who = () => within(screen.getByRole('group', { name: 'Who is entering?' }));
const subject = () => screen.getByLabelText('What is it about?');
const whatsapp = () => screen.getByRole('link', { name: 'Send on WhatsApp' });

it('takes an entry with a name and a number, and says where it was filled in', async () => {
  renderApp('/register');
  expect(who().getByRole('button', { pressed: true })).toHaveAccessibleName('Athlete');
  expect(subject()).toHaveDisplayValue('Enter: Athletics Meet, Ambala');
  await userEvent.type(screen.getByLabelText('Your name'), 'Test Person');
  await userEvent.type(screen.getByLabelText('Mobile number'), '9876543210');
  await userEvent.type(screen.getByLabelText(/^message/i), 'Under 16, long jump, Saha');
  expect(screen.queryByText('Test Person')).toBeNull(); // no preview
  expect(decodeURIComponent(whatsapp().getAttribute('href')!)).toContain('I want to enter the Athletics Meet, Ambala.\n\nName: Test Person\nMobile: 9876543210\n\nUnder 16, long jump, Saha\n\nSent from the page: Register');
  expect(screen.getByRole('main')).toHaveTextContent(/registered only after our reply/i);
});

it('keeps the photograph, the facts and the list on the same event, and what was typed', async () => {
  renderApp('/register');
  await userEvent.type(screen.getByLabelText('Your name'), 'Test Person');
  expect(fireEvent.click(whatsapp())).toBe(false);
  expect(await screen.findByText('Enter a 10-digit mobile number')).toBeInTheDocument();
  await userEvent.click(who().getByRole('button', { name: 'Cricket team' }));
  expect(subject()).toHaveDisplayValue('Enter a team: Cricket Tournament, Ambala');
  expect(screen.getByRole('heading', { level: 3, name: 'Cricket Tournament, Ambala' })).toBeInTheDocument();
  expect(screen.getByLabelText('Your name')).toHaveValue('Test Person');
  await userEvent.selectOptions(subject(), 'Enter: Athletics Meet, Ambala');
  expect(who().getByRole('button', { pressed: true })).toHaveAccessibleName('Athlete');
});

it.each(['cricket', 'cricket-tournament-ambala'])('opens on the event named in the link: %s', (name) => {
  renderApp(`/register?for=${name}#entry`);
  expect(who().getByRole('button', { pressed: true })).toHaveAccessibleName('Cricket team');
});

it('has no accessibility problems', async () => {
  const { container } = renderApp('/register');
  expect(await axe(container)).toHaveNoViolations();
});
