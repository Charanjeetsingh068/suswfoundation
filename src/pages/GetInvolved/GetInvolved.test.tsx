import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { packages } from '../../data/sponsors';
import { renderApp } from '../../test/renderApp';

it('shows on the ground where each sponsor name goes', async () => {
  const { container } = renderApp('/get-involved');
  for (const { name, placement } of packages) {
    await userEvent.click(screen.getByRole('button', { name: new RegExp(`^${name}`) }));
    expect(container.querySelectorAll('.places-map .is-on')).toHaveLength(1);
    expect(screen.getByRole('button', { pressed: true })).toHaveTextContent(placement);
  }
});
