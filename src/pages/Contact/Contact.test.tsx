import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { allPaths } from '../../data/seo';
import { places } from '../../data/site';
import { topics } from '../../data/topics';
import { renderApp } from '../../test/renderApp';

const whatsapp = () => screen.getByRole('link', { name: 'Send on WhatsApp' });
const subject = () => screen.getByRole('combobox', { name: 'What is it about?' });

it('gives one-tap ways to call, message, write and visit', () => {
  renderApp('/contact');
  const ways = within(screen.getByRole('list', { name: /ways to reach us/i }));
  expect(ways.getByRole('link', { name: /call/i })).toHaveAttribute('href', 'tel:+91-7009090997');
  expect(ways.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/917009090997/));
  expect(ways.getByRole('link', { name: /email/i })).toHaveAttribute('href', expect.stringMatching(/^mailto:/));
});

const withForm = (path: string) => ['/contact', '/register', '/get-involved'].includes(path);
it.each(allPaths.map(({ path }) => path))('%s has a form only where there is something to send', (path) => {
  const { container } = renderApp(path);
  expect(container.querySelectorAll('main form')).toHaveLength(withForm(path) ? 1 : 0);
});

it('offers every subject in one list and asks nothing more than a name and a number', async () => {
  renderApp('/contact');
  expect(within(subject()).getAllByRole('option').map((option) => option.textContent)).toEqual(topics.map(({ label }) => label));
  for (const { label } of topics) {
    await userEvent.selectOptions(subject(), label);
    expect(within(screen.getByRole('form')).getAllByRole('textbox')).toHaveLength(3); // name, mobile, message
  }
});

it('takes a ground enquiry to WhatsApp and email, and does not claim it was booked', async () => {
  renderApp('/contact?about=ground');
  expect(subject()).toHaveDisplayValue('Book a ground');
  await userEvent.type(screen.getByLabelText(/your name/i), 'Test Person');
  await userEvent.type(screen.getByLabelText(/mobile/i), '9876543210');
  await userEvent.type(screen.getByLabelText(/^message/i), 'Cricket, on Sunday');
  expect(screen.queryByText('Test Person')).toBeNull(); // nothing repeats what is typed
  const sent = decodeURIComponent(whatsapp().getAttribute('href')!);
  expect(sent).toContain('I want to ask about booking a ground.\n\nName: Test Person\nMobile: 9876543210\n\nCricket, on Sunday\n\nSent from the page: Contact');
  expect(decodeURIComponent(screen.getByRole('link', { name: 'Send by email' }).getAttribute('href')!)).toContain('Test Person');
  await userEvent.click(whatsapp());
  expect(screen.getByRole('status')).toHaveTextContent(/only after you press send/i);
  expect(screen.getByText(/enquiry, not a booking/i)).toBeInTheDocument();
});

it('stops an incomplete message at the field and clears the error once it is right', async () => {
  renderApp('/contact?about=education');
  expect(fireEvent.click(whatsapp())).toBe(false);
  const name = screen.getByLabelText(/your name/i);
  expect(await screen.findByText('Enter your name')).toBeInTheDocument();
  expect(name).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByLabelText(/mobile/i)).toHaveAccessibleDescription(/10-digit/i);
  await waitFor(() => expect(name).toHaveFocus()); // the first gap on the page
  await userEvent.type(name, 'Test Person');
  expect(name).toHaveAttribute('aria-invalid', 'false');
});

it('opens on a general question when the link names no known subject', () => {
  renderApp('/contact?about=nothing');
  expect(subject()).toHaveDisplayValue('General question');
});

it('keeps what was typed when the subject changes', async () => {
  renderApp('/contact');
  await userEvent.type(screen.getByLabelText(/your name/i), 'Test Person');
  for (const { label } of topics) await userEvent.selectOptions(subject(), label);
  expect(screen.getByLabelText(/your name/i)).toHaveValue('Test Person');
});

it('shows every place on a Google map at once, with the way there', () => {
  renderApp('/contact');
  places.forEach(({ name, address }) => {
    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    expect(screen.getAllByText(address).length).toBeGreaterThan(0);
  });
  expect(screen.getByTitle('Map: Our office')).toHaveAttribute('src', expect.stringMatching(/^https:\/\/www\.google\.com\/maps\?.*Saha.*output=embed/));
  expect(screen.getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/www\.google\.com\/maps\/dir\/\?api=1&destination=.*Saha/));
});

it('has no accessibility problems', async () => {
  const { container } = renderApp('/contact');
  expect(await axe(container, { iframes: false })).toHaveNoViolations();
});
