import { readFileSync } from 'node:fs';
import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import TopBar from './TopBar';

const bar = (contact: Parameters<typeof TopBar>[0]['contact']) => render(<TopBar contact={contact} />);

it('links the phone, email and social pages once they are filled in', () => {
  bar({ phone: '+91 99999 99999', email: 'office@example.com', social: [{ name: 'Facebook', href: 'https://facebook.com/example' }] });
  expect(screen.getByRole('link', { name: /99999/ })).toHaveAttribute('href', 'tel:+919999999999');
  expect(screen.getByRole('link', { name: /office@example/ })).toHaveAttribute('href', 'mailto:office@example.com');
  expect(screen.getByRole('link', { name: 'Facebook' })).toHaveAttribute('href', 'https://facebook.com/example');
});
it('shows TBA and no dead links while details are missing', () => {
  bar({ phone: '', email: '', social: [{ name: 'Facebook', href: '' }] });
  expect(screen.getByText('Phone: TBA')).toBeInTheDocument();
  expect(screen.getByText('Email: TBA')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Facebook: link coming soon' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /facebook/i })).toBeNull();
});
it('shows the motto and no event dates', () => {
  bar({ phone: '', email: '', social: [] });
  expect(screen.getByText('Jai Hind, Vande Mataram')).toBeInTheDocument();
  expect(screen.queryByText(/december/i)).toBeNull();
});
it('keeps the page container at 1720px with 20px sides', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  expect(css).toMatch(/--container: 107\.5rem/);
  expect(css).toMatch(/--gutter: 1\.25rem/);
});
