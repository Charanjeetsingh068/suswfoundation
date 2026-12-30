import { screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import { expect, it } from 'vitest';
import { events } from '../../data/events';
import { generalQuestions } from '../../data/services';
import { renderApp } from '../../test/renderApp';

it('holds every question of the site in one place, sorted by subject', () => {
  renderApp('/faq');
  const main = within(screen.getByRole('main'));
  [...generalQuestions, ...events.flatMap(({ questions }) => questions)].forEach(({ question }) => expect(main.getByText(question)).toBeInTheDocument());
  ['The foundation', 'Athletics', 'Cricket'].forEach((name) => expect(main.getByRole('heading', { name })).toBeInTheDocument());
});
it('is linked from Home and from the footer', () => {
  renderApp('/');
  expect(screen.getByRole('link', { name: 'All questions' })).toHaveAttribute('href', '/faq');
  expect(within(screen.getByRole('contentinfo')).getByRole('link', { name: 'Questions' })).toHaveAttribute('href', '/faq');
});
it('has no accessibility problems', async () => {
  const { container } = renderApp('/faq');
  expect(await axe(container)).toHaveNoViolations();
});
