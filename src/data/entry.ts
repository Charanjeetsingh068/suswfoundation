import type { Sport, SportEvent } from '../types';
import { events } from './events';
import { place, underAge, type Topic, type TopicField } from './topics';

/** To the entry form, on the page of the event itself. */
export const entryLink = ({ slug }: SportEvent) => `/events/${slug}#entry`;
/** The same for a sport: its first event that is not over, or the list when there is none. */
export function sportEntryLink(sport: Sport): string {
  const event = events.find((one) => one.sport === sport && one.status !== 'completed');
  return event ? entryLink(event) : '/events';
}

const pick = (name: string, label: string, options: string[], error: string, more?: Partial<TopicField>): TopicField[] => (options.length ? [{ name, label, options, error, ...more }] : []);

/** What the entry form of an event asks for. Age groups and disciplines come from the event. */
export function entryTopic({ sport, name, ageGroups, categories, disciplines }: SportEvent): Topic {
  const common = { id: sport, label: `Entry: ${name}`, hint: '' };
  if (sport === 'cricket') {
    return {
      ...common,
      opening: `I want to enter a team in the ${name}.`,
      fields: [
        ...pick('kind', 'Kind of team (optional)', ['Village', 'School', 'Club', 'Friends'], 'Choose the kind of team', { optional: true }),
        ...pick('players', 'Players so far (optional)', ['Fewer than eleven', 'Eleven', 'Eleven and reserves'], 'Choose how many players', { optional: true }),
        { name: 'team', label: 'Team name', error: 'Enter the team name' },
        place,
      ],
      note: 'You can add the names of your players in the message.',
    };
  }
  return {
    ...common,
    opening: `I want to enter the ${name}.`,
    fields: [
      ...pick('ageGroup', 'Age group', ageGroups, 'Choose an age group'),
      ...pick('category', 'Boys or girls', categories, 'Choose boys or girls'),
      ...pick('event', disciplines.length > 1 ? 'Events (one or more)' : 'Event', disciplines, 'Choose at least one event', { many: true }),
      place,
    ],
    note: underAge,
  };
}
