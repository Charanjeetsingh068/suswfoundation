import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';
import CtaBand from './CtaBand';

it('still reads the closing title as one line, with its button', () => {
  render(<MemoryRouter><CtaBand title="On your marks" text="Enter now." to="/register" label="Register now" /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'On your marks' }).textContent).toBe('On your marks');
  expect(screen.getByRole('link', { name: 'Register now' })).toHaveAttribute('href', '/register');
});
it('offers a direct way to ask beside the questions', () => {
  renderApp('/services');
  const panel = within(screen.getByRole('complementary', { name: /ask us/i }));
  expect(panel.getByRole('link', { name: /call/i })).toHaveAttribute('href', expect.stringMatching(/^tel:/));
  expect(panel.getByRole('link', { name: /whatsapp/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me/));
});
it('shows the photograph of Shaheed Udham Singh in his turban on Home, with its source, his years and the way to his story', () => {
  renderApp('/');
  expect(screen.getByRole('img', { name: /photograph of udham singh in a turban/i })).toBeInTheDocument();
  expect(screen.getByText(/Punjab State Archives/)).toBeInTheDocument();
  ['1899', '1919', '1940', '1974'].forEach((year) => expect(screen.getByText(year)).toBeInTheDocument());
  expect(screen.getByRole('link', { name: 'Read his story' })).toHaveAttribute('href', '/about');
});
it('has contact links in the footer and no large motto', () => {
  renderApp('/');
  const footer = within(screen.getByRole('contentinfo'));
  expect(footer.queryByText(/jai hind/i)).toBeNull();
  ['Call', 'WhatsApp', 'Email'].forEach((name) => expect(footer.getByRole('link', { name: new RegExp(name, 'i') })).toBeInTheDocument());
});
it('shows the photograph, with its source, at the top of the About page', () => {
  const { container } = renderApp('/about');
  const head = within(container.querySelector<HTMLElement>('.page-head')!);
  expect(head.getByRole('img', { name: /photograph of udham singh in a turban/i })).toBeInTheDocument();
  expect(head.getByText(/Punjab State Archives/)).toBeInTheDocument();
});
it('closes with one bar: owner, registration number and every policy', () => {
  const { container } = renderApp('/');
  const bar = within(container.querySelector<HTMLElement>('.site-footer__legal')!);
  expect(bar.getByText(/© 2026 Shaheed Udham Singh/)).toBeInTheDocument();
  expect(bar.getByText(/Regd\. No\. 1716/)).toBeInTheDocument();
  expect(within(bar.getByRole('navigation', { name: 'Policies' })).getAllByRole('link')).toHaveLength(5);
});
