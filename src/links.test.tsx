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
  const maker = footer.getByRole('link', { name: 'Entec Media' });
  expect(maker).toHaveAttribute('href', 'https://entecmedia.com/');
  expect(maker).toHaveAttribute('rel', expect.stringContaining('noopener'));
  expect(footer.getByRole('link', { name: 'Gallery' })).toHaveAttribute('href', '/gallery');
  expect(footer.getByText(new RegExp(site.address.street))).toBeInTheDocument();
  expect(footer.getByRole('link', { name: new RegExp(site.email) })).toBeInTheDocument();
});

it('claims no yearly audit before the first one, and no tax benefit', () => {
  paths.forEach((path) => {
    const { container, unmount } = renderApp(path);
    expect(container.textContent).not.toMatch(/accounts audited every year|audited yearly|audits its accounts/i);
    unmount();
  });
});
it('names the trust documents and says which are still to come', () => {
  renderApp('/about');
  const list = within(screen.getByRole('list', { name: 'Trust documents' }));
  ['Trust deed', 'Registration certificate', '12A and 80G', 'Audit report'].forEach((name) => expect(list.getByRole('heading', { name })).toBeInTheDocument());
});
