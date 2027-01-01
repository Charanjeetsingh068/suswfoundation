import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { photos } from '../../data/photos';
import Picture from './Picture';

it('offers the upright cut only when the box stands upright', () => {
  const { container, rerender } = render(<Picture photo={photos.longJump} />);
  expect(screen.getByRole('img')).toHaveAttribute('srcset', photos.longJump.srcSet);
  expect(container.querySelector('source')).toBeNull();
  rerender(<Picture photo={photos.longJump} tall={{ when: '(min-width: 640px)', sizes: '46vw' }} />);
  expect(container.querySelector('source')).toHaveAttribute('srcset', photos.longJump.tall);
  expect(container.querySelector('source')).toHaveAttribute('media', '(min-width: 640px)');
});
it('marks a sample and nothing else', () => {
  const { rerender } = render(<Picture photo={photos.hands} />);
  expect(screen.queryByText('Sample photo')).toBeNull();
  rerender(<Picture photo={{ ...photos.ball, sample: 'https://elements.envato.com/a-sample' }} />);
  expect(screen.getByText('Sample photo')).toBeInTheDocument();
});
