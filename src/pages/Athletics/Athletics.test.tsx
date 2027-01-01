import { screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { eventsBySport } from '../../data/events';
import { athleticsGuide } from '../../data/sports';
import { renderApp } from '../../test/renderApp';

const [event] = eventsBySport('athletics');

it('shows the three events first, each with its own picture, how it works and how it is won', () => {
  renderApp('/athletics');
  const rows = within(screen.getByRole('region', { name: 'Three events' })).getAllByRole('article');
  expect(rows).toHaveLength(event.disciplines.length);
  rows.forEach((row, i) => {
    const { title, text, rows: facts } = athleticsGuide[i];
    expect(within(row).getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
    expect(row).toHaveTextContent(text);
    facts.forEach(([, value]) => expect(row).toHaveTextContent(value));
    expect(within(row).getByRole('img').getAttribute('alt')).not.toBe('');
  });
  expect(screen.getByRole('link', { name: 'Enter these events' })).toHaveAttribute('href', '/register?for=athletics-meet-ambala#entry');
});
it('keeps what you need to know before the games', () => {
  renderApp('/athletics');
  const titles = within(screen.getByRole('main')).getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
  expect(titles).toEqual(['Three events', 'How far is it?', 'Pick your age group', 'How a meet runs', 'What to bring', 'Before you enter', 'Reading a race result', 'Race the record', 'Practise your start', 'Find your lane']);
});
it('names every age group and never shows the same picture twice', async () => {
  const { container } = renderApp('/athletics');
  event.ageGroups.forEach((group) => expect(screen.getByRole('list', { name: 'Age groups' })).toHaveTextContent(group));
  const files = [...container.querySelectorAll('main .picture img')].map((img) => img.getAttribute('src'));
  expect(files.length).toBeGreaterThanOrEqual(7);
  expect(new Set(files).size).toBe(files.length);
  expect(await axe(container)).toHaveNoViolations();
}, 20000);
