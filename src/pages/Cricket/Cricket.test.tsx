import { screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { cricketOver } from '../../data/sports';
import { renderApp } from '../../test/renderApp';

it('opens with the film of an open ground', () => {
  renderApp('/cricket');
  expect(screen.getByRole('button', { name: /film: cricket on an open ground/i })).toBeInTheDocument();
});
it('keeps what a team needs before the games', () => {
  renderApp('/cricket');
  const titles = within(screen.getByRole('main')).getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
  expect(titles).toEqual(['Enter your team', 'Cricket in six balls', 'How a match day runs', 'What to bring', 'Before you enter', 'Reading a scorecard', 'Where eleven stand', 'Twenty-two yards', 'Call it in the air', 'Bring your eleven']);
});
it('says what the captain sends and leads to the form with cricket picked', () => {
  renderApp('/cricket');
  const list = screen.getByRole('list', { name: 'What the captain sends' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(4);
  expect(list).toHaveTextContent(/team name.*captain.*mobile number.*village or city/i);
  expect(screen.getByRole('link', { name: 'Enter your team' })).toHaveAttribute('href', '/register?for=cricket-tournament-ambala#entry');
});
it('explains the game in one over: six balls, each with its own picture', () => {
  renderApp('/cricket');
  const balls = within(screen.getByRole('region', { name: 'Cricket in six balls' })).getAllByRole('article');
  expect(cricketOver).toHaveLength(6);
  expect(balls).toHaveLength(6);
  balls.forEach((ball, i) => {
    expect(ball).toHaveTextContent(`Ball ${i + 1} of 6`);
    expect(ball).toHaveTextContent(cricketOver[i].big);
    expect(within(ball).getByRole('heading', { level: 3, name: cricketOver[i].title })).toBeInTheDocument();
    expect(ball).toHaveTextContent(cricketOver[i].text);
    expect(within(ball).getByRole('img').getAttribute('alt')).not.toBe('');
  });
});
it('never shows the same picture twice and is easy to use for everyone', async () => {
  const { container } = renderApp('/cricket');
  const files = [...container.querySelectorAll('main .picture img')].map((img) => img.getAttribute('src'));
  expect(files.length).toBeGreaterThanOrEqual(9);
  expect(new Set(files).size).toBe(files.length);
  expect(await axe(container)).toHaveNoViolations();
}, 20000);
