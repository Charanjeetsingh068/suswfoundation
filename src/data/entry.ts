import type { Sport, SportEvent } from '../types';
import { events } from './events';

/** To the form on Register, with this event already chosen. */
export const entryLink = ({ slug }: SportEvent) => `/register?for=${slug}#entry`;
/** The same for a sport: its first event that is not over, or the list when there is none. */
export function sportEntryLink(sport: Sport): string {
  const event = events.find((one) => one.sport === sport && one.status !== 'completed');
  return event ? entryLink(event) : '/events';
}

/** What we need to keep an entry: name and number are asked in the form, the other two go in the message. */
export const entryNeeds: Record<Sport, string[]> = {
  athletics: ['Your name', 'Mobile number', 'Age group', 'Village or city'],
  cricket: ['Captain’s name', 'Mobile number', 'Team name', 'Village or city'],
};
