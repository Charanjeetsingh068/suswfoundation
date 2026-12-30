import { fireEvent, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';
import { mainNav } from './nav';

const openMenu = async () => {
  renderApp('/cricket');
  await userEvent.click(screen.getByRole('button', { name: /open menu/i }));
  return screen.getByRole('dialog', { name: /menu/i });
};

it('holds every page and Register, and leaves phone and email to the bar and the footer', async () => {
  const menu = within(await openMenu());
  for (const { label, to } of mainNav) expect(menu.getByRole('link', { name: label })).toHaveAttribute('href', to);
  expect(menu.getByRole('link', { name: 'Register' })).toHaveAttribute('href', '/register');
  expect(menu.queryByRole('link', { name: /7009090997|@/ })).toBeNull();
});
it('marks the page you are on', async () => {
  const menu = within(await openMenu());
  expect(menu.getByRole('link', { name: 'Cricket' })).toHaveAttribute('aria-current', 'page');
});
it('closes from its button and from a tap outside, but not from a tap inside', async () => {
  const menu = await openMenu();
  fireEvent.click(within(menu).getByRole('navigation'));
  expect(menu).toHaveAttribute('open');
  fireEvent.click(menu);
  expect(menu).not.toHaveAttribute('open');
  await userEvent.click(screen.getByRole('button', { name: /open menu/i }));
  await userEvent.click(within(menu).getByRole('button', { name: /close menu/i }));
  expect(menu).not.toHaveAttribute('open');
});
it('starts with Home', async () => {
  const menu = within(await openMenu());
  expect(menu.getAllByRole('link')[0]).toHaveTextContent('Home');
  expect(menu.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
});
it('is pushed back to its side by a swipe, but not by scrolling the list', async () => {
  const menu = await openMenu();
  const swipe = (x: number, y: number) => {
    fireEvent.touchStart(menu, { touches: [{ clientX: 100, clientY: 100 }] });
    fireEvent.touchEnd(menu, { changedTouches: [{ clientX: 100 + x, clientY: 100 + y }] });
  };
  swipe(80, 200);
  swipe(-90, 0);
  expect(menu).toHaveAttribute('open');
  swipe(90, 10);
  expect(menu).not.toHaveAttribute('open');
});
