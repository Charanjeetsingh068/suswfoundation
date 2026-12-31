import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { events } from '../../data/events';
import { renderApp } from '../../test/renderApp';
import type { SportEvent } from '../../types';
import AskNext from './components/AskNext';
import EventList from './components/EventList';

const show = (list: SportEvent[]) => render(<MemoryRouter><EventList events={list} /></MemoryRouter>);
const [meet, cup] = events;
const third = { ...meet, slug: 'third-meet', name: 'Third Meet' };

it('gives every event a ticket with a photograph, the place, who can enter, its own page and a way to enter', () => {
  renderApp('/events');
  const list = within(screen.getByRole('list', { name: 'Our events' }));
  events.forEach(({ name, slug, venue }) => {
    const ticket = list.getByRole('heading', { name }).closest('li')!;
    expect(ticket.querySelector('img')).not.toBeNull();
    expect(ticket).toHaveTextContent(venue);
    expect(within(ticket).getByRole('link', { name: new RegExp(`^See the event.*${name}`) })).toHaveAttribute('href', `/events/${slug}`);
    expect(within(ticket).getByRole('link', { name: /^enter/i })).toHaveAttribute('href', `/events/${slug}#entry`);
  });
});
it('has no filter for two events, and one that works once there are more', async () => {
  const { unmount } = show([meet, cup]);
  expect(screen.queryByRole('group', { name: /show/i })).not.toBeInTheDocument();
  unmount();
  show([meet, cup, third]);
  const cricket = screen.getByRole('button', { name: 'Cricket 1' });
  await userEvent.click(cricket);
  expect(cricket).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([cup.name]);
  await userEvent.click(screen.getByRole('button', { name: 'All 3' }));
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
});
it('says so when nothing is open, and sends finished events to their results', () => {
  show([{ ...meet, status: 'completed' }]);
  expect(screen.getByText(/no event is open/i)).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /^enter/i })).not.toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'Finished events' })).getByRole('link', { name: meet.name })).toHaveAttribute('href', `/events/${meet.slug}`);
});
it('marks an event that is on now, and shows a date only when there is one', () => {
  show([{ ...meet, status: 'ongoing' }, { ...cup, isoDate: '2999-01-05' }]);
  expect(screen.getByText('On now')).toBeInTheDocument();
  expect(screen.getByText(/5 January 2999/)).toBeInTheDocument();
  expect(screen.getAllByText(/we send you the date/i)).toHaveLength(1);
});
it('writes the question about the next date for the chosen event', async () => {
  render(<MemoryRouter><AskNext events={events} /></MemoryRouter>);
  const ask = () => decodeURIComponent(screen.getByRole('link', { name: 'Ask on WhatsApp' }).getAttribute('href')!);
  expect(ask()).toMatch(/^https:\/\/wa\.me/);
  await userEvent.click(screen.getByRole('radio', { name: cup.name }));
  expect(ask()).toContain(cup.name);
  expect(screen.getByRole('group', { name: 'Your message' })).toHaveTextContent(cup.name);
});
it('has no accessibility errors', async () => {
  const { container } = renderApp('/events');
  expect(await axe(container)).toHaveNoViolations();
});
