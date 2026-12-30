import { readFileSync } from 'node:fs';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { services } from '../../data/services';
import { team } from '../../data/team';
import { renderApp } from '../../test/renderApp';

it('opens with a banner that has no logo and has both sports right under it', () => {
  const { container } = renderApp('/');
  const hero = container.querySelector<HTMLElement>('.hero')!;
  expect(within(hero).queryByRole('img', { name: /emblem|foundation/i })).toBeNull();
  expect(within(hero).getByRole('button', { name: /play film/i })).toBeInTheDocument();
  const row = within(container.querySelector<HTMLElement>('.glance')!);
  expect(row.getByRole('link', { name: 'Athletics' })).toHaveAttribute('href', '/athletics');
  expect(row.getByRole('link', { name: 'Cricket' })).toHaveAttribute('href', '/cricket');
});

it('stays short: three questions, and a way to the rest and to the gallery', () => {
  const { container } = renderApp('/');
  expect(container.querySelectorAll('.faq details')).toHaveLength(3);
  expect(screen.getByRole('link', { name: 'All questions' })).toHaveAttribute('href', '/faq');
  expect(screen.getByRole('link', { name: 'Open the gallery' })).toHaveAttribute('href', '/gallery');
});

it('opens a gallery photo large with one tap', async () => {
  renderApp('/');
  await userEvent.click(screen.getAllByRole('button', { name: /open photo/i })[0]);
  expect(screen.getByRole('dialog', { name: 'Photo' })).toBeInTheDocument();
});

it('has a way in for people who want to help a player', () => {
  renderApp('/');
  const strip = within(screen.getByRole('region', { name: 'Support a player' }));
  expect(strip.getByRole('link', { name: 'How to support' })).toHaveAttribute('href', '/get-involved');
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

it('leaves the team to the About page', () => {
  renderApp('/');
  team.forEach(({ name }) => expect(screen.queryByText(name)).toBeNull());
});
it('shows no watermarked sample', () => {
  renderApp('/');
  expect(screen.queryByText('Sample photo')).toBeNull();
});
