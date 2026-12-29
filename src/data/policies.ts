import type { Policy } from '../types';

/** DRAFT TEXT. TODO: have each policy reviewed before going live. */
export const policies: Policy[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    description: 'What happens to the details you type into our contact form.',
    sections: [
      { heading: 'What the form does', text: 'This website does not store what you type. Your details stay in your browser until you choose to send them to us from your own WhatsApp or email.' },
      { heading: 'Players under 18', text: 'A parent or guardian should fill in the form. Do not send Aadhaar numbers or copies of identity documents through this website.' },
      { heading: 'Maps and videos', text: 'Google Maps and YouTube load only after you press the button for them. They then follow their own privacy policies.' },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    description: 'Terms for using this website and entering our events.',
    sections: [
      { heading: 'Entries', text: 'Sending the form is a request to enter. Your place is confirmed only when the foundation replies.' },
      { heading: 'Changes', text: 'Dates, venue and format can change. We tell every athlete and captain directly.' },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    description: 'How refunds of entry fees and contributions are handled.',
    sections: [{ heading: 'Current position', text: 'This website does not take payments. Refund terms will be published here before any fee is collected.' }],
  },
  {
    slug: 'code-of-conduct',
    title: 'Code of Conduct',
    description: 'What we expect from players, coaches, parents and spectators.',
    sections: [
      { heading: 'On the field', text: 'Respect the officials, your opponents and the ground. Abuse, cheating and discrimination are not accepted.' },
      { heading: 'Off the field', text: 'Coaches and parents set the example. Raise a dispute with the organisers, not on the field.' },
    ],
  },
  {
    slug: 'safety-policy',
    title: 'Safety Policy',
    description: 'How we want young athletes and players to be kept safe at our events.',
    sections: [
      { heading: 'Children', text: 'Every player under 18 should have a parent, guardian or coach responsible for them at the ground.' },
      { heading: 'Health', text: 'Tell the organisers about any injury or medical condition before you compete. First-aid arrangements will be listed on the event page.' },
    ],
  },
];

export const policyBySlug = (slug?: string) => policies.find((policy) => policy.slug === slug);
