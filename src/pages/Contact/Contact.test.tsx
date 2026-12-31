import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { allPaths } from '../../data/seo';
import { topics } from '../../data/topics';
import { renderApp } from '../../test/renderApp';

const whatsapp = () => screen.getByRole('link', { name: 'Send on WhatsApp' });

it('gives one-tap ways to call, message and write', () => {
  renderApp('/contact');
  const ways = within(screen.getByRole('list', { name: /ways to reach us/i }));
  expect(ways.getByRole('link', { name: /call/i })).toHaveAttribute('href', 'tel:+91-7009090997');
  expect(ways.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/917009090997/));
  expect(ways.getByRole('link', { name: /email/i })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
});

it.each(allPaths.map(({ path }) => path))('%s has a form only if it is the Contact page or an event', (path) => {
  const { container } = renderApp(path);
  expect(container.querySelectorAll('main form')).toHaveLength(path === '/contact' || path.startsWith('/events/') ? 1 : 0);
});

it('takes a ground enquiry to WhatsApp and email, and does not claim it was booked', async () => {
  renderApp('/contact?about=ground');
  expect(screen.getByRole('radio', { name: /book a ground/i })).toBeChecked();
  await userEvent.type(screen.getByLabelText(/your name/i), 'Test Person');
  await userEvent.type(screen.getByLabelText(/mobile/i), '9876543210');
  await userEvent.selectOptions(screen.getByLabelText('Sport'), 'Cricket');
  fireEvent.change(screen.getByLabelText(/preferred day/i), { target: { value: '2030-01-05' } });
  await userEvent.selectOptions(screen.getByLabelText(/time of day/i), 'Evening');
  const sheet = screen.getByRole('group', { name: 'Your message' });
  ['booking a ground', 'Test Person', 'Cricket', '2030-01-05', 'Evening'].forEach((text) => expect(sheet).toHaveTextContent(text));
  const sent = decodeURIComponent(whatsapp().getAttribute('href')!);
  expect(sent).toContain('Sport: Cricket\nPreferred day: 2030-01-05\nTime of day: Evening');
  expect(decodeURIComponent(screen.getByRole('link', { name: 'Send by email' }).getAttribute('href')!)).toContain('Test Person');
  await userEvent.click(whatsapp());
  expect(screen.getByRole('status')).toHaveTextContent(/only after you press send/i);
  expect(screen.getByText(/enquiry, not a booking/i)).toBeInTheDocument();
});

it('stops an incomplete message at the field and clears the error once it is right', async () => {
  renderApp('/contact?about=education');
  expect(fireEvent.click(whatsapp())).toBe(false);
  const place = screen.getByLabelText(/village or city/i);
  expect(await screen.findByText('Enter your village or city')).toBeInTheDocument();
  expect(place).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByLabelText(/mobile/i)).toHaveAccessibleDescription(/10-digit/i);
  await waitFor(() => expect(screen.getByLabelText(/your name/i)).toHaveFocus());
  await userEvent.type(place, 'Saha');
  expect(place).toHaveAttribute('aria-invalid', 'false');
});
it('is for contact only: entries are made on the page of the event', () => {
  renderApp('/contact?about=cricket');
  expect(screen.queryByRole('radio', { name: /enter/i })).not.toBeInTheDocument();
  expect(screen.getByRole('radio', { name: /something else/i })).toBeChecked();
});

it('keeps what was typed when the subject changes', async () => {
  renderApp('/contact');
  await userEvent.type(screen.getByLabelText(/your name/i), 'Test Person');
  for (const { label } of topics) await userEvent.click(screen.getByRole('radio', { name: new RegExp(label, 'i') }));
  expect(screen.getByLabelText(/your name/i)).toHaveValue('Test Person');
});
