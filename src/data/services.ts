import type { Photo, Question } from '../types';
import { photos } from './photos';

export interface Service {
  slug: string;
  title: string;
  /** One line for lists. */
  short: string;
  intro: string;
  includes: string[];
  whoFor: string;
  /** The same service in the words of someone who needs it. */
  need: string;
  /** The button, and the subject the contact form opens with. */
  ask: string;
  topic: string;
  onHome?: boolean;
  photo: Photo;
}

/** Work named in the trust deed (docs/FACTS.md). Keep to what the deed says; do not add results or numbers. */
export const services: Service[] = [
  {
    slug: 'competitions',
    need: 'I want to compete',
    ask: 'See the events and enter',
    topic: 'events',
    photo: photos.longJump,
    title: 'Sports competitions',
    short: 'Athletics meets and cricket tournaments for local players.',
    intro: 'We organise athletics meets and cricket tournaments in Ambala, so that players from villages and towns can compete close to home under proper rules.',
    includes: ['Athletics: 100 m, 200 m and long jump', 'Separate events for boys and girls, Under 12 to Under 20', 'Cricket tournaments for local teams', 'Fixtures and results published on this website'],
    whoFor: 'School and college athletes, and cricket teams.',
    onHome: true,
  },
  {
    slug: 'coaching',
    need: 'I want to train',
    ask: 'Ask about coaching',
    topic: 'other',
    photo: photos.shoes,
    title: 'Coaching and camps',
    short: 'Camps, workshops, academies and grounds for regular training.',
    intro: 'Competing once is not enough. Our aim is regular training: coaching camps and workshops first, then academies and grounds where players can train all year.',
    includes: ['Coaching camps in athletics and cricket', 'Workshops on training and fitness', 'Sports academies and training grounds, as the trust grows'],
    whoFor: 'Beginners and players who already compete.',
    onHome: true,
  },
  {
    slug: 'player-support',
    need: 'Kit and travel cost too much',
    ask: 'Ask for support',
    topic: 'support',
    photo: photos.kit,
    title: 'Support for talented players',
    short: 'Scholarships, kit, coaching and travel when money is the problem.',
    intro: 'Good players drop out because shoes, travel or coaching cost too much. This support is for talented players from families that cannot pay.',
    includes: ['Sports scholarships', 'Kit and equipment', 'Coaching costs', 'Travel to competitions'],
    whoFor: 'Talented players from economically weaker families.',
    onHome: true,
  },
  {
    slug: 'injury-care',
    need: 'I am injured',
    ask: 'Ask for injury help',
    topic: 'support',
    photo: photos.knee,
    title: 'Injury and medical help',
    short: 'Medical help, insurance guidance and the way back to sport.',
    intro: 'An injury should not end a sporting life. We help injured players find treatment, understand insurance and return to training.',
    includes: ['Medical help for injured players', 'Guidance on sports insurance', 'Support during rehabilitation'],
    whoFor: 'Players hurt in training or competition.',
    onHome: true,
  },
  {
    slug: 'inclusion',
    need: 'I was told sport is not for me',
    ask: 'Ask how to join',
    topic: 'support',
    photo: photos.paraJump,
    title: 'Sport for everyone',
    short: 'Women, rural youth and differently-abled people in sport.',
    intro: 'Sport in our name is open to all, whatever their caste, creed or region. We give special attention to people who are usually left out.',
    includes: ['Girls and women in every athletics event', 'Rural youth from villages around Ambala and beyond', 'Differently-abled players'],
    whoFor: 'Anyone who has been told that sport is not for them.',
  },
  {
    slug: 'education',
    need: 'I need help with school or skills',
    ask: 'Ask about education',
    topic: 'education',
    photo: photos.pupils,
    title: 'Education and welfare',
    short: 'Schooling, skills and scholarships, and welfare in villages.',
    intro: 'A young player needs school as much as a ground. Our trust deed names education and skill training, with welfare work beside them. We take these up step by step as the trust grows.',
    includes: ['Support for schools', 'Vocational and skill training', 'Digital literacy', 'Scholarships', 'Health, and women and child welfare', 'Rural development and the environment', 'Relief after disasters'],
    whoFor: 'School children, young people and families, first of all in rural areas.',
  },
];

export const serviceBySlug = (slug: string) => services.find((service) => service.slug === slug)!;

/** From first message to help. */
export const askSteps = [
  { title: 'Write to us', text: 'Use the form on the Contact page, or call. Say who needs help, which sport, and where you live.' },
  { title: 'We talk', text: 'We ask what is needed and tell you plainly what we can do now.' },
  { title: 'We follow up', text: 'If we can help, we agree the next step with the player, or with a parent if the player is under 18.' },
];

export const generalQuestions: Question[] = [
  { question: 'What does the foundation do?', answer: 'We organise athletics meets and cricket tournaments, and support players with coaching, kit, travel, scholarships and help after injury. The foundation is a public charitable trust and does not work for profit.' },
  { onHome: true, question: 'Who can take part in your events?', answer: 'Athletics is for boys and girls from Under 12 to Under 20. Cricket is for teams; the captain fills in one form for everyone.' },
  { question: 'Where do you work?', answer: 'Our office is in Saha, Ambala, Haryana, and our events are held in Ambala. The trust deed allows us to work anywhere in India.' },
  { onHome: true, question: 'How do I find out when the next event is?', answer: 'Send us a WhatsApp message. We share the date, the ground and the reporting time directly with players and captains.' },
  { onHome: true, question: 'How can I ask for support for a player?', answer: 'Call or send a WhatsApp message with the player’s name, age, sport and what is needed. Please do not send Aadhaar numbers or identity documents.' },
  { question: 'Can I book a ground?', answer: 'Send an enquiry from the Contact page with the sport, the day and the time. We reply and tell you what is possible.' },
  { question: 'Can a company or a shop sponsor an event?', answer: 'Yes. You can back a whole event, the playing kit, the boundary boards or a single match. Tell us what you have in mind and we will talk it through.' },
];
