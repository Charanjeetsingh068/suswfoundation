import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import Words from './Words';

it('splits a title into words that still read as one line', () => {
  render(<h2><Words>Two sprints and a jump</Words></h2>);
  expect(screen.getByRole('heading', { name: 'Two sprints and a jump' })).toBeInTheDocument();
  expect(document.querySelectorAll('.word')).toHaveLength(5);
});
