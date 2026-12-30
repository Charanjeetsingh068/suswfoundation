import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { aims } from '../../data/legacy';
import { deed } from '../../data/deed';
import { site } from '../../data/site';
import { team } from '../../data/team';
import { renderApp } from '../../test/renderApp';

it('shows all nine founders with photo and role', () => {
  renderApp('/about');
  expect(team).toHaveLength(9);
  team.forEach(({ name, role }) => {
    const card = screen.getByRole('img', { name }).closest('li')!;
    expect(within(card).getByText(role)).toBeInTheDocument();
  });
});

it('says who we are in one plain statement', () => {
  renderApp('/about');
  expect(screen.getByRole('region', { name: 'Who we are' })).toHaveTextContent(/public charitable trust, founded in Ambala in 2026 by nine people/i);
});
it('opens one aim at a time and shows the photograph that goes with it', async () => {
  const { container } = renderApp('/about');
  const button = (i: number) => screen.getByRole('button', { name: aims[i].title });
  expect(button(0)).toHaveAttribute('aria-expanded', 'true');
  await userEvent.click(button(2));
  expect(button(2)).toHaveAttribute('aria-expanded', 'true');
  expect(button(0)).toHaveAttribute('aria-expanded', 'false');
  expect(container.querySelectorAll('.goals__photo.is-shown')).toHaveLength(1);
  expect(container.querySelector('.goals__photo.is-shown img')).toHaveAttribute('src', aims[2].photo.src);
  expect(screen.getByRole('link', { name: 'Ask for help after an injury' })).toHaveAttribute('href', '/contact?about=support#form');
  aims.forEach(({ text }) => expect(screen.getByText(text)).toBeInTheDocument());
});
it('opens with the foundation itself, not with his portrait', () => {
  const { container } = renderApp('/about');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('A sports trust from Ambala');
  const picture = within(container.querySelector<HTMLElement>('.page-head__photo')!).getByRole('img');
  expect(picture).not.toHaveAccessibleName(/Udham Singh/);
});
it('keeps one small section for the man it is named after, with the credit of his portrait', () => {
  renderApp('/about');
  const part = within(screen.getByRole('region', { name: 'Whose name we carry' }));
  expect(part.getByRole('img', { name: /Udham Singh/ })).toBeInTheDocument();
  expect(part.getByText('Portrait made with AI')).toBeInTheDocument();
  // The last section before the closing call: the page is about the foundation.
  expect(screen.getAllByRole('heading', { level: 2 }).filter((h) => h.closest('main')).at(-2)).toHaveTextContent('Whose name we carry');
});
it('says who the nine are and how to reach them', () => {
  renderApp('/about');
  const part = within(screen.getByRole('heading', { name: 'The nine who started it' }).closest('section')!);
  expect(part.getByText(/six office holders and three executive members/i)).toBeInTheDocument();
  expect(part.getByRole('link', { name: 'Ask for help for a player' })).toHaveAttribute('href', '/contact?about=support#form');
  expect(part.getByRole('link', { name: 'Sponsor or support us' })).toHaveAttribute('href', '/contact?about=sponsor#form');
});
it('sets the trust out like its own letterhead: emblem, full name, four facts, and what the deed promises', () => {
  renderApp('/about');
  const part = within(screen.getByRole('region', { name: 'The trust on paper' }));
  expect(part.getByText(site.name)).toBeInTheDocument();
  expect(part.getAllByRole('term').map((el) => el.textContent)).toEqual(['Type', 'Regd. No.', 'Accounts', 'Office']);
  const sheet = document.querySelector('.deed__sheet')!;
  expect(sheet).toHaveAttribute('href', part.getByRole('link', { name: 'Read the trust deed' }).getAttribute('href'));
  expect(sheet.querySelector('img')).toHaveAttribute('src', deed.pages.src);
  expect(within(part.getByRole('list', { name: 'What the deed promises' })).getAllByRole('listitem')).toHaveLength(6);
});
