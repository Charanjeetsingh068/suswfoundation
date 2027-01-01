import type { Topic } from '../data/topics';

export interface ContactValues {
  name: string;
  mobile: string;
  message: string;
}

/** What arrives on WhatsApp or by email. `page` is where the form was filled in. */
export const contactMessage = ({ opening }: Topic, { name, mobile, message }: ContactValues, page: string) =>
  [
    'Hello,',
    opening,
    [['Name', name], ['Mobile', mobile]].filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`).join('\n'),
    message.trim(),
    `Sent from the page: ${page}`,
  ].filter(Boolean).join('\n\n');
