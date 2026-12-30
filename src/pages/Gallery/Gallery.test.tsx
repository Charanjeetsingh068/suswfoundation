import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { films, photos } from '../../data/gallery';
import { renderApp } from '../../test/renderApp';

const openers = () => screen.getAllByRole('button', { name: /^open photo/i });

it('shows every photo and filters them by album', async () => {
  renderApp('/gallery');
  expect(openers()).toHaveLength(photos.length);
  await userEvent.click(screen.getByRole('button', { name: 'Athletics' }));
  expect(screen.getByRole('button', { name: 'Athletics' })).toHaveAttribute('aria-pressed', 'true');
  expect(openers()).toHaveLength(photos.filter(({ album }) => album === 'Athletics').length);
  await userEvent.click(screen.getByRole('button', { name: 'Videos' }));
  expect(screen.queryByRole('button', { name: /^open photo/i })).toBeNull();
  films.forEach(({ title }) => expect(screen.getByRole('button', { name: `Play film: ${title}` })).toBeInTheDocument());
});

it('opens a photo large and moves with the buttons, the arrow keys and a swipe', async () => {
  renderApp('/gallery');
  await userEvent.click(openers()[0]);
  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByRole('img', { name: photos[0].alt })).toBeInTheDocument();
  await userEvent.click(within(dialog).getByRole('button', { name: /next/i }));
  expect(within(dialog).getByRole('img', { name: photos[1].alt })).toBeInTheDocument();
  fireEvent.keyDown(dialog, { key: 'ArrowRight' });
  expect(within(dialog).getByRole('img', { name: photos[2].alt })).toBeInTheDocument();
  const figure = dialog.querySelector('figure')!;
  fireEvent.touchStart(figure, { changedTouches: [{ clientX: 20 }] });
  fireEvent.touchEnd(figure, { changedTouches: [{ clientX: 200 }] });
  expect(within(dialog).getByRole('img', { name: photos[1].alt })).toBeInTheDocument();
  await userEvent.click(within(dialog).getByRole('button', { name: /close/i }));
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('says openly which photos are samples', () => {
  const { container } = renderApp('/gallery');
  const samples = photos.filter(({ sample }) => sample).length;
  expect(within(container.querySelector<HTMLElement>('.wall')!).queryAllByText('Sample photo')).toHaveLength(samples);
});

it('has no accessibility problems', async () => {
  const { container } = renderApp('/gallery');
  expect(await axe(container)).toHaveNoViolations();
});
