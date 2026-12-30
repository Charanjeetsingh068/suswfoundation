import film from '../assets/videos/batter-and-bowler.mp4?url';
import filmTall from '../assets/videos/batter-and-bowler-tall.mp4?url';
import shadows from '../assets/videos/runners-and-shadows.mp4?url';
import above from '../assets/videos/cricket-from-above.mp4?url';
import type { Film, Photo } from '../types';
import { photos as p } from './photos';

/** The film in the Home banner. It has no sound. */
export const groundFilm: Film = { src: film, tall: filmTall, poster: p.batterAndBowler, title: 'The ball is on its way' };

/** The film at the top of the Athletics page. */
export const shadowsFilm: Film = { src: shadows, poster: p.shadows, title: 'Runners and their shadows' };

/** The order of the wall. The first of every six stands large. */
export const photos: Photo[] = [p.batter, p.runners, p.runOut, p.longJump, p.helmet, p.maidan, p.sunrise, p.match, p.shoes, p.waiting, p.ball, p.runner, p.paraJump, p.kit, p.keeper, p.shadows, p.umpire];
export const films: Film[] = [groundFilm, { src: above, poster: p.cricketFromAbove, title: 'Cricket on an open ground' }, shadowsFilm];
export const albums = ['Athletics', 'Cricket', 'Ground'] as const;

/** Everything that still carries a sample watermark. The build lists it. */
export const samples: string[] = [...new Set(Object.values(p).flatMap(({ sample }) => sample ?? []))];
