import { readFileSync } from 'node:fs';
import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it('opens with a banner that has no logo and leads to both sports', () => {
  const { container } = renderApp('/');
  const hero = container.querySelector<HTMLElement>('.hero')!;
  expect(hero.querySelector('img')).toBeNull();
  expect(within(hero).getByRole('link', { name: 'Athletics' })).toHaveAttribute('href', '/athletics');
  expect(within(hero).getByRole('link', { name: 'Cricket' })).toHaveAttribute('href', '/cricket');
});

it('shows the key numbers from the event data', () => {
  renderApp('/');
  const facts = screen.getByRole('list', { name: /in numbers/i });
  expect(facts).toHaveTextContent('32teams');
  expect(facts).toHaveTextContent('₹36,000');
});

it('keeps every section straight: no slanted cuts or stripes', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  expect(css).not.toMatch(/polygon\(|\d+deg, var|^\s*rotate:|skew/m);
});
