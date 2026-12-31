import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { expect, it, vi } from 'vitest';
import { films, photos } from '../../data/gallery';
import { renderApp } from '../../test/renderApp';

const openers = () => screen.getAllByRole('button', { name: /^open photo/i });
const section = (title: string) => within(screen.getByRole('heading', { level: 2, name: title }).closest('section')!);

it('shows every photo once and filters them by album, with the number of photos on each button', async () => {
  renderApp('/gallery');
  expect(openers()).toHaveLength(photos.length);
  const athletics = photos.filter(({ album }) => album === 'Athletics').length;
  await userEvent.click(screen.getByRole('button', { name: `Athletics ${athletics}` }));
  expect(screen.getByRole('button', { name: `Athletics ${athletics}` })).toHaveAttribute('aria-pressed', 'true');
  expect(openers()).toHaveLength(athletics);
  expect(new Set(photos.map(({ name }) => name)).size).toBe(photos.length);
});

it('starts with the photos: one section for them, one for the films', () => {
  renderApp('/gallery');
  const titles = within(screen.getByRole('main')).getAllByRole('heading', { level: 2 }).map((title) => title.textContent);
  expect(titles.slice(0, 2)).toEqual(['Photo gallery', 'Short films']);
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

it('plays the film that is picked from the list', async () => {
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockReturnValue();
  renderApp('/gallery');
  const show = section('Short films');
  expect(show.getByRole('button', { name: `Play film: ${films[0].title}` })).toBeInTheDocument();
  await userEvent.click(show.getByRole('button', { name: new RegExp(`^${films[1].title}`) }));
  expect(show.getByRole('button', { name: new RegExp(`^${films[1].title}`) })).toHaveAttribute('aria-pressed', 'true');
  expect(document.querySelector('.cinema video')).toHaveAttribute('src', films[1].src);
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
