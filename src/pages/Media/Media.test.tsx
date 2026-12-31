import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { news } from '../../data/news';
import { renderApp } from '../../test/renderApp';
import FrontPage from './components/FrontPage';

const shown = () => within(screen.getByRole('list', { name: 'Stories' })).getAllByRole('listitem');

it('lays every story out over the pages, with its own picture and one link to read it', async () => {
  const { container } = renderApp('/media');
  for (let from = 0; from < news.length; from += 6) {
    if (from) await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    const part = news.slice(from, from + 6);
    expect(shown()).toHaveLength(part.length);
    shown().forEach((story, i) => {
      expect(within(story).getAllByRole('link')).toHaveLength(1);
      expect(within(story).getByRole('link', { name: part[i].title })).toHaveAttribute('href', `/news/${part[i].slug}`);
      expect(story.querySelector('img')).toHaveAttribute('src', part[i].photo.src);
      [part[i].category, part[i].excerpt, `${part[i].minutes} min read`].forEach((words) => expect(story).toHaveTextContent(words));
    });
  }
  expect(container.querySelectorAll('h1')).toHaveLength(1);
  expect(new Set(news.map(({ photo }) => photo.name)).size).toBe(news.length);
});

it('shows one subject at a time, with the number of stories on each button', async () => {
  renderApp('/media');
  const cricket = news.filter(({ category }) => category === 'Cricket');
  await userEvent.click(screen.getByRole('button', { name: `Cricket ${cricket.length}` }));
  expect(shown()).toHaveLength(cricket.length);
  await userEvent.click(screen.getByRole('button', { name: `All ${news.length}` }));
  expect(shown()).toHaveLength(Math.min(6, news.length));
});

it('has a button only for subjects with a story', () => {
  render(<MemoryRouter><FrontPage stories={news.filter(({ category }) => category !== 'Cricket')} /></MemoryRouter>);
  expect(screen.queryByRole('button', { name: /^Cricket/ })).toBeNull();
});

const many = Array.from({ length: 20 }, (_, i) => ({ ...news[i % news.length], slug: `story-${i}`, title: `Story ${i}` }));

it('turns pages when there are more than six stories, and starts reading at the first one', async () => {
  render(<MemoryRouter><FrontPage stories={many} /></MemoryRouter>);
  const pages = within(screen.getByRole('navigation', { name: 'Pages of stories' }));
  expect(shown()).toHaveLength(6);
  expect(pages.getByRole('button', { name: 'Previous page' })).toBeDisabled();
  await userEvent.click(pages.getByRole('button', { name: 'Next page' }));
  expect(pages.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Story 6' })).toHaveFocus();
  await userEvent.click(pages.getByRole('button', { name: 'Page 4' }));
  expect(shown()).toHaveLength(2);
  expect(pages.getByRole('button', { name: 'Next page' })).toBeDisabled();
});

it('goes back to the first page when another subject is picked', async () => {
  render(<MemoryRouter><FrontPage stories={many} /></MemoryRouter>);
  await userEvent.click(screen.getByRole('button', { name: 'Page 3' }));
  await userEvent.click(screen.getByRole('button', { name: /^Athletics/ }));
  const athletics = many.filter(({ category }) => category === 'Athletics');
  expect(shown()).toHaveLength(Math.min(6, athletics.length));
  expect(shown()[0]).toHaveTextContent(athletics[0].title);
});

it('has no page numbers while everything fits on one page', () => {
  render(<MemoryRouter><FrontPage stories={many.slice(0, 6)} /></MemoryRouter>);
  expect(screen.queryByRole('navigation', { name: 'Pages of stories' })).toBeNull();
});

it('has no accessibility problems', async () => {
  const { container } = renderApp('/media');
  expect(await axe(container)).toHaveNoViolations();
});
