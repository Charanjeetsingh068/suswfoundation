import { waitFor } from '@testing-library/react';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';

it('keeps the right title when the address ends with a slash', async () => {
  renderApp('/cricket/');
  await waitFor(() => expect(document.title).toBe('Cricket Tournaments in Ambala | Shaheed Udham Singh Foundation'));
});
