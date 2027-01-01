import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { offers } from '../../data/offers';
import { topics } from '../../data/topics';
import { renderApp } from '../../test/renderApp';

const ways = () => within(screen.getByRole('group', { name: 'How would you like to help?' }));
const whatsapp = () => screen.getByRole('link', { name: 'Send on WhatsApp' });

it('shows a photograph for each way to help, and one beside the form', async () => {
  const { container } = renderApp('/get-involved');
  for (const { label, beside } of offers) {
    await userEvent.click(ways().getByRole('button', { name: new RegExp(label) }));
    expect(container.querySelector('.form-split__photo')).toContainElement(screen.getByRole('img', { name: beside.alt }));
  }
});

it('needs only a name and a number, and keeps them when the choice changes', async () => {
  renderApp('/get-involved');
  expect(fireEvent.click(whatsapp())).toBe(false);
  expect(await screen.findByText('Enter your name')).toBeInTheDocument();
  await userEvent.type(screen.getByLabelText('Your name'), 'Test Person');
  await userEvent.type(screen.getByLabelText('Mobile number'), '9876543210');
  await userEvent.click(ways().getByRole('button', { name: /help a player/i }));
  expect(screen.queryByText('Test Person')).toBeNull(); // no preview
  expect(decodeURIComponent(whatsapp().getAttribute('href')!)).toContain('I want to help a player.\n\nName: Test Person\nMobile: 9876543210');
  await userEvent.click(whatsapp());
  expect(screen.getByRole('status')).toHaveTextContent(/only after you press send/i);
});

it('never speaks of giving kit', () => {
  expect(JSON.stringify([offers, topics].map((list) => list.map((one) => ({ ...one, photo: '', beside: '' }))))).not.toMatch(/\bkit\b/i);
});

it('keeps the photograph and the list of the form on the same choice', async () => {
  renderApp('/get-involved');
  await userEvent.selectOptions(screen.getByLabelText('What is it about?'), 'Help a player');
  expect(ways().getByRole('button', { pressed: true })).toHaveTextContent('Help a player');
  await userEvent.click(ways().getByRole('button', { name: /sponsor/i }));
  expect(screen.getByLabelText('What is it about?')).toHaveDisplayValue('Sponsor an event');
});

it('opens on the way named in the link', () => {
  renderApp('/get-involved?way=give#offer');
  expect(ways().getByRole('button', { pressed: true })).toHaveTextContent('Help a player');
});

it('asks for no money on the page', () => {
  renderApp('/get-involved');
  expect(screen.getByRole('main')).toHaveTextContent(/not a payment/i);
});

it('has no accessibility problems', async () => {
  const { container } = renderApp('/get-involved');
  expect(await axe(container)).toHaveNoViolations();
});
