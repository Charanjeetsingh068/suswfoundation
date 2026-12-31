import { fireEvent, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { services } from '../../data/services';
import { renderApp } from '../../test/renderApp';

it('explains every service: what it includes, who it is for and how to ask', () => {
  renderApp('/services');
  services.forEach(({ slug, title, includes, whoFor, ask, topic }) => {
    const part = document.getElementById(slug)!;
    expect(within(part).getByRole('heading', { name: title })).toBeInTheDocument();
    includes.forEach((item) => expect(part).toHaveTextContent(item));
    expect(part).toHaveTextContent(whoFor);
    expect(within(part).getByRole('link', { name: ask })).toHaveAttribute('href', topic === 'events' ? '/events' : `/contact?about=${topic}#form`);
  });
});
it('says each ask button in its own words', () => {
  expect(new Set(services.map(({ ask }) => ask)).size).toBe(services.length);
});
it('names all services first, with one line each and no counting (owner)', () => {
  renderApp('/services');
  expect(screen.getByRole('heading', { name: 'Our services' })).toBeInTheDocument();
  const list = screen.getByRole('navigation', { name: /services on this page/i });
  const rows = within(list).getAllByRole('listitem');
  expect(rows).toHaveLength(services.length);
  services.forEach(({ slug, title, short }, i) => {
    expect(rows[i].textContent).toBe(title + short);
    expect(within(rows[i]).getByRole('link', { name: new RegExp(title, 'i') })).toHaveAttribute('href', `/services#${slug}`);
  });
  expect(list.compareDocumentPosition(document.getElementById(services[0].slug)!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
});
it('tells every service in the same order: name, what it is, who it is for, then the picture', () => {
  renderApp('/services');
  services.forEach(({ slug, title, intro, whoFor }) => {
    const part = document.getElementById(slug)!;
    const text = part.textContent!;
    expect(text.startsWith(title), slug).toBe(true);
    expect(text.indexOf(whoFor), slug).toBe(text.indexOf(intro) + intro.length + 'For: '.length);
    expect(within(part).getByRole('heading').compareDocumentPosition(part.querySelector('img')!), slug).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
});
const needs = () => within(screen.getByRole('list', { name: /what do you need/i })).getAllByRole('listitem');
it('ends with what people need, and opens the form for it', () => {
  renderApp('/services');
  services.forEach(({ need, title, topic }, i) => {
    const link = within(needs()[i]).getByRole('link', { name: new RegExp(title, 'i') });
    expect(link).toHaveTextContent(new RegExp(`${need} ${title}$`));
    expect(link).toHaveAttribute('href', topic === 'events' ? '/events' : `/contact?about=${topic}#form`);
  });
  expect(document.getElementById('education')!.compareDocumentPosition(needs()[0])).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
});
it('opens one lane at a time, by mouse and by keyboard', () => {
  renderApp('/services');
  const lanes = needs();
  const open = () => lanes.findIndex((lane) => lane.classList.contains('is-open'));
  expect(open()).toBe(0);
  fireEvent.pointerEnter(lanes[3], { pointerType: 'mouse' });
  expect(open()).toBe(3);
  fireEvent.focus(within(lanes[5]).getByRole('link'));
  expect(open()).toBe(5);
  expect(lanes.filter((lane) => lane.classList.contains('is-open'))).toHaveLength(1);
});
it('shows no photograph twice', () => {
  renderApp('/services');
  const sources = [...document.querySelectorAll('main img')].map((img) => img.getAttribute('src'));
  expect(sources.length).toBeGreaterThan(12);
  expect(new Set(sources).size).toBe(sources.length);
});
