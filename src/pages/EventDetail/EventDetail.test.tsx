import { render, screen, within } from '@testing-library/react';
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
it('has no form of its own: every way in leads to Register with this event chosen', () => {
  renderApp(`/events/${cup.slug}`);
  const main = within(screen.getByRole('main'));
  expect(main.queryByRole('form')).toBeNull();
  ['Enter this event', cup.enterLabel].forEach((name) => expect(main.getByRole('link', { name })).toHaveAttribute('href', `/register?for=${cup.slug}#entry`));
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
