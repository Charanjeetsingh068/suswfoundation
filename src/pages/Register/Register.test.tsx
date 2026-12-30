import { screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it('sends each kind of entry to the one form on the Contact page, with its subject picked', () => {
  renderApp('/register');
  const main = screen.getByRole('main');
  expect(screen.getByRole('link', { name: 'Enter as an athlete' })).toHaveAttribute('href', '/contact?about=athletics#form');
  expect(screen.getByRole('link', { name: 'Enter a cricket team' })).toHaveAttribute('href', '/contact?about=cricket#form');
  expect(main).toHaveTextContent(/until then you are not registered/i);
});
