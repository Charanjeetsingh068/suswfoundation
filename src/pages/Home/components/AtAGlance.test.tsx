import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import AtAGlance from './AtAGlance';

it('says who we are, then four plain facts, each with one icon and a way to more', () => {
  const { container } = render(<MemoryRouter><AtAGlance /></MemoryRouter>);
  expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['Athletics', 'Cricket', 'Education', 'Two sports']);
  expect(screen.getAllByRole('definition')).toHaveLength(4);
  expect(container.querySelectorAll('dt > a')).toHaveLength(4);
  expect(screen.getByRole('link', { name: 'Education' })).toHaveAttribute('href', '/services#education');
  expect(screen.getByRole('link', { name: 'About the foundation' })).toHaveAttribute('href', '/about');
  expect(container.querySelectorAll('dt > svg[aria-hidden="true"]')).toHaveLength(4);
});
