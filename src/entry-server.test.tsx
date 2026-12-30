import { act } from '@testing-library/react';
import { deed } from './data/deed';
import { hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, it, vi } from 'vitest';
import App from './App';
import { allPaths, render } from './entry-server';
import { eagerPages } from './routes/eagerPages';

afterEach(() => vi.unstubAllEnvs());

it.each(allPaths.map(({ path }) => path))('ready HTML for %s matches what the browser builds', async (path) => {
  const root = document.createElement('div');
  root.innerHTML = render(path).html;
  const problems: unknown[] = [];
  await act(async () => {
    hydrateRoot(
      root,
      <HelmetProvider>
        <MemoryRouter initialEntries={[path]}>
          <App pages={eagerPages} />
        </MemoryRouter>
      </HelmetProvider>,
      { onRecoverableError: (error) => problems.push(error) },
    );
  });
  expect(problems).toEqual([]);
});

it('links from the root of the domain by default', () => {
  expect(render('/').html).toContain('href="/about"');
});

it('keeps every link inside the folder the site is uploaded to', () => {
  vi.stubEnv('BASE_URL', '/susw/');
  const links = [...render('/about').html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)].map(([, href]) => href);
  expect(links).toContain('/susw/services');
  // The build itself puts the folder in front of the deed, as it does for pictures; a test run has no build.
  expect(links.filter((href) => !href.startsWith('/susw/') && href !== deed.file)).toEqual([]);
});
