# Page and section blueprint

This is the section list to build from. Facts come from `docs/FACTS.md`, SEO text from `docs/SEO.md`, brand and CSS rules from `CLAUDE.md`.
Hide a section that has no real content yet (testimonials, sponsors, counters, news). Never fill it with invented content.

## On every page
- Top bar, sticky header, breadcrumbs (not on Home), footer.
- WhatsApp button: fixed bottom right, 56px, `aria-label="Chat on WhatsApp"`. One click opens `https://wa.me/<number>` with a message for that page, in a new tab, `rel="noopener"`. No popup in between. Number lives only in `src/data/site.ts`; while it is missing, do not render the button.
- Back to top: 48px, directly above WhatsApp with a 12px gap. Appears after 400px of scroll, smooth scroll (instant with reduced motion), then moves focus to the top. Hidden while a menu or lightbox is open.
- On a phone held upright, a slim white bar at the bottom holds Call and WhatsApp in place of the round button, so nothing lies over the words (owner, 2026-12-30). Sideways, the round WhatsApp button stays.
- Respect `env(safe-area-inset-bottom)`. The footer gets bottom padding so nothing is covered.

## Sections by page
The site is information first (owner, 2026-12-29). No event dates, team counts, prizes, fees or "TBA" on any page; `src/links.test.tsx` guards this. People ask for the date on WhatsApp.
Services come from the trust deed and live in `src/data/services.ts`.
1. Home: Hero (full-width film of a match on an open ground, words on its dark side, on a phone and tablet the film fills the top and runs out into the dark ground under the words; a phone shows the title, one sentence and Register now (owner, 2026-12-30), a line that types itself once) > Who we are in one breath, with four plain facts on thin lines beside it, two by two on a phone, and no pictures (the owner found photo tiles too much here): Athletics, Cricket, Education (goes to that section of Services), Two sports (owner, 2026-12-30) > Our services (title and index stay on the left with a ball marking the service on show; panels with a photograph slide over each other; on a phone four rows, one open at a time with its picture, no swiping (owner, 2026-12-30)) > Both sports in one full section on the pale ground (`Sports.tsx`; one large photograph, wiped across to the sport you point at or tap, the words of both always beside it, on a phone under it; no strip about other work above it) (owner, 2026-12-30) > How to enter (two photographs, the chosen one opens wide and sets the questions and the link, on a phone two plain buttons; under them the runner ticks three marks on one line, each step with its own thin rows of information that follow the choice) > Gallery strip (one tap opens a photo large; on a phone all five at once as a mosaic, one of them standing). The team is shown on About only (owner, 2026-12-30) > Support a player (what a gift pays for, one button to Get involved) > Legacy, on white as the owner asked (his archive photograph large in the middle, why we carry his name on the left, his four years on a drawn line on the right) > Three questions, with a link to the rest on Services > Sponsors (once there are any) > Final CTA (words on white above the last metres of a race) > Footer (one navy ground: name and contact, then lists)
Inner pages follow Home (owner, 2026-12-30). Every banner is a photograph or film that runs out into the navy ground the words stand on (`PageHead`); the banner is lower than on Home, and every page has one, policies and 404 too. Steps are numbers in rings on one line (`RunOrder`). A photograph beside words is `Duo`; the two sports side by side are `Panels`. No photograph is the banner of two pages.
2. About (owner, 2026-12-30: about the foundation, not about Udham Singh): Banner (hands together, "A sports trust from Ambala") > Who we are (one large light statement, two photographs, four facts) > Four aims, one open with its own photograph > The nine who started it (twelve equal places, the title takes three) > The trust on paper, set out like its letterhead: emblem and name, four facts, then the deed: front page as tall as the text beside it, gliding through pages 1 to 5 on hover, six promises, public copy to read. No papers that do not exist yet > Whose name we carry, one small section with his portrait > CTA to Services.
3. Services (owner, 2026-12-30: first of all clear which services there are): Banner > "Our services", all by name and one line, without numbers or a count (owner) > One section per service, about one screen high, with its own layout but always in the same order (name, what it is, who it is for, then the rest; on a phone the words come before the picture): Competitions, Coaching (first, then), Player support (four drawn icons), Injury (three stops, the runner walks the line with the scroll), Sport for everyone (three photographs of one size), Education and welfare (education first, words beside one photograph, the two lists under them; no page of its own until there is work to show) > "What do you need?", the six in the visitor's own words as lanes that open; a click opens the form on that subject > How to ask for help > CTA to Contact. No photograph twice
4. Athletics: Film banner with facts > Results once there are any > Three events (each with its own large photograph, picture and words changing sides) > How far is it? (one scale) > Age groups (a girl on the start line beside the five lanes) > How a meet runs (steps beside the stopwatch) > What to bring > Before you enter beside Reading a race result > Race the record > Practise your start > CTA. What people need comes before the games (2026-12-30)
5. Cricket: Banner with facts > Fixtures and results once there are any > The game in short > Pitch and bowling lengths > How a match day runs > What to bring > Toss > Before you enter beside Reading a scorecard > CTA
6. Events: Banner > The two events as panels, each leading to its sport page and to the form > When is the next one, on WhatsApp > CTA. No page per event: it said the same as the sport page
7. Register: Banner > Two panels with what to keep ready, each opening the Contact form with its subject picked > What happens next. No form here
8. Questions (`/faq`): Banner > Every question of the site by subject, beside two ways to ask > CTA. Linked from Home, Services, Register and the footer
9. Get involved: Banner with facts > Sponsor places > Help a player > Last call to the Contact form
10. News: Banner > Stories as a front page (first one large, each with its photograph) > CTA to Gallery. A story: Banner > Text > Read next
11. Contact: Banner > Call, WhatsApp, email in one row > The one form of the site with the message writing itself beside it, sent by WhatsApp or email > Office and map
12. Gallery: Banner > Filters > Wall of photos, opens large with buttons, arrow keys and swipe > Films > CTA
Only the Contact page has a form (owner, 2026-12-29). Subjects and fields live in `src/data/topics.ts`; link with `contactLink(id)`.
Space between sections, on every page: `--section`, 48px on a phone, 64px on a tablet, 80px on a desktop (owner, 2026-12-29). Two sections on the same ground share one gap, half from each; where the ground changes, each side has the full gap.

On a phone (under 768px, or held sideways) there is no top bar; back to top is 44px and stands above the bottom bar at the right edge (owner, 2026-12-30); the menu holds only the pages and Register (owner, 2026-12-30), as Call and WhatsApp stand in the bar at the bottom. They show after the first scroll, so they never cover the banner's buttons.

Footer on every page: light (`--paper`) and short (owner, 2026-12-29). One row: logo with full name and what we do, services, all pages, contact. Under it the edge of an open ground (`Maidan.tsx`: trees, floodlights, pavilion) with a ball rolling to the stumps, then one navy bar with the owner, the registration number and the policies (on a phone neither the footer nor the menu lists the policies; owner, 2026-12-30). No large motto; it stays in the top bar.
Last call on every page (`CtaBand`): runners cross three plain lanes towards one kesari finish line; no chequered strip (owner). Social icons appear only once their address is in `site.ts`.

## Responsive behaviour
| Part | 360-639 | 640-1023 | 1024+ |
|---|---|---|---|
| Top bar | Hidden; Call and WhatsApp are in the bottom bar | Motto, phone number, email icon; social icons from 768px | Motto, runner sprinting along a lane, phone, email (icon until 1280px), social icons. No event dates here |
| Header | Emblem only (no name beside it), 84px tall; Register, menu button | Same, 104px from 768px | Full nav; emblem 128px from 1440px. Shrinks once the page scrolls |
| Hero | Logo, text, buttons stacked; one athlete image | Text and logo | Runner, logo, batter in 3 columns |
| Cards | 1 column | 2 columns | 3 columns (sport cards 2) |
| Tables | Rows as cards for results; scroll box for points | Table | Table |
| Bracket | One round at a time with tabs | Scroll box | Full bracket |
| Forms | 1 column, full-width buttons | 2 columns for short fields | Max width 720px |
| Section padding | 48px | 64px | 96px |

## Motion and interaction, one idea per section
Mechanics follow React Bits (split text, rolling counter, scroll stack, stepper), rebuilt with our own GSAP and CSS. No extra library.
- Every page: titles rise word by word; a runner on the header's lower edge shows how much of the page is read (`.read-lane`, CSS scroll timeline).
- Page banner: the picture fills it, key facts sit in a pale strip below (`facts`). Only Athletics has a film.
- Home hero: the film fades in over its still after the page has loaded (on every screen, not on slow or data-saving connections; the banner has no visible pause button (owner), only one that appears for keyboard users) and comes closer on scroll; the help line types itself once, under 5 seconds.
- Photographs settle into their frame with the scroll (`settle`); gallery pictures open from the bottom edge (`shutter`).
- Distances: runner and bar cover 200 m, 100 m and 8.95 m to one scale, a mark every 10 m.
- Age groups: five lanes, one runner each, at different speeds (`lanes`).
- Race the record (Athletics): a slider sets the visitor's time and a big number says how many metres they are behind (even speed assumed) when the record holder finishes; the race can also be run in real time. Practise your start: three plain steps, one round button that changes colour (blue Start, pale Wait, green Go, red Too early) and beside it a clock and bar that run live from Go to the tap, with bars for a top sprinter and your best on a scale that grows with your time. Steps never look like buttons (owner). Before 2026-12-30: world records in real time beside the visitor's own time. Check the records each season.
- Bowling lengths (Cricket): pick a length and see where the ball pitches, side view to scale.
- Get involved: pick a package and its place on the ground is painted.
- Facts strip and event facts: flip plates (`flap`). Tickets for events, tear line and all.
- Final CTA: the runner makes for the finish line; on Cricket the ball rolls at the stumps.
- Legacy: no effects, only a quiet fade. Life dates sit on one line to scale.
