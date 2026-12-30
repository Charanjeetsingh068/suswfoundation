import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { events } from '../../data/events';
import { renderApp } from '../../test/renderApp';

it('gives every event a photograph, who can enter, the place, its sport page and a way to enter', () => {
  renderApp('/events');
  const list = within(screen.getByRole('list', { name: 'Our events' }));
  events.forEach(({ name, sport, venue, enterAs }) => {
    const panel = list.getByRole('heading', { name }).closest('li')!;
    expect(panel.querySelector('img')).not.toBeNull();
    expect(panel).toHaveTextContent(venue);
    expect(panel).toHaveTextContent(enterAs);
    expect(within(panel).getByRole('link', { name: /how .* runs/i })).toHaveAttribute('href', `/${sport}`);
    expect(within(panel).getByRole('link', { name: /enter/i })).toHaveAttribute('href', `/contact?about=${sport}#form`);
  });
});
it('sends the question about the next date to WhatsApp', () => {
  renderApp('/events');
  expect(within(screen.getByRole('main')).getByRole('link', { name: 'Ask on WhatsApp' })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me/));
});
