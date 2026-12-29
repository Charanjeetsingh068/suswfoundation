import { screen, waitFor } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { allPaths } from './data/seo';
import { renderApp } from './test/renderApp';

describe.each([...allPaths.map(({ path }) => path), '/no-such-page'])('%s', (path) => {
  it('has one H1, no skipped headings and no accessibility faults', async () => {
    const { container } = renderApp(path);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const levels = [...container.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => Number(h.tagName[1]));
    levels.reduce((before, level) => {
      expect(level - before).toBeLessThanOrEqual(1);
      return level;
    }, 0);
    expect(await axe(container)).toHaveNoViolations();
    await waitFor(() => expect(document.title).not.toBe(''));
  });
});

it('shows the not-found page for an unknown event', () => {
  renderApp('/events/unknown');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/out of bounds/i);
});
it('never shows the private parts of the deed', () => {
  const { container } = renderApp('/about');
  expect(container.textContent).not.toMatch(/\d{4}-\d{4}-\d{4}|aadhaar/i);
});
