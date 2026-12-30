import { photos } from './photos';
import { contactLink } from './topics';

/** Years from the life of Shaheed Udham Singh. */
export const legacy = [
  { year: 1899, title: 'Born in Sunam' },
  { year: 1919, title: 'Jallianwala Bagh' },
  { year: 1940, title: 'Caxton Hall, London' },
  { year: 1974, title: 'Home again' },
];

export const aims = [
  { title: 'Hold competitions', photo: photos.startLine, text: 'Tournaments, athletics meets, coaching camps and workshops.', link: { label: 'See our events', to: '/events' } },
  { title: 'Back players who cannot afford it', photo: photos.coach, text: 'Scholarships, kit, coaching and travel for talented players from weaker sections.', link: { label: 'Ask for support', to: contactLink('support') } },
  { title: 'Look after injured players', photo: photos.knee, text: 'Medical help, insurance guidance and rehabilitation.', link: { label: 'Ask for help after an injury', to: contactLink('support') } },
  { title: 'Leave no one out', photo: photos.paraJump, text: 'Women, rural youth and differently-abled people, whatever their caste, creed or region.', link: { label: 'Ask us how to join in', to: contactLink('other') } },
];
