import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { team } from '../../data/team';
import { renderApp } from '../../test/renderApp';

it('shows all nine founders with photo and role', () => {
  renderApp('/about');
  expect(team).toHaveLength(9);
  team.forEach(({ name, role }) => {
    const card = screen.getByRole('img', { name }).closest('li')!;
    expect(within(card).getByText(role)).toBeInTheDocument();
  });
});
