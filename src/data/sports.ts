/** How each sport works, in plain words. General rules of the sport, not our own conditions. */
export const athleticsGuide: { title: string; text: string; rows: [string, string][] }[] = [
  { title: '100 metres', text: 'One straight, up to eight lanes, one runner in each. You start from a crouch. Moving before the gun is a false start.', rows: [['Start', 'Crouched, on the straight'], ['Won by', 'The lowest time']] },
  { title: '200 metres', text: 'Half a lap. It starts on the bend, so the outer lanes start further forward and everyone runs the same distance.', rows: [['Start', 'Crouched, on the bend'], ['Won by', 'The lowest time']] },
  { title: 'Long jump', text: 'Sprint, take off from the board, land in the sand. The jump is measured to the nearest mark you leave, so do not fall back.', rows: [['Start', 'Run up to the board'], ['Won by', 'The longest fair jump']] },
];
export const cricketGuide = [
  { title: 'Eleven a side', text: 'One team bats, the other bowls and fields. Then they change over. The side with more runs wins.' },
  { title: 'Six balls an over', text: 'A bowler bowls six fair balls from one end. Then another bowler takes over from the other end.' },
  { title: 'Five ways out', text: 'Bowled, caught, leg before wicket, run out and stumped are the usual ways to lose your wicket.' },
  { title: 'Two umpires', text: 'One stands behind the bowler’s stumps, one at square leg. Only the captain speaks to them about a decision.' },
];
/** How to read the results we publish. */
export const athleticsTerms: [string, string][] = [
  ['Time', 'Seconds, to two decimals. The lower time wins.'],
  ['Distance', 'Metres and centimetres. The best fair jump counts.'],
  ['Wind', 'Metres per second. More than 2.0 from behind and the mark is no record.'],
  ['DNS', 'Did not start.'],
  ['DQ', 'Disqualified, for example after a false start.'],
];
export const cricketTerms: [string, string][] = [
  ['148/6', '148 runs scored, 6 wickets lost.'],
  ['(18.2)', 'The innings lasted 18 overs and 2 balls.'],
  ['Won by runs', 'The side that batted first won.'],
  ['Won by wickets', 'The side that batted second won.'],
  ['Net run rate', 'Runs scored an over, less runs given away an over. It separates teams level on points.'],
];
