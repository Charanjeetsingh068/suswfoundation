import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it.each(['/', '/about', '/athletics', '/cricket', '/events', '/register', '/faq', '/services', '/get-involved', '/media', '/gallery', '/contact'])(
  '%s opens with a photograph or a film, not only text',
  (path) => {
    const { container } = renderApp(path);
    expect(container.querySelector('main .hero svg, main .page-head__art img, main .page-head__photo img')).not.toBeNull();
  },
);
