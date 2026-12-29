/** Amounts are agreed with each sponsor and are not shown on the site. */
export const packages: { name: string; placement: string }[] = [
  { name: 'Title', placement: 'Your name goes in front of the event name.' },
  { name: 'Associate', placement: 'Your name appears next to the title sponsor.' },
  { name: 'Jersey', placement: 'Your logo is printed on the playing kit.' },
  { name: 'Boundary', placement: 'Your boards stand along the rope and the track.' },
  { name: 'Match', placement: 'You back one match or one race.' },
];

/** TODO: add real sponsors only. The section stays hidden while this is empty. */
export const sponsors: { name: string; href?: string }[] = [];

export const donationAmounts = [500, 1000, 5000];
