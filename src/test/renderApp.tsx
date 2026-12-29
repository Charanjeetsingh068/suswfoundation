import { render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { eagerPages } from '../routes/eagerPages';

export const renderApp = (path = '/') =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[path]}>
        <App pages={eagerPages} />
      </MemoryRouter>
    </HelmetProvider>,
  );
