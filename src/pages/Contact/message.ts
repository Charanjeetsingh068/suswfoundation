import type { Topic } from '../../data/topics';

export interface ContactValues {
  name: string;
  mobile: string;
  message: string;
  extra: Record<string, string>;
}

/** Label and value for every line of the message, empty ones included. */
export const messageRows = (topic: Topic, { name, mobile, extra }: ContactValues): [string, string][] => [
  ['Name', name],
  ['Mobile', mobile],
  ...topic.fields.map(({ name: key, label }): [string, string] => [label, extra?.[key] ?? '']),
];

export function contactMessage(topic: Topic, values: ContactValues): string {
  const rows = messageRows(topic, values).filter(([, value]) => value.trim());
  return ['Namaste,', topic.opening, rows.map(([label, value]) => `${label}: ${value.trim()}`).join('\n'), values.message.trim()].filter(Boolean).join('\n\n');
}
