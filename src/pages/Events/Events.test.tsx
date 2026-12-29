import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it('filters by sport and status, and says when nothing matches', async () => {
  renderApp('/events');
  expect(screen.getByRole('link', { name: /athletics meet/i })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Cricket' }));
  expect(screen.queryByRole('link', { name: /athletics meet/i })).toBeNull();
  expect(screen.getByRole('link', { name: /1st cricket tournament/i })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Completed' }));
  expect(screen.getByText(/no completed cricket events/i)).toBeInTheDocument();
});
