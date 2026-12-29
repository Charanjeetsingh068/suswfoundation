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

it('holds every page, Register, phone and email', async () => {
  const menu = within(await openMenu());
  for (const { label, to } of mainNav) expect(menu.getByRole('link', { name: label })).toHaveAttribute('href', to);
  expect(menu.getByRole('link', { name: 'Register' })).toHaveAttribute('href', '/register');
  expect(menu.getByRole('link', { name: /7009090997/ })).toHaveAttribute('href', 'tel:+917009090997');
  expect(menu.getByRole('link', { name: /@/ })).toHaveAttribute('href', expect.stringContaining('mailto:'));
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
