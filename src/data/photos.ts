import type { Photo } from '../types';
import heights from './photo-heights.json';

const files = import.meta.glob<string>('../assets/images/photos/*.webp', { eager: true, import: 'default', query: '?url' });

/** Sample pictures from elements.envato.com with a watermark. Delete `sample` once the licensed or our own file is in images/licensed. */
const envato = (page: string) => `https://elements.envato.com/${page}`;

function photo(name: string, album: Photo['album'], caption: string, alt: string, sample?: string, keep?: Photo['keep']): Photo {
  const at = (width: number, cut = '') => files[`../assets/images/photos/${name}${cut}-${width}.webp`];
  const set = (widths: number[], cut?: string) => widths.flatMap((width) => (at(width, cut) ? `${at(width, cut)} ${width}w` : [])).join(', ');
  const height = (heights as Record<string, number>)[name];
  return { name, src: at(1200), small: at(480), srcSet: set([480, 800, 1200, 1920]), tall: set([480, 800], '-tall') || undefined, width: 1200, height, album, caption, alt, sample: sample && envato(sample), keep };
}

/** One entry for each picture. How to swap one: docs/PHOTOS.md. */
export const photos = {
  batterAndBowler: photo('batter-and-bowler', 'Cricket', 'The ball is on its way', 'A batter waits at the stumps as the bowler runs in on an open ground'),
  cricketFromAbove: photo('cricket-from-above', 'Cricket', 'Cricket from above', 'Several cricket matches on a wide open ground, seen from the air', 'a-drone-shot-of-cricket-players-playing-a-practice-H79SM3M'),
  runners: photo('runners-on-the-ridge', 'Athletics', 'Five runners, one line', 'Five runners in a row on a grass ridge under a blue sky'),
  batter: photo('batter-on-an-open-ground', 'Cricket', 'Full swing', 'A batter in whites swings on an open ground with trees behind', 'player-batting-while-playing-cricket-on-field-AZASGBE', 'left'),
  runner: photo('runner-on-the-grass', 'Athletics', 'Morning laps', 'A runner alone on a wide grass ground, seen from behind', 'healthy-morning-running-male-athlete-on-the-green--A3ZA97H'),
  match: photo('match-in-play', 'Cricket', 'Waiting for the ball', 'A batter at the crease and two fielders on a green field', undefined, 'left'),
  longJump: photo('long-jump', 'Athletics', 'Over the sand', 'A long jumper in the air above the sand pit'),
  shoes: photo('running-shoes-on-grass', 'Athletics', 'On the grass', 'Running shoes landing on short grass'),
  kit: photo('bat-ball-and-helmet', 'Cricket', 'The kit', 'A helmet, a bat and a red ball lying on the ground'),
  knee: photo('knee-bandage', 'Care', 'First help', 'A player winding a white bandage round a knee'),
  paraJump: photo('para-long-jump', 'Athletics', 'Take-off', 'A long jumper with running blades in the air against the sun'),
  maidan: photo('matches-on-the-maidan', 'Ground', 'A city ground', 'Many cricket matches at once on a bare brown city ground', 'cricket-players-enjoying-a-game-on-a-hazy-morning--BVQT5V8'),
  runOut: photo('run-out', 'Cricket', 'Just in', 'A batter dives for the crease as the wicketkeeper bends to the stumps', undefined, 'right'),
  sunrise: photo('two-runners-at-sunrise', 'Athletics', 'Early start', 'Two runners on a grass slope with the sun low behind them'),
  helmet: photo('helmet-on-the-field', 'Ground', 'Between overs', 'A blue cricket helmet on the grass, players far behind', undefined, 'left'),
  waiting: photo('batter-waiting', 'Cricket', 'Bat up', 'A batter from the side, bat raised, trees low behind', undefined, 'left'),
  ball: photo('ball-on-the-grass', 'Ground', 'Red ball', 'A red cricket ball on short grass'),
  shadows: photo('runners-and-shadows', 'Athletics', 'Long shadows', 'Runners crossing the grass, seen from straight above with long shadows', 'silhouette-shadow-of-runners-on-grass-W7W6U4A'),
  bowlerRunning: photo('bowler-running-in', 'Cricket', 'The run-up', 'A bowler in whites running in across a wide green ground', undefined, 'right'),
  umpire: photo('umpire-and-bowler', 'Cricket', 'Behind the stumps', 'An umpire at the stumps as the bowler lets go of the ball', 'team-playing-cricket-on-pitch-against-sky-on-sunny-CH8DG53'),
  keeper: photo('batter-and-keeper', 'Cricket', 'Eyes on the ball', 'A batter and a wicketkeeper seen from above, their shadows on the pitch', 'high-angle-view-of-cricket-match-at-field-KP5SHPP'),
  ballInHand: photo('ball-in-hand', 'Cricket', 'Ready to bowl', 'A red cricket ball held in a bowler’s hand', 'cricket-player-holding-a-leather-ball-S5GGJA4', 'right'),
  startLine: photo('on-the-start-line', 'Athletics', 'On the line', 'A runner crouched with both hands on the start line', undefined, 'right'),
  coach: photo('coach-and-cones', 'Ground', 'Between the cones', 'A coach on a dry grass ground watching a group run between cones'),
  hands: photo('hands-together', 'Ground', 'All together', 'Players putting their hands together before a game'),
  flag: photo('runner-with-the-flag', 'Athletics', 'For India', 'A runner with a race number holds the flag of India behind him and shouts with joy', 'celebration-portrait-and-man-with-flag-of-india-or-YH73JAS', 'top'),
  trackStart: photo('ready-on-the-track', 'Athletics', 'Ready to go', 'A runner crouches on a red track with both hands on the ground', 'caucasian-young-man-athlete-running-exercise-on-a--9395Q6J'),
  keeperBoy: photo('young-keeper', 'Cricket', 'Behind the stumps', 'A young wicketkeeper in helmet, pads and gloves crouches behind the stumps', 'cricket-is-his-game-Z5D8GUR'),
  hurtKnee: photo('runner-holding-his-knee', 'Care', 'A sore knee', 'A runner sits on the track and holds his knee', 'young-runner-with-leg-injury-sitting-on-floor-of-r-22LFVB3'),
  laneCricket: photo('cricket-in-the-lane', 'Cricket', 'Cricket in the lane', 'Two boys play cricket on the sand between two brick walls in a village', 'two-boys-holding-skateboards-and-walking-down-a-na-MPPPJNH'),
  girl: photo('girl-on-the-trail', 'Athletics', 'Her morning run', 'A girl in a blue shirt runs along a line of green bushes', 'kid-practicing-trail-running-in-the-forest-R9F5YAU', 'right'),
  pupils: photo('hands-up-in-class', 'Ground', 'A hand up in class', 'Three children at their desks, one with a hand up to answer', 'a-group-of-young-girls-and-boys-in-a-classroom-cla-BK2AWK6'),
  brothers: photo('two-brothers', 'Ground', 'Two brothers', 'Two brothers in school uniform on a village ground, one with an arm round the other', 'two-indian-brothers-going-to-school-in-goa-outdoor-B5PHJG3'),
  offBlocks: photo('off-the-blocks', 'Athletics', 'Out of the blocks', 'A sprinter drives out of the starting blocks on a red track', 'the-race-is-on-full-length-shot-of-a-handsome-youn-YKK9UYH'),
  bend: photo('legs-on-the-bend', 'Athletics', 'Round the bend', 'Three runners in blue shorts, each in their own lane on the bend', 'group-male-runners-run-on-track-TYM3WVU'),
  pit: photo('over-the-pit', 'Athletics', 'In the air', 'A long jumper in a red top flies over the sand on an open ground', 'young-female-long-jumper-jumping-mid-air-at-sport--JNTZFK9'),
  girlOnLine: photo('girl-on-the-line', 'Athletics', 'On the line', 'A girl crouches on the start line with both hands on the track', 'children-having-sport-exercise-training-class-outd-3VMGVSN'),
  stopwatch: photo('stopwatch-at-the-track', 'Ground', 'Back to zero', 'A hand holds a stopwatch at zero beside a running track', 'sport-coach-and-closeup-of-hand-with-stopwatch-for-3SNZMEJ'),
  packedBag: photo('bag-ready-to-go', 'Ground', 'Packed the night before', 'An open black bag with white running shoes and a blue bottle of water inside', 'white-rollerskates-and-water-bottle-inside-open-bl-YV7W9F2'),
  blocks: photo('feet-in-the-blocks', 'Athletics', 'In the blocks', 'A sprinter’s shoes pressed against the starting blocks, seen from behind', 'mens-feet-on-starting-block-ready-PS6ZFB3'),
  captain: photo('captain-on-one-knee', 'Cricket', 'The captain gets ready', 'A batter in whites kneels on the grass and pulls on his gloves, his bat beside him', 'mid-thirties-male-cricketer-kneeling-on-grassy-fie-DCQ5JV6'),
  twoSides: photo('two-sides-one-pitch', 'Cricket', 'Two sides, one pitch', 'A batter and a wicketkeeper wait on a wide open ground, more players far behind', 'cricket-players-playing-match-at-field-on-sunny-da-6MDQBHK', 'right'),
  ballOnBat: photo('ball-on-the-bat', 'Cricket', 'Off the middle', 'A red ball meets the middle of a wooden bat', 'cricket-player-hitting-ball-PRTPGBK'),
  seam: photo('seam-in-the-fingers', 'Cricket', 'Along the seam', 'A bowler turns a worn red ball in his fingers before the next delivery', 'cricketer-holding-a-worn-cricket-ball-ready-to-bow-FQUWQAS'),
  pastBat: photo('ball-past-the-bat', 'Cricket', 'Past the bat', 'The ball has beaten the batter and is just above the stumps', 'close-up-of-ball-by-stump-against-batsman-FLXVZTU'),
  bails: photo('bails-on-the-stumps', 'Cricket', 'Bails on', 'Two wooden bails lie on top of three white stumps', 'close-up-of-bails-on-stumps-at-cricket-field-4B4F4CM'),
  backToCrease: photo('back-to-the-crease', 'Cricket', 'Back to the crease', 'A batter walks towards the stumps with his bat under his arm, trees behind the ground', 'male-batsman-walking-on-mown-pitch-wearing-white-k-PEBCMM3'),
  kitLaidOut: photo('kit-laid-out', 'Cricket', 'Everything for the match', 'White trousers and shirt, shoes, a ball, a bat and stumps laid out on the grass', 'ready-to-hit-the-pitch-high-angle-shot-of-cricket--DQGZKU7', 'right'),
  frontFoot: photo('front-foot-defence', 'Cricket', 'On the front foot', 'A right-handed batter steps forward to meet the ball, the stumps and fielders behind', 'young-man-playing-cricket-at-field-against-clear-s-B7K7LMK'),
  atTheStumps: photo('batter-at-the-stumps', 'Cricket', 'In front of the stumps', 'A right-handed batter stands before the stumps and looks up the pitch, hills behind', 'full-length-of-cricket-player-practicing-against-b-HVEMBAB'),
  atTheCrease: photo('batter-at-the-crease', 'Cricket', 'Bat up', 'A right-handed batter at the crease, bat raised, trees behind the ground', 'male-batsman-in-white-kit-standing-at-crease-near--FM6RCLM', 'left'),
  warmUp: photo('laughing-before-the-game', 'Ground', 'Before the start', 'Five young players in bright shirts laugh together under an open sky', 'four-indian-people-warming-up-outdoors-in-sport-we-NU2QNCG'),
  readers: photo('reading-on-the-grass', 'Ground', 'Reading together', 'Five students sit on the grass under a tree and read from a yellow book together', 'diverse-students-learning-together-on-campus-grass-DGTPYAR'),
  setBlocks: photo('set-in-the-blocks', 'Athletics', 'Set', 'A sprinter waits in the starting blocks, both hands behind the line', 'rearview-shot-of-an-unrecognizable-young-male-athl-ULGVVVH'),
  sandMark: photo('mark-in-the-sand', 'Athletics', 'The nearest mark', 'An official kneels at the long jump pit and marks where the sand was broken', 'sport-activity-outdoor-WBTR88B'),
  armsOut: photo('arms-out-warm-up', 'Athletics', 'Arms out', 'A runner in a yellow jacket warms up with his arms stretched out beside a field', 'young-man-in-yellow-windbreaker-embraces-spring-fi-VTJMT2R'),
  villageBoy: photo('boy-with-a-ball', 'Ground', 'A ball and a field', 'A boy throws a green ball on an open village field under a wide sky', 'indian-boy-playing-with-ball-on-the-field-4F9K27E'),
  threeRunners: photo('three-on-the-road', 'Athletics', 'Three on the road', 'Three men run side by side past a green slope', 'men-fitness-and-running-friends-in-a-road-for-trai-AV239MF'),
  handsAtLine: photo('hands-at-the-line', 'Athletics', 'Behind the line', 'Two hands and one red shoe wait just behind a white start line', 'athletic-man-in-starting-position-for-run-at-stadi-6PQRNDH'),
  gloves: photo('ball-into-the-gloves', 'Cricket', 'Into the gloves', 'A red ball lands in the gloves of the wicketkeeper beside the stumps', 'mid-section-of-wicketkeeper-catching-ball-behind-s-B6NGV5Y'),
  phonePark: photo('phone-in-the-park', 'Ground', 'A question on the phone', 'A man in a checked shirt looks at his phone beside a field', 'portrait-of-young-handsome-indian-man-in-park-usin-UZDU45L'),
  notebook: photo('notebook-on-the-grass', 'Cricket', 'Ready to score', 'An open notebook with a pen lies on short grass', 'close-up-view-of-blank-notebook-and-pen-on-green-g-MH5MV8P'),
  stand: photo('on-the-stand', 'Ground', 'From the steps', 'Two players on the wooden steps beside a ground, one looking at a phone', 'missed-the-game-catch-up-online-PXTZ4PN', 'right'),
  onThePhone: photo('phone-in-the-stands', 'Ground', 'A message from the stands', 'A smiling athlete in a black tracksuit types on his phone in front of yellow stadium seats', 'active-man-with-earphones-using-smartphone-at-stad-EU232FY'),
  phoneOnTheField: photo('phone-on-the-field', 'Ground', 'Phone in hand', 'Two hands hold a phone beside a sports field', 'app-field-and-person-with-a-phone-for-baseball-inf-BY7KPNU'),
  trophy: photo('trophy-in-the-air', 'Ground', 'The cup goes up', 'A team of boys lifts a trophy together against a blue sky', 'a-group-of-boys-in-soccer-team-shirts-holding-a-tr-K33M7JD'),
  laces: photo('tying-the-laces', 'Athletics', 'Laces first', 'Two hands tie the laces of a running shoe on a red track', 'active-senior-tying-running-shoes-on-track-promoti-YWG5MUR'),
  boundary: photo('boundary-and-stands', 'Cricket', 'Along the rope', 'A wide green cricket ground with low stands along its edge', 'cricket-ground-preparations-begin-ahead-of-npl-202-GJE8NFT'),
  groundAtNight: photo('ground-at-night', 'Cricket', 'Under lights', 'A cricket ground under floodlights at night, seen from the air', 'aerial-view-tu-stadium-floodlights-now-operational-RHHBJ3M'),
  outOfBreath: photo('runner-catching-breath', 'Athletics', 'Catching breath', 'A young runner rests with his hands on his knees beside a road', 'young-asian-man-having-streaching-before-jogging-i-ETFHCMG'),
};
