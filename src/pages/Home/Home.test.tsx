import { readFileSync } from 'node:fs';
import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { services } from '../../data/services';
import { renderApp } from '../../test/renderApp';

it('opens with a banner that has no logo and leads to both sports', () => {
  const { container } = renderApp('/');
  const hero = container.querySelector<HTMLElement>('.hero')!;
  expect(hero.querySelector('img')).toBeNull();
  expect(within(hero).getByRole('link', { name: 'Athletics' })).toHaveAttribute('href', '/athletics');
  expect(within(hero).getByRole('link', { name: 'Cricket' })).toHaveAttribute('href', '/cricket');
});

it('leads with the services and links each one to its details', () => {
  renderApp('/');
  const list = within(screen.getByRole('list', { name: /our services/i }));
  services.filter(({ onHome }) => onHome).forEach(({ slug, title }) => {
    expect(list.getByRole('heading', { name: title })).toBeInTheDocument();
    expect(list.getByRole('link', { name: new RegExp(title, 'i') })).toHaveAttribute('href', `/services#${slug}`);
  });
});

it('keeps every section straight: no slanted cuts or stripes', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  expect(css).not.toMatch(/polygon\(|\d+deg, var|^\s*rotate:|skew/m);
});
