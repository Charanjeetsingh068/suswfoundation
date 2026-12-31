import { expect, it } from 'vitest';
import { pageList } from './pages';

it('lists every page while there are few', () => {
  expect(pageList(1, 3)).toEqual([1, 2, 3]);
  expect(pageList(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
});
it('keeps the first, the last and the neighbours when there are many', () => {
  expect(pageList(1, 20)).toEqual([1, 2, 3, 4, 5, null, 20]);
  expect(pageList(10, 20)).toEqual([1, null, 9, 10, 11, null, 20]);
  expect(pageList(20, 20)).toEqual([1, null, 16, 17, 18, 19, 20]);
});
