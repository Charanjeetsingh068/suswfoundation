import type { EventStatus, SportEvent } from '../types';

/** Where an event stands today. `today` is YYYY-MM-DD, or empty while it is not known (in the ready-made HTML). A past date never counts as upcoming. */
export function eventState({ status, isoDate }: SportEvent, today: string): EventStatus {
  if (status !== 'upcoming' || !isoDate || !today || today < isoDate) return status;
  return today === isoDate ? 'ongoing' : 'completed';
}

/** On now first, then by date, then those without a date. */
export function openEvents(list: SportEvent[], today: string): SportEvent[] {
  const place = (event: SportEvent) => (eventState(event, today) === 'ongoing' ? '0' : event.isoDate ?? '9999');
  return list.filter((event) => eventState(event, today) !== 'completed').sort((a, b) => place(a).localeCompare(place(b)));
}

export const eventDay = (isoDate: string) => {
  const day = (options: Intl.DateTimeFormatOptions) => new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' });
  return `${day({ weekday: 'long' })} ${day({ day: 'numeric', month: 'long', year: 'numeric' })}`;
};

const together = (words: string[]) => words.map((word, i) => (i ? word.toLowerCase() : word)).join(' and ');
const range = (groups: string[]) => (groups.length > 1 ? `${groups[0]} to ${groups[groups.length - 1]}` : groups[0]);

export const whoCanEnter = ({ ageGroups, categories, openTo }: SportEvent) =>
  ageGroups.length ? [together(categories), range(ageGroups)].filter(Boolean).join(', ') : openTo ?? 'Everyone';

/** The strip under the banner: where, how to enter, for whom, and what is played. Large words first, small ones after. */
export function eventFacts(event: SportEvent): [string, string][] {
  const { venue, enterAs, ageGroups, categories, disciplines, order } = event;
  const [ground, ...town] = venue.split(', ');
  const [who, ...by] = enterAs.split(', ');
  const [open, from] = whoCanEnter(event).split(' from ');
  return [
    [ground, town.join(', ') || 'the ground'],
    [who, by.join(', ') || 'you enter for yourself'],
    ageGroups.length ? [range(ageGroups), together(categories) || 'age groups'] : [open, from ?? 'can enter'],
    disciplines.length ? [`${disciplines.length} ${disciplines.length === 1 ? 'event' : 'events'}`, disciplines.join(', ')] : [`${order.length} steps`, order.map(({ title }) => title.toLowerCase()).join(', ')],
  ];
}
