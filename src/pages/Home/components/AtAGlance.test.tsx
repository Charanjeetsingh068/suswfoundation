import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import AtAGlance from './AtAGlance';

it('states four plain facts, each with one icon and nothing extra to read', () => {
  const { container } = render(<AtAGlance />);
  expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(['Public charitable trust', 'Saha, Ambala', 'Boys and girls', 'Two sports']);
  expect(screen.getAllByRole('definition')).toHaveLength(4);
  expect(container.querySelectorAll('dt svg[aria-hidden="true"]')).toHaveLength(4);
});
