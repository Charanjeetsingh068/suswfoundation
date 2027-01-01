import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';
import { expect, it, vi } from 'vitest';
import { blogs } from '../../data/blogs';
import { renderApp } from '../../test/renderApp';

const story = blogs.find(({ slug }) => slug === 'how-a-100-metre-race-starts')!;
const open = (slug = story.slug) => renderApp(`/blogs/${slug}`);

it.each(blogs.map(({ slug }) => slug))('%s shows its title, all of its text and what to read next', (slug) => {
  const item = blogs.find((one) => one.slug === slug)!;
  const { container } = open(slug);
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  expect(screen.getByRole('heading', { level: 1, name: item.title })).toBeInTheDocument();
  const article = container.querySelector('article')!;
  item.blocks.forEach((block) => {
    if (block.kind === 'heading') expect(within(article).getByRole('heading', { level: 2, name: block.text })).toHaveAttribute('id', block.id);
    if (block.kind === 'photo') expect(within(article).getByRole('img', { name: block.photo.alt })).toBeInTheDocument();
  });
  expect(article.textContent).not.toMatch(/\*\*|\]\(|^#/);
  const next = within(screen.getByRole('list', { name: /^More/ })).getAllByRole('link');
  expect(next.length).toBeGreaterThan(0);
  next.forEach((link) => expect(link).not.toHaveAttribute('href', `/blogs/${slug}`));
});

it('lists the parts of a long story, each a link to its place', () => {
  open();
  const parts = within(screen.getByRole('navigation', { name: 'In this blog' })).getAllByRole('link');
  const headings = story.blocks.flatMap((block) => (block.kind === 'heading' ? [block] : []));
  expect(parts.map((link) => link.getAttribute('href'))).toEqual(headings.map(({ id }) => `/blogs/${story.slug}#${id}`));
});

it('can be sent on: by WhatsApp, or by copying the link', async () => {
  open();
  expect(decodeURIComponent(screen.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href')!)).toContain(story.title);
  const user = userEvent.setup();
  const write = vi.spyOn(navigator.clipboard, 'writeText');
  await user.click(screen.getByRole('button', { name: 'Copy the link' }));
  expect(write).toHaveBeenCalledWith(expect.stringMatching(/^http/));
  expect(await screen.findByText('Link copied')).toBeInTheDocument();
});

it('leads a reader to the event of the same sport', () => {
  open();
  expect(within(screen.getByRole('complementary', { name: 'Try it yourself' })).getByRole('link')).toHaveAttribute('href', '/events/athletics-meet-ambala');
});

it('shows the not-found page for a story that does not exist', () => {
  open('no-such-story');
  expect(screen.getByRole('heading', { level: 1 })).not.toHaveTextContent(story.title);
  expect(document.querySelector('article')).toBeNull();
});

it('has no accessibility problems', async () => {
  const { container } = open();
  expect(await axe(container)).toHaveNoViolations();
});

it('names the stories below after what they are', () => {
  const { unmount } = renderApp('/blogs/how-a-100-metre-race-starts');
  expect(screen.getByRole('heading', { name: 'More athletics blogs' })).toBeInTheDocument();
  unmount();
  renderApp('/blogs/how-to-read-a-cricket-score');
  expect(screen.getByRole('heading', { name: 'More blogs' })).toBeInTheDocument();
});
