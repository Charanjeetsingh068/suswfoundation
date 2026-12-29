import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { news } from '../../data/news';
import { renderApp } from '../../test/renderApp';

it('lays every story out with its own picture and one link to read it', () => {
  renderApp('/media');
  const stories = within(screen.getByRole('list', { name: 'News' })).getAllByRole('listitem');
  expect(stories).toHaveLength(news.length);
  stories.forEach((story, i) => {
    expect(within(story).getByRole('link', { name: news[i].title })).toHaveAttribute('href', `/news/${news[i].slug}`);
    expect(within(story).getAllByRole('link')).toHaveLength(1);
    expect(story).toHaveTextContent(news[i].excerpt);
    expect(story.querySelector('.story__art svg, .story__art img')).not.toBeNull();
  });
});
