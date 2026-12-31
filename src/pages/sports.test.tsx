import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { events } from '../data/events';
import { athleticsTerms, cricketTerms } from '../data/sports';
import { renderApp } from '../test/renderApp';

it.each(events.map((event) => [event.sport, event] as const))('/%s holds all there is to know: the day, what to bring, questions and how to read a result', (sport, event) => {
  renderApp(`/${sport}`);
  const main = screen.getByRole('main');
  event.order.forEach(({ title, text }) => {
    expect(within(main).getAllByRole('heading', { name: title }).length).toBeGreaterThan(0);
    expect(main).toHaveTextContent(text);
  });
  event.bring.forEach(({ title }) => expect(main).toHaveTextContent(title));
  event.questions.forEach(({ question }) => expect(main).toHaveTextContent(question));
  (sport === 'cricket' ? cricketTerms : athleticsTerms).forEach(([term]) => expect(within(main).getAllByText(term).length).toBeGreaterThan(0));
});
it('has no separate event or results pages that say the same again', () => {
  renderApp('/results');
  expect(screen.getByRole('heading', { level: 1, name: 'Out of bounds' })).toBeInTheDocument();
});
