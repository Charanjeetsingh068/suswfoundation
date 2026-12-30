import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';
import FloatingActions from './FloatingActions';

const floating = (number: string) =>
  render(
    <MemoryRouter initialEntries={['/cricket']}>
      <FloatingActions number={number} />
    </MemoryRouter>,
  );

it('opens WhatsApp directly in one click', () => {
  floating('919999999999');
  const link = screen.getByRole('link', { name: /whatsapp/i });
  expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/919999999999\?text=.*cricket/i));
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
});
it('hides WhatsApp while there is no number', () => {
  floating('');
  expect(screen.queryByRole('link', { name: /whatsapp/i })).toBeNull();
});
it('offers back to top after a short scroll, so short pages get it too', async () => {
  floating('');
  expect(screen.queryByRole('button', { name: /back to top/i })).toBeNull();
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: 500, configurable: true });
    fireEvent.scroll(window);
  });
  await userEvent.click(screen.getByRole('button', { name: /back to top/i }));
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'auto' });
  Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
});
it('opens the mobile menu and closes it after choosing a page', async () => {
  renderApp('/');
  await userEvent.click(screen.getByRole('button', { name: /open menu/i }));
  const menu = screen.getByRole('dialog', { name: /menu/i });
  await userEvent.click(within(menu).getByRole('link', { name: 'Cricket' }));
  expect(screen.queryByRole('dialog', { name: /menu/i })).toBeNull();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/cricket tournaments/i);
});
it('shows the emblem alone as the home link, and makes it compact after scrolling', () => {
  renderApp('/');
  const header = screen.getByRole('banner');
  const home = within(header).getByRole('link', { name: /Shaheed Udham Singh Sports Welfare Foundation/i });
  expect(home).toHaveAttribute('href', '/');
  expect(home).toHaveTextContent('');
  expect(header).not.toHaveClass('site-header--compact');
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: 300, configurable: true });
    fireEvent.scroll(window);
  });
  expect(header).toHaveClass('site-header--compact');
  Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
});
it('offers a call beside WhatsApp in the phone bar, but not where an event has its own bar', () => {
  const { container, unmount } = floating('919999999999');
  expect(screen.getByRole('link', { name: 'Call us' })).toHaveAttribute('href', 'tel:+917009090997');
  expect(container.querySelector('.floating')).toHaveClass('floating--bar');
  unmount();
  const event = render(<MemoryRouter initialEntries={['/events/athletics-meet']}><FloatingActions number="919999999999" /></MemoryRouter>);
  expect(event.container.querySelector('.floating')).not.toHaveClass('floating--bar');
  expect(screen.queryByRole('link', { name: 'Call us' })).toBeNull();
});
