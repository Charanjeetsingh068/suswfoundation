import type { Policy } from '../types';

/** TODO: the owner has to read and approve each policy before the site goes live. Until then search engines are told not to list them. */
export const policies: Policy[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    description: 'What happens to the details you type into our contact form.',
    short: 'This website keeps no list of what you type. Your details come to us only when you press send.',
    sections: [
      { heading: 'What the form does', text: 'The forms on the Contact, Register and Get involved pages send your subject, name, mobile number and message to our mailbox when you press “Send message”. With “Send on WhatsApp” you send them from your own WhatsApp instead. The message also names the page where you filled it in.' },
      { heading: 'What we do with your message', text: 'We use your name and number to reply to you and, if you enter an event, to keep the list of entries.' },
      { heading: 'Against misuse', text: 'To stop robots, the server counts how often a form is sent from one connection. It keeps a code made from the connection address and the times for this, not your name or number.' },
      { heading: 'What not to send', text: 'Do not send Aadhaar numbers or copies of identity documents through this website.' },
      { heading: 'Players under 18', text: 'A parent or guardian should fill in the form.' },
      { heading: 'Google Maps and WhatsApp', text: 'The Contact page shows our office on Google Maps, which loads when you scroll near it. WhatsApp opens only when you press its button. Both follow their own privacy policies.' },
      { heading: 'Your details', text: 'To correct your details or have them removed, call or write to us.' },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    description: 'Terms for using this website and entering our events.',
    short: 'Sending the form is a request. Your place is confirmed only when we reply.',
    sections: [
      { heading: 'Entries', text: 'Sending the form is a request to enter. You are registered only when the foundation replies and confirms it.' },
      { heading: 'Changes', text: 'Dates, venue and format can change. We tell every athlete and captain directly.' },
      { heading: 'What you bring', text: 'Athletes and teams bring their own shoes, clothes and playing gear. The foundation does not supply kit.' },
      { heading: 'Ground enquiries', text: 'Asking about a ground is an enquiry, not a booking.' },
      { heading: 'Other websites', text: 'Some links lead to websites we do not run, such as WhatsApp and Google Maps. Their own terms apply there.' },
    ],
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    description: 'How refunds of entry fees and contributions are handled.',
    short: 'This website takes no payments, so there is nothing to refund here today.',
    sections: [
      { heading: 'No payment on this website', text: 'You cannot pay a fee or a contribution on this website.' },
      { heading: 'Offers to sponsor or help', text: 'What you send from the Get involved page is an offer, not a payment. We agree the rest with you first.' },
      { heading: 'Before any fee is collected', text: 'Refund terms will be published on this page first.' },
    ],
  },
  {
    slug: 'code-of-conduct',
    title: 'Code of Conduct',
    description: 'What we expect from players, coaches, parents and spectators.',
    short: 'Play hard, play fair, and respect everyone at the ground.',
    sections: [
      { heading: 'Players', text: 'Respect the officials, your opponents and the ground. Abuse, cheating and discrimination are not accepted.' },
      { heading: 'Captains', text: 'The captain speaks for the team and checks the scorebook before the result is published.' },
      { heading: 'Coaches and parents', text: 'You set the example. Encourage every player, not only your own.' },
      { heading: 'Spectators', text: 'Stay outside the boundary and the lanes while play is on.' },
      { heading: 'Disputes', text: 'The umpire’s decision is final. Raise a dispute with the organisers, not on the field.' },
    ],
  },
  {
    slug: 'safety-policy',
    title: 'Safety Policy',
    description: 'How we want young athletes and players to be kept safe at our events.',
    short: 'Every young player comes with an adult, and nobody competes with a hidden injury.',
    sections: [
      { heading: 'Under 18', text: 'Every player under 18 should have a parent, guardian or coach responsible for them at the ground.' },
      { heading: 'Health', text: 'Tell the organisers about any injury or medical condition before you compete.' },
      { heading: 'Before you start', text: 'Warm up, drink water, and stop if something hurts.' },
      { heading: 'Cricket', text: 'Batters and wicketkeepers wear their own helmet, pads and gloves.' },
      { heading: 'If something is wrong', text: 'Tell an organiser at the ground at once.' },
    ],
  },
];

export const policyBySlug = (slug?: string) => policies.find((policy) => policy.slug === slug);
