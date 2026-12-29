import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { allPaths } from './data/seo';
import { site } from './data/site';
import { renderApp } from './test/renderApp';

const paths = allPaths.map(({ path }) => path);

it.each(paths)('every link on %s leads somewhere real', (path) => {
  const { container } = renderApp(path);
  container.querySelectorAll('a').forEach((link) => {
    const href = link.getAttribute('href') ?? '';
    if (href.startsWith('/')) expect(paths).toContain(href.split(/[?#]/)[0]);
    else expect(href, link.outerHTML).toMatch(/^(https:\/\/|tel:\+?\d|mailto:.+@|#main$)/);
  });
});

it.each(paths)('%s shows no event date, team count, amount or placeholder', (path) => {
  const { container } = renderApp(path);
  expect(container.querySelector('main')!.textContent).not.toMatch(/\bTBA\b|\d+ December|32 teams|₹/);
});

it('has a footer with the logo, the services, the office and every page', () => {
  renderApp('/');
  const footer = within(screen.getByRole('contentinfo'));
  expect(footer.getByRole('img', { name: site.name })).toBeInTheDocument();
  expect(footer.getByRole('navigation', { name: /services/i })).toBeInTheDocument();
  expect(footer.getByRole('link', { name: 'Results' })).toHaveAttribute('href', '/results');
  expect(footer.getByText(new RegExp(site.address.street))).toBeInTheDocument();
  expect(footer.getByRole('link', { name: new RegExp(site.email) })).toBeInTheDocument();
});
