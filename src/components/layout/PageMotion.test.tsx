import { expect, it } from 'vitest';
import { allPaths } from '../../data/seo';
import { renderApp } from '../../test/renderApp';
import { effects } from './motionEffects';

it.each(allPaths.map(({ path }) => path))('every section on %s moves, using a known effect', (path) => {
  const { container } = renderApp(path);
  const names = [...container.querySelectorAll<HTMLElement>('[data-motion]')].map((el) => el.dataset.motion!);
  names.forEach((name) => expect(Object.keys(effects)).toContain(name));
  container.querySelectorAll('main .section, main .cta-band').forEach((section) => {
    expect(section.matches('[data-motion]') || section.querySelector('[data-motion], .has-motion'), section.outerHTML.slice(0, 200)).toBeTruthy();
  });
});
