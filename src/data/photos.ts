import type { Photo } from '../types';

const files = import.meta.glob<string>('../assets/images/photos/*.webp', { eager: true, import: 'default', query: '?url' });

/** Sample pictures from elements.envato.com with a watermark. Delete `sample` once the licensed or our own file is in images/photos. */
const envato = (page: string) => `https://elements.envato.com/${page}`;

function photo(name: string, album: Photo['album'], caption: string, alt: string, sample?: string, keep?: Photo['keep']): Photo {
  const at = (width: number) => files[`../assets/images/photos/${name}-${width}.webp`];
  return { name, src: at(1200), small: at(640), width: 1200, height: 630, album, caption, alt, sample: sample && envato(sample), keep };
}

/** One entry for each file in images/photos. How to swap one: docs/PHOTOS.md. */
export const photos = {
  batterAndBowler: photo('batter-and-bowler', 'Cricket', 'The ball is on its way', 'A batter waits at the stumps as the bowler runs in on an open ground', 'bowler-delivering-ball-during-cricket-match-6X96YTM'),
  cricketFromAbove: photo('cricket-from-above', 'Cricket', 'Cricket from above', 'Several cricket matches on a wide open ground, seen from the air', 'a-drone-shot-of-cricket-players-playing-a-practice-H79SM3M'),
  runners: photo('runners-on-the-ridge', 'Athletics', 'Five runners, one line', 'Five runners in a row on a grass ridge under a blue sky', 'group-of-runners-training-in-a-park-side-view-3BQQ8P3'),
  batter: photo('batter-on-an-open-ground', 'Cricket', 'Full swing', 'A batter in whites swings on an open ground with trees behind', 'player-batting-while-playing-cricket-on-field-AZASGBE', 'left'),
  runner: photo('runner-on-the-grass', 'Athletics', 'Morning laps', 'A runner alone on a wide grass ground, seen from behind', 'healthy-morning-running-male-athlete-on-the-green--A3ZA97H'),
  match: photo('match-in-play', 'Cricket', 'Waiting for the ball', 'A batter at the crease and two fielders on a green field', 'cricket-match-at-grassy-field-WQMUL8B', 'left'),
  longJump: photo('long-jump', 'Athletics', 'Over the sand', 'A long jumper in the air above the sand pit', 'long-jump-athlete-in-the-air-33J64K7'),
  shoes: photo('running-shoes-on-grass', 'Athletics', 'On the grass', 'Running shoes landing on short grass', 'running-is-always-a-great-exercise-ELJ8DNE', 'left'),
  kit: photo('bat-ball-and-helmet', 'Cricket', 'The kit', 'A helmet, a bat and a red ball lying on the ground', 'cricket-equipments-on-green-grass-XHELEEJ'),
  knee: photo('knee-bandage', 'Care', 'First help', 'A player winding a white bandage round a knee', 'sprain-PTUPYSF'),
  paraJump: photo('para-long-jump', 'Athletics', 'Take-off', 'A long jumper with running blades in the air against the sun', 'front-view-of-sport-man-athlete-prosthesis-legs-ju-89AVMT3'),
  maidan: photo('matches-on-the-maidan', 'Ground', 'A city ground', 'Many cricket matches at once on a bare brown city ground', 'cricket-players-enjoying-a-game-on-a-hazy-morning--BVQT5V8'),
  runOut: photo('run-out', 'Cricket', 'Just in', 'A batter dives for the crease as the wicketkeeper bends to the stumps', 'cricketers-L8GQ4BU', 'right'),
  sunrise: photo('two-runners-at-sunrise', 'Athletics', 'Early start', 'Two runners on a grass slope with the sun low behind them', 'two-people-enjoying-a-run-in-the-serene-outdoors-a-9GMTJCZ'),
  helmet: photo('helmet-on-the-field', 'Ground', 'Between overs', 'A blue cricket helmet on the grass, players far behind', 'a-cricket-helmet-rests-on-a-lush-green-field-MKF2CFR'),
  waiting: photo('batter-waiting', 'Cricket', 'Bat up', 'A batter from the side, bat raised, trees low behind', 'side-view-of-cricket-player-batting-while-playing--NDZH6MS', 'left'),
  ball: photo('ball-on-the-grass', 'Ground', 'Red ball', 'A red cricket ball on short grass', 'red-cricket-ball-seen-on-grass-UUW38X9'),
};
