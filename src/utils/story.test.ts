import { expect, it } from 'vitest';
import { photos } from '../data/photos';
import { inOrder, minutesToRead, nextStories, parseStory } from './story';

const file = (body = 'First words.', head = '') => `---
title: A title: with a colon
category: Cricket
photo: ball
excerpt: One line about it.
${head}---

${body}`;
const read = (raw: string) => parseStory('my-story', raw, photos);

it('reads the lines at the top of the file', () => {
  expect(read(file())).toMatchObject({ slug: 'my-story', title: 'A title: with a colon', category: 'Cricket', excerpt: 'One line about it.', photo: photos.ball, date: null });
  expect(read(file('x', 'date: 2027-01-05\n')).date).toBe('2027-01-05');
});
it('reads files saved on Windows too', () => {
  expect(read(file('One.\n\nTwo.').replace(/\n/g, '\r\n')).blocks).toHaveLength(2);
});
it('turns the text into blocks, and joins lines of one paragraph', () => {
  const { blocks } = read(file('Line one\nline two.\n\n## On your marks!\n\n- a\n- b\n\n1. first\n2. second\n\n> Keep still.\n\n![ball]'));
  expect(blocks).toEqual([
    { kind: 'text', text: 'Line one line two.' },
    { kind: 'heading', text: 'On your marks!', id: 'on-your-marks' },
    { kind: 'list', items: ['a', 'b'] },
    { kind: 'steps', items: ['first', 'second'] },
    { kind: 'note', text: 'Keep still.' },
    { kind: 'photo', photo: photos.ball },
  ]);
});
it('says which file is wrong and what is missing', () => {
  expect(() => read('No head')).toThrow(/my-story.*---/);
  expect(() => read(file().replace(/excerpt.*\n/, ''))).toThrow(/my-story.*excerpt/);
  expect(() => read(file().replace('photo: ball', 'photo: balll'))).toThrow(/my-story.*balll/);
  expect(() => read(file().replace('Cricket', 'Kabaddi'))).toThrow(/my-story.*Kabaddi/);
  expect(() => read(file('x', 'date: 5 Jan\n'))).toThrow(/my-story.*date/);
});
it('counts reading time in whole minutes, at least one', () => {
  expect(minutesToRead('word '.repeat(20))).toBe(1);
  expect(minutesToRead('word '.repeat(500))).toBe(3);
});
it('puts the newest first, then the undated in their given order', () => {
  const story = (slug: string, head: string) => parseStory(slug, file('x', head), photos);
  const list = [story('c', 'order: 2\n'), story('b', 'order: 1\n'), story('old', 'date: 2027-01-01\n'), story('new', 'date: 2027-02-01\n')];
  expect(inOrder(list).map(({ slug }) => slug)).toEqual(['new', 'old', 'b', 'c']);
});
it('offers stories on the same subject first, never the one being read', () => {
  const story = (slug: string, category: string) => parseStory(slug, file().replace('Cricket', category), photos);
  const list = [story('a', 'Cricket'), story('b', 'Athletics'), story('c', 'Foundation'), story('d', 'Cricket')];
  expect(nextStories(list, list[0], 2).map(({ slug }) => slug)).toEqual(['d', 'b']);
});
