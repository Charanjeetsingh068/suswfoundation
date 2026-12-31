import { expect, it } from 'vitest';
import { events } from '../data/events';
import type { SportEvent } from '../types';
import { eventDay, eventFacts, eventState, openEvents, whoCanEnter } from './events';

const [meet, cup] = events;
const on = (isoDate: string | null, status: SportEvent['status'] = 'upcoming') => ({ ...meet, isoDate, status });

it('never shows a past date as upcoming', () => {
  expect(eventState(on('2030-01-05'), '2030-01-04')).toBe('upcoming');
  expect(eventState(on('2030-01-05'), '2030-01-05')).toBe('ongoing');
  expect(eventState(on('2030-01-05'), '2030-01-06')).toBe('completed');
});
it('goes by the status while there is no date, or before today is known', () => {
  expect(eventState(on(null), '2030-01-06')).toBe('upcoming');
  expect(eventState(on(null, 'ongoing'), '2030-01-06')).toBe('ongoing');
  expect(eventState(on('2030-01-05'), '')).toBe('upcoming');
});
it('leaves an event of several days open while it is marked as going on', () => {
  expect(eventState(on('2030-01-05', 'ongoing'), '2030-01-06')).toBe('ongoing');
  expect(eventState(on('2030-01-05', 'completed'), '2030-01-01')).toBe('completed');
});
it('lists what is on first, then the nearest date, then events without one, and no finished event', () => {
  const list = [{ ...meet, slug: 'none' }, { ...on('2030-03-01'), slug: 'late' }, { ...on('2030-02-01'), slug: 'soon' }, { ...on(null, 'ongoing'), slug: 'now' }, { ...on(null, 'completed'), slug: 'over' }];
  expect(openEvents(list, '2030-01-01').map(({ slug }) => slug)).toEqual(['now', 'soon', 'late', 'none']);
});
it('writes a date in full, on the same day everywhere', () => expect(eventDay('2030-01-05')).toBe('Saturday 5 January 2030'));
it('says who can enter, from the data', () => {
  expect(whoCanEnter(meet)).toBe('Boys and girls, Under 12 to Under 20');
  expect(whoCanEnter({ ...meet, ageGroups: ['Under 14'], categories: ['Girls'] })).toBe('Girls, Under 14');
  expect(whoCanEnter(cup)).toBe('Local teams from villages, schools and clubs');
});
it.each(events)('has four facts for $name', (event) => {
  expect(eventFacts(event)).toHaveLength(4);
  eventFacts(event).flat().forEach((text) => expect(text).toBeTruthy());
});
