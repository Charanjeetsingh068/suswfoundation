import film from '../assets/videos/batter-and-bowler.mp4?url';
import above from '../assets/videos/cricket-from-above.mp4?url';
import type { Film, Photo } from '../types';
import { photos as p } from './photos';

/** The film in the Home banner. It has no sound. */
export const groundFilm: Film = { src: film, poster: p.batterAndBowler, title: 'The ball is on its way' };

/** The order of the wall. The first of every six stands large. */
export const photos: Photo[] = [p.batter, p.runners, p.runOut, p.longJump, p.helmet, p.maidan, p.sunrise, p.match, p.shoes, p.waiting, p.ball, p.runner, p.paraJump, p.kit];
export const films: Film[] = [groundFilm, { src: above, poster: p.cricketFromAbove, title: 'Cricket on an open ground' }];
export const albums = ['Athletics', 'Cricket', 'Ground'] as const;

/** Everything that still carries a sample watermark. The build lists it. */
export const samples: string[] = [...new Set(Object.values(p).flatMap(({ sample }) => sample ?? []))];
