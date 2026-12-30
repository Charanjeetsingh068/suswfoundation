# Photos and the film: sample files and how to swap them

All of these are watermarked samples from Envato (owner, 2026-12-29), for looking at the design only. **Replace every one with a licensed file or our own photo before the site goes live.** `npm run build` lists how many are left. They are not our own events or players, so each shows "Sample photo".
Our matches are played on open grounds: no indoor nets, turf boxes or stadium lights in the pictures.

| File in `images/photos/` | Where it shows | Envato ID | Address |
|---|---|---|---|
| `batter-and-bowler.jpg` | Home banner (film and its still), Gallery | 6X96YTM | https://elements.envato.com/bowler-delivering-ball-during-cricket-match-6X96YTM |
| `cricket-from-above.jpg` | Gallery (still of the second film) | H79SM3M | https://elements.envato.com/a-drone-shot-of-cricket-players-playing-a-practice-H79SM3M |
| `runners-on-the-ridge.jpg` | Home athletics, Gallery | 3BQQ8P3 | https://elements.envato.com/group-of-runners-training-in-a-park-side-view-3BQQ8P3 |
| `batter-on-an-open-ground.jpg` | Home cricket, Gallery | AZASGBE | https://elements.envato.com/player-batting-while-playing-cricket-on-field-AZASGBE |
| `runner-on-the-grass.jpg` | Athletics header, Home: how to enter, Gallery | A3ZA97H | https://elements.envato.com/healthy-morning-running-male-athlete-on-the-green--A3ZA97H |
| `match-in-play.jpg` | Cricket header, Home: how to enter, Gallery | WQMUL8B | https://elements.envato.com/cricket-match-at-grassy-field-WQMUL8B |
| `long-jump.jpg` | Home and Services: competitions, Gallery | 33J64K7 | https://elements.envato.com/long-jump-athlete-in-the-air-33J64K7 |
| `running-shoes-on-grass.jpg` | Home and Services: coaching, Gallery | ELJ8DNE | https://elements.envato.com/running-is-always-a-great-exercise-ELJ8DNE |
| `bat-ball-and-helmet.jpg` | Home and Services: player support, Gallery | XHELEEJ | https://elements.envato.com/cricket-equipments-on-green-grass-XHELEEJ |
| `knee-bandage.jpg` | Home and Services: injury help | PTUPYSF | https://elements.envato.com/sprain-PTUPYSF |
| `para-long-jump.jpg` | Services: sport for everyone, Gallery | 89AVMT3 | https://elements.envato.com/front-view-of-sport-man-athlete-prosthesis-legs-ju-89AVMT3 |
| `matches-on-the-maidan.jpg` | Gallery header, Services: community | BVQT5V8 | https://elements.envato.com/cricket-players-enjoying-a-game-on-a-hazy-morning--BVQT5V8 |
| `run-out.jpg` | Home gallery strip, Gallery | L8GQ4BU | https://elements.envato.com/cricketers-L8GQ4BU |
| `two-runners-at-sunrise.jpg` | Home gallery strip, Get involved, Gallery | 9GMTJCZ | https://elements.envato.com/two-people-enjoying-a-run-in-the-serene-outdoors-a-9GMTJCZ |
| `helmet-on-the-field.jpg` | Home gallery strip, Gallery | MKF2CFR | https://elements.envato.com/a-cricket-helmet-rests-on-a-lush-green-field-MKF2CFR |
| `batter-waiting.jpg` | Home gallery strip, Gallery | NDZH6MS | https://elements.envato.com/side-view-of-cricket-player-batting-while-playing--NDZH6MS |
| `ball-on-the-grass.jpg` | Home gallery strip, Gallery | UUW38X9 | https://elements.envato.com/red-cricket-ball-seen-on-grass-UUW38X9 |

Films, each with the same Envato address as its still:
- `images/videos/batter-and-bowler.mp4`: Home banner and Gallery, 6X96YTM (seconds 1.3 to 10.8 of the clip).
- `images/videos/cricket-from-above.mp4`: Gallery, H79SM3M.

## To swap one
1. Put the new file in `images/photos/` under the **same name** (.jpg, .png or .webp; delete the old one). At least 1200px wide, main subject near the middle. Film: same name in `images/videos/`, .mp4, 960px wide, 10 to 15 seconds, no sound, under 2.5 MB.
2. Run `npm run photos`. It cuts and shrinks everything for the site.
3. In `src/data/photos.ts` delete the Envato address at the end of that line, so "Sample photo" goes away. If the picture shows something else, change its caption and description there too.

To add a new gallery photo: put it in `images/photos/`, run the command, add a line in `src/data/photos.ts` and its name to the list in `src/data/gallery.ts`.
Photos of children need the written permission of a parent.
