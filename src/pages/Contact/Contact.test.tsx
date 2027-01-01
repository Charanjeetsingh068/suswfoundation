import { fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { afterEach, expect, it, vi } from 'vitest';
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

it('takes a ground enquiry to WhatsApp, and does not claim it was booked', async () => {
  renderApp('/contact?about=ground');
  expect(subject()).toHaveDisplayValue('Book a ground');
  await userEvent.type(screen.getByLabelText(/your name/i), 'Test Person');
  await userEvent.type(screen.getByLabelText(/mobile/i), '9876543210');
  await userEvent.type(screen.getByLabelText(/^message/i), 'Cricket, on Sunday');
  expect(screen.queryByText('Test Person')).toBeNull(); // nothing repeats what is typed
  const sent = decodeURIComponent(whatsapp().getAttribute('href')!);
  expect(sent).toContain('I want to ask about booking a ground.\n\nName: Test Person\nMobile: 9876543210\n\nCricket, on Sunday\n\nSent from the page: Contact');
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

const fillIn = async () => {
  await userEvent.type(screen.getByLabelText(/your name/i), 'Test Person');
  await userEvent.type(screen.getByLabelText(/mobile/i), '9876543210');
};
const press = () => userEvent.click(screen.getByRole('button', { name: 'Send message' }));
afterEach(() => vi.unstubAllGlobals());

it('sends the form to our mailbox and says so only once the server agrees', async () => {
  let agree: (reply: unknown) => void = () => {};
  const post = vi.fn(() => new Promise((done) => { agree = done; }));
  vi.stubGlobal('fetch', post);
  renderApp('/contact?about=ground');
  await fillIn();
  await press();
  await waitFor(() => expect(post).toHaveBeenCalledOnce());
  const [address, { method, body }] = post.mock.calls[0] as unknown as [string, { method: string; body: string }];
  expect([address, method]).toEqual(['/send.php', 'POST']);
  expect(JSON.parse(body)).toEqual({ subject: 'Book a ground', name: 'Test Person', mobile: '9876543210', message: '', page: 'Contact', website: '' });
  expect(screen.getByRole('status')).not.toHaveTextContent(/is sent/i);
  await userEvent.click(screen.getByRole('button', { name: 'Sending…' }));
  expect(post).toHaveBeenCalledOnce(); // an impatient second press sends nothing twice
  agree({ ok: true, json: async () => ({ ok: true }) });
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Your message is sent.'));
  expect(screen.getByLabelText(/your name/i)).toHaveValue('');
});

it.each([
  ['the server refuses', async () => ({ ok: false, json: async () => ({ ok: false }) })],
  ['the answer is no answer', async () => ({ ok: true, json: async () => JSON.parse('<?php') })],
  ['there is no connection', async () => { throw new TypeError('offline'); }],
])('keeps what was typed and points to WhatsApp when %s', async (_, reply) => {
  vi.stubGlobal('fetch', vi.fn(reply));
  renderApp('/contact');
  await fillIn();
  await press();
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent(/was not sent.*WhatsApp/));
  expect(screen.getByLabelText(/your name/i)).toHaveValue('Test Person');
});

it('sends nothing while the form is incomplete', async () => {
  const post = vi.fn();
  vi.stubGlobal('fetch', post);
  renderApp('/contact');
  await press();
  expect(await screen.findByText('Enter your name')).toBeInTheDocument();
  await waitFor(() => expect(screen.getByLabelText(/your name/i)).toHaveFocus());
  expect(post).not.toHaveBeenCalled();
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
