import { act } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import App from './App';
import { allPaths, render } from './entry-server';
import { eagerPages } from './routes/eagerPages';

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
