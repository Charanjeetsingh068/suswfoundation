import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { blogs } from '../../data/blogs';
import { renderApp } from '../../test/renderApp';
import FrontPage from './components/FrontPage';

const shown = () => within(screen.getByRole('list', { name: 'Blogs' })).getAllByRole('listitem');

it('lays every story out over the pages, with its own picture and one link to read it', async () => {
  const { container } = renderApp('/blogs');
  for (let from = 0; from < blogs.length; from += 6) {
    if (from) await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    const part = blogs.slice(from, from + 6);
    expect(shown()).toHaveLength(part.length);
    shown().forEach((story, i) => {
      expect(within(story).getAllByRole('link')).toHaveLength(1);
      expect(within(story).getByRole('link', { name: part[i].title })).toHaveAttribute('href', `/blogs/${part[i].slug}`);
      expect(story.querySelector('img')).toHaveAttribute('src', part[i].photo.src);
      [part[i].category, part[i].excerpt, `${part[i].minutes} min read`].forEach((words) => expect(story).toHaveTextContent(words));
    });
  }
  expect(container.querySelectorAll('h1')).toHaveLength(1);
  expect(new Set(blogs.map(({ photo }) => photo.name)).size).toBe(blogs.length);
});

it('shows one subject at a time, with the number of stories on each button', async () => {
  renderApp('/blogs');
  const cricket = blogs.filter(({ category }) => category === 'Cricket');
  await userEvent.click(screen.getByRole('button', { name: `Cricket ${cricket.length}` }));
  expect(shown()).toHaveLength(cricket.length);
  await userEvent.click(screen.getByRole('button', { name: `All ${blogs.length}` }));
  expect(shown()).toHaveLength(Math.min(6, blogs.length));
});

it('has a button only for subjects with a story', () => {
  render(<MemoryRouter><FrontPage stories={blogs.filter(({ category }) => category !== 'Cricket')} /></MemoryRouter>);
  expect(screen.queryByRole('button', { name: /^Cricket/ })).toBeNull();
});

const many = Array.from({ length: 20 }, (_, i) => ({ ...blogs[i % blogs.length], slug: `story-${i}`, title: `Story ${i}` }));

it('turns pages when there are more than six stories, and starts reading at the first one', async () => {
  render(<MemoryRouter><FrontPage stories={many} /></MemoryRouter>);
  const pages = within(screen.getByRole('navigation', { name: 'Pages of blogs' }));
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
  expect(screen.queryByRole('navigation', { name: 'Pages of blogs' })).toBeNull();
});

it('has no accessibility problems', async () => {
  const { container } = renderApp('/blogs');
  expect(await axe(container)).toHaveNoViolations();
});

it('is called Blogs in the menu and on the page', () => {
  renderApp('/blogs');
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/blogs/i);
  screen.getAllByRole('link', { name: 'Blogs' }).forEach((link) => expect(link).toHaveAttribute('href', '/blogs'));
  expect(screen.queryByRole('link', { name: 'News' })).toBeNull();
});

it.each([['/media', /blogs/i], ['/news', /blogs/i], [`/news/${blogs[0].slug}`, blogs[0].title]])('the old address %s still leads to its page', (old, title) => {
  renderApp(old);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title);
});
