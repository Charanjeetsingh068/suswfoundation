import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import { groundFilm } from '../../data/gallery';
import GroundFilm from './GroundFilm';

it('shows a still first and downloads the film only when it is played', async () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
  const { container } = render(<GroundFilm film={groundFilm} auto />);
  expect(screen.getByRole('img', { name: groundFilm.poster.alt })).toBeInTheDocument();
  // Reduced motion is on in tests, so it does not start by itself.
  expect(container.querySelector('video')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: /play film/i }));
  expect(container.querySelector('video')).toHaveAttribute('src', groundFilm.src);
  expect(play).toHaveBeenCalled();
});
