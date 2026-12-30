import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { services } from '../../../data/services';
import { renderApp } from '../../../test/renderApp';

it('keeps the title, the index and the panels in one section', async () => {
  renderApp('/');
  const section = screen.getByRole('region', { name: 'Our services' });
  const index = within(section).getByRole('group', { name: /go to a service/i });
  const main = services.filter(({ onHome }) => onHome);
  expect(within(index).getAllByRole('button').map((button) => button.textContent)).toEqual(main.map(({ title }) => title));
  expect(within(index).getByRole('button', { name: main[0].title })).toHaveAttribute('aria-current', 'true');
  await userEvent.click(within(index).getByRole('button', { name: main[2].title }));
  expect(window.scrollTo).toHaveBeenCalled();
});

it('ends with the last service: no extra strip under it', () => {
  renderApp('/');
  expect(within(screen.getByRole('region', { name: 'Our services' })).queryByText(/we also work on/i)).toBeNull();
});
it('opens one service at a time on a phone, the first to begin with', async () => {
  renderApp('/');
  const section = within(screen.getByRole('region', { name: 'Our services' }));
  const [first, , third] = services.filter(({ onHome }) => onHome).map(({ title }) => section.getByRole('button', { name: `Show ${title}` }));
  expect(first).toHaveAttribute('aria-expanded', 'true');
  await userEvent.click(third);
  expect(third).toHaveAttribute('aria-expanded', 'true');
  expect(first).toHaveAttribute('aria-expanded', 'false');
});
