import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it('sends each kind of entry to the form on the page of its event', () => {
  renderApp('/register');
  const main = screen.getByRole('main');
  expect(screen.getByRole('link', { name: 'Enter as an athlete' })).toHaveAttribute('href', '/events/athletics-meet-ambala#entry');
  expect(screen.getByRole('link', { name: 'Enter a cricket team' })).toHaveAttribute('href', '/events/cricket-tournament-ambala#entry');
  expect(main).toHaveTextContent(/until then you are not registered/i);
});
