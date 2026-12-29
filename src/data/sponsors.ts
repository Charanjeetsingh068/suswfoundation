/** Amounts are agreed with each sponsor; add them here once fixed. */
export const packages: { name: string; placement: string; amount: number | null }[] = [
  { name: 'Title', placement: 'Your name goes in front of the event name.', amount: null },
  { name: 'Associate', placement: 'Your name appears next to the title sponsor.', amount: null },
  { name: 'Jersey', placement: 'Your logo is printed on the playing kit.', amount: null },
  { name: 'Boundary', placement: 'Your boards stand along the rope and the track.', amount: null },
  { name: 'Match', placement: 'You back one match or one race.', amount: null },
];

/** TODO: add real sponsors only. The section stays hidden while this is empty. */
export const sponsors: { name: string; href?: string }[] = [];

export const donationAmounts = [500, 1000, 5000];
