import film from '../assets/videos/batter-and-bowler.mp4?url';
import filmTall from '../assets/videos/batter-and-bowler-tall.mp4?url';
import shadows from '../assets/videos/runners-and-shadows.mp4?url';
import shadowsSmall from '../assets/videos/runners-and-shadows-small.mp4?url';
import above from '../assets/videos/cricket-from-above.mp4?url';
import aboveSmall from '../assets/videos/cricket-from-above-small.mp4?url';
import type { Film, Photo } from '../types';
import { photos as p } from './photos';

/** The film in the Home banner. It has no sound. */
export const groundFilm: Film = { src: film, tall: filmTall, poster: p.batterAndBowler, title: 'The ball is on its way', text: 'A bowler runs in, a batter waits at the stumps.' };

/** The film at the top of the Athletics page. */
export const shadowsFilm: Film = { src: shadows, tall: shadowsSmall, poster: p.shadows, title: 'Runners and their shadows', text: 'A group crosses the grass, seen from straight above.' };

/** The film at the top of the Cricket page. */
export const maidanFilm: Film = { src: above, tall: aboveSmall, poster: p.cricketFromAbove, title: 'Cricket on an open ground', text: 'Several matches side by side, seen from the air.' };

/** The order of the wall. The first of every five stands large, so fives fill every row. */
export const photos: Photo[] = [
  p.flag, p.frontFoot, p.bend, p.stopwatch, p.runOut,
  p.runners, p.ballInHand, p.paraJump, p.helmet, p.captain,
  p.backToCrease, p.sunrise, p.seam, p.girl, p.maidan,
  p.match, p.blocks, p.keeperBoy, p.offBlocks, p.ballOnBat,
  p.coach, p.pit, p.atTheStumps, p.girlOnLine, p.packedBag,
];
export const films: Film[] = [groundFilm, maidanFilm, shadowsFilm];
export const albums = ['Athletics', 'Cricket', 'Ground'] as const;

/** Everything that still carries a sample watermark. The build lists it. */
export const samples: string[] = [...new Set(Object.values(p).flatMap(({ sample }) => sample ?? []))];
