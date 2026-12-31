import { expect, it, vi } from 'vitest';
import { effects } from './motionEffects';

it('lets the fielders run out of the huddle once, when the field is reached', () => {
  const field = document.createElement('div');
  const to = vi.fn();
  effects.spread({ to } as never, [], field);
  expect(field).toHaveClass('is-huddled');
  to.mock.calls[0][1].scrollTrigger.onEnter();
  expect(field).not.toHaveClass('is-huddled');
});
