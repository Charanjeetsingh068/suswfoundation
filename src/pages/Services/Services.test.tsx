import { screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { services } from '../../data/services';
import { renderApp } from '../../test/renderApp';

it('explains every service: what it includes, who it is for and how to ask', () => {
  renderApp('/services');
  services.forEach(({ slug, title, includes, whoFor }) => {
    const part = document.getElementById(slug)!;
    expect(within(part).getByRole('heading', { name: title })).toBeInTheDocument();
    includes.forEach((item) => expect(part).toHaveTextContent(item));
    expect(part).toHaveTextContent(whoFor);
    expect(within(part).getByRole('link', { name: /ask/i })).toHaveAttribute('href', expect.stringMatching(/^\/contact\?about=\w+#form$/));
  });
});
it('has a list that jumps to each service', () => {
  renderApp('/services');
  const list = within(screen.getByRole('navigation', { name: /services on this page/i }));
  services.forEach(({ slug, title }) => expect(list.getByRole('link', { name: title })).toHaveAttribute('href', `/services#${slug}`));
});
