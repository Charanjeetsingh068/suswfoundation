import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { afterAll, describe, expect, it, vi } from 'vitest';
import { allPaths } from './data/seo';
import { renderApp } from './test/renderApp';

// GSAP starts a timer that would outlive the test page and fail there.
const timers = vi.spyOn(globalThis, 'setInterval');
afterAll(() => timers.mock.results.forEach(({ value }) => clearInterval(value)));

describe.each([...allPaths.map(({ path }) => path), '/no-such-page'])('%s', (path) => {
  it('has one H1, no skipped headings and no accessibility faults', async () => {
    const { container } = renderApp(path);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    const levels = [...container.querySelectorAll('main h1, main h2, main h3, main h4')].map((h) => Number(h.tagName[1]));
    levels.reduce((before, level) => {
      expect(level - before).toBeLessThanOrEqual(1);
      return level;
    }, 0);
    expect(await axe(container, { iframes: false })).toHaveNoViolations();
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
it('glides to a part of the same page, but opens another page at once', async () => {
  const jump = vi.fn();
  Element.prototype.scrollIntoView = jump;
  const media = window.matchMedia;
  window.matchMedia = (() => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} })) as unknown as typeof window.matchMedia;
  renderApp('/services/#coaching'); // with the slash the server adds
  await waitFor(() => expect(jump).toHaveBeenLastCalledWith({ behavior: 'instant' }));
  await userEvent.click(within(screen.getByRole('navigation', { name: /services on this page/i })).getByRole('link', { name: /injury and medical help/i }));
  vi.mocked(window.scrollTo).mockClear();
  await waitFor(() => expect(vi.mocked(window.scrollTo).mock.calls.length).toBeGreaterThan(5));
  expect(jump).toHaveBeenCalledTimes(1);
  window.matchMedia = media;
});
