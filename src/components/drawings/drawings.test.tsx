import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it.each(['/', '/about', '/athletics', '/cricket', '/events', '/register', '/results', '/get-involved', '/media', '/contact'])(
  '%s opens with artwork, not only text',
  (path) => {
    const { container } = renderApp(path);
    expect(container.querySelector('main .hero svg, main .page-head__art svg, main .page-head__art img')).not.toBeNull();
  },
);
