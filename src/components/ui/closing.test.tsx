import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { policies } from '../../data/policies';
import { allPaths } from '../../data/seo';
import { services } from '../../data/services';
import { renderApp } from '../../test/renderApp';
import { mainNav } from '../layout/nav';
import CtaBand from './CtaBand';

it('still reads the closing title as one line, with its button', () => {
  render(<MemoryRouter><CtaBand title="On your marks" text="Enter now." to="/register" label="Register now" /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'On your marks' }).textContent).toBe('On your marks');
  expect(screen.getByRole('link', { name: 'Register now' })).toHaveAttribute('href', '/register');
});
it('offers a direct way to ask beside the questions', () => {
  renderApp('/faq');
  const panel = within(screen.getByRole('complementary', { name: /ask us/i }));
  expect(panel.getByRole('link', { name: /call/i })).toHaveAttribute('href', expect.stringMatching(/^tel:/));
  expect(panel.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me/));
});
it('shows the portrait of Shaheed Udham Singh in his turban on Home, says how it was made, his years and the way to his story', () => {
  renderApp('/');
  expect(screen.getByRole('img', { name: /portrait of udham singh with a full beard, in a white turban/i })).toBeInTheDocument();
  expect(screen.getByText('Portrait made with AI')).toBeInTheDocument();
  ['1899', '1919', '1940', '1974'].forEach((year) => expect(screen.getByText(year)).toBeInTheDocument());
  expect(screen.getByRole('link', { name: 'Read his story' })).toHaveAttribute('href', '/about#his-name');
});
it('has contact links in the footer and no large motto', () => {
  renderApp('/');
  const footer = within(screen.getByRole('contentinfo'));
  expect(footer.queryByText(/jai hind/i)).toBeNull();
  ['Call', 'WhatsApp', 'Email'].forEach((name) => expect(footer.getByRole('link', { name: new RegExp(name, 'i') })).toBeInTheDocument());
});
it.each(allPaths.map(({ path }) => path).filter((path) => path !== '/').concat('/no-such-page'))('opens %s with a picture beside the words, as on Home', (path) => {
  const { container } = renderApp(path);
  expect(container.querySelector('.page-head .page-head__photo img')).toBeInTheDocument();
});
it('lists every page of the top menu, every service and every policy in the footer', () => {
  renderApp('/');
  const links = (name: string) => within(within(screen.getByRole('contentinfo')).getByRole('navigation', { name })).getAllByRole('link').map((link) => link.getAttribute('href'));
  expect(links('Pages')).toEqual(expect.arrayContaining(mainNav.map(({ to }) => to)));
  expect(links('Services')).toEqual(services.map(({ slug }) => `/services#${slug}`));
  expect(links('Policies')).toEqual(policies.map(({ slug }) => `/${slug}`));
});
it('closes with one bar: owner, registration number and every policy', () => {
  const { container } = renderApp('/');
  const bar = within(container.querySelector<HTMLElement>('.site-footer__legal')!);
  expect(bar.getByText(/© 2026 Shaheed Udham Singh/)).toBeInTheDocument();
  expect(bar.getByText(/Regd\. No\. 1716/)).toBeInTheDocument();
  expect(within(bar.getByRole('navigation', { name: 'Policies' })).getAllByRole('link')).toHaveLength(5);
});
