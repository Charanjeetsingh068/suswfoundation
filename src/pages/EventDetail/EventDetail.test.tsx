import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { eventBySlug, events } from '../../data/events';
import { allPaths } from '../../data/seo';
import { renderApp } from '../../test/renderApp';
import type { SportEvent } from '../../types';
import EventView from './EventView';

const meet = eventBySlug('athletics-meet-ambala')!;
const cup = eventBySlug('cricket-tournament-ambala')!;
const show = (event: SportEvent) => render(<HelmetProvider><MemoryRouter><EventView event={event} /></MemoryRouter></HelmetProvider>);
const go = () => within(screen.getByRole('form')).getByRole('link', { name: 'Send on WhatsApp' });
const slip = () => screen.getByRole('group', { name: 'Your entry slip' });

it.each(events)('has a page of its own for $name, made from the data', async (event) => {
  const { container } = renderApp(`/events/${event.slug}`);
  expect(allPaths.map(({ path }) => path)).toContain(`/events/${event.slug}`);
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(event.name);
  expect(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link', { name: 'Events' })).toHaveAttribute('href', '/events');
  event.order.forEach(({ title, text }) => { expect(main.getByRole('heading', { name: title })).toBeInTheDocument(); expect(main.getByText(text)).toBeInTheDocument(); });
  event.bring.forEach(({ title, text }) => { expect(main.getByRole('heading', { name: title })).toBeInTheDocument(); expect(main.getByText(text)).toBeInTheDocument(); });
  event.questions.forEach(({ question }) => expect(main.getByText(question)).toBeInTheDocument());
  events.filter((other) => other !== event).forEach(({ name }) => expect(main.getByRole('heading', { name })).toBeInTheDocument());
  expect(await axe(container)).toHaveNoViolations();
});
it('shows the not found page for an event that does not exist', () => {
  renderApp('/events/no-such-event');
  expect(screen.queryByRole('form')).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
});
it('takes the whole athletics entry on its own page, slip and all', async () => {
  renderApp(`/events/${meet.slug}`);
  expect(slip()).not.toHaveTextContent('Girls');
  expect(screen.getByText('6 left to fill in')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('radio', { name: 'Under 14' }));
  await userEvent.click(screen.getByRole('radio', { name: 'Girls' }));
  await userEvent.click(screen.getByRole('checkbox', { name: 'Long jump' }));
  await userEvent.click(screen.getByRole('checkbox', { name: '100 m' }));
  await userEvent.type(screen.getByLabelText(/village or city/i), 'Saha');
  await userEvent.type(screen.getByLabelText('Your name'), 'Test Person');
  await userEvent.type(screen.getByLabelText('Mobile number'), '9876543210');
  ['Under 14', 'Girls', '100 m, Long jump', 'Saha', 'Test Person'].forEach((text) => expect(slip()).toHaveTextContent(text));
  expect(screen.getByText(/all filled in/i)).toBeInTheDocument();
  const sent = decodeURIComponent(go().getAttribute('href')!);
  expect(sent).toContain(`I want to enter the ${meet.name}.`);
  expect(sent).toContain('Age group: Under 14\nBoys or girls: Girls\nEvents: 100 m, Long jump\nVillage or city: Saha');
  await userEvent.click(go());
  expect(screen.getByText(/only after you press send/i)).toBeInTheDocument();
});
it('stops an entry with gaps, says what is missing and goes to the first one', async () => {
  renderApp(`/events/${meet.slug}`);
  expect(fireEvent.click(go())).toBe(false);
  expect(await screen.findByText('Choose an age group')).toBeInTheDocument();
  expect(screen.getByText('Choose at least one event')).toBeInTheDocument();
  expect(screen.getByText('Enter a 10-digit mobile number')).toBeInTheDocument();
  await waitFor(() => expect(screen.getByRole('radio', { name: 'Under 12' })).toHaveFocus());
  await userEvent.click(screen.getByRole('radio', { name: 'Under 12' }));
  await waitFor(() => expect(screen.queryByText('Choose an age group')).not.toBeInTheDocument());
});
it('enters a cricket team without the two optional answers, and sends them when given', async () => {
  renderApp(`/events/${cup.slug}`);
  await userEvent.type(screen.getByLabelText('Team name'), 'Saha XI');
  await userEvent.type(screen.getByLabelText(/village or city/i), 'Saha');
  await userEvent.type(screen.getByLabelText('Captain’s name'), 'Test Person');
  await userEvent.type(screen.getByLabelText('Mobile number'), '9876543210');
  expect(screen.getByText(/all filled in/i)).toBeInTheDocument();
  expect(decodeURIComponent(go().getAttribute('href')!)).not.toContain('Kind of team');
  await userEvent.click(screen.getByRole('radio', { name: 'School' }));
  expect(decodeURIComponent(go().getAttribute('href')!)).toContain('Kind of team: School');
});
it('has nothing to tick that leads nowhere: the list can be sent on WhatsApp instead', () => {
  renderApp(`/events/${meet.slug}`);
  const list = screen.getByRole('heading', { name: 'What to bring' }).closest('section')!;
  expect(within(list).queryByRole('checkbox')).not.toBeInTheDocument();
  const sent = decodeURIComponent(within(list).getByRole('link', { name: 'Send this list on WhatsApp' }).getAttribute('href')!);
  expect(sent).toMatch(/^https:\/\/wa\.me\/\?text=/);
  meet.bring.forEach(({ title }, i) => expect(sent).toContain(`${i + 1}. ${title}`));
});
it('takes no entries once the event is over', () => {
  show({ ...meet, status: 'completed' });
  expect(screen.getByText(/this event is over/i)).toBeInTheDocument();
  expect(screen.queryByRole('form')).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Enter this event' })).not.toBeInTheDocument();
});
