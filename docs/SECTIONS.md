# Page and section blueprint

This is the section list to build from. Facts come from `docs/FACTS.md`, SEO text from `docs/SEO.md`, brand and CSS rules from `CLAUDE.md`.
Hide a section that has no real content yet (testimonials, sponsors, counters, news). Never fill it with invented content.

## On every page
- Top bar, sticky header, breadcrumbs (not on Home), footer.
- WhatsApp button: fixed bottom right, 56px, `aria-label="Chat on WhatsApp"`. One click opens `https://wa.me/<number>` with a message for that page, in a new tab, `rel="noopener"`. No popup in between. Number lives only in `src/data/site.ts`; while it is missing, do not render the button.
- Back to top: 48px, directly above WhatsApp with a 12px gap. Appears after 400px of scroll, smooth scroll (instant with reduced motion), then moves focus to the top. Hidden while a menu or lightbox is open.
- On mobile pages with the sticky Register bar, both buttons sit above the bar. Respect `env(safe-area-inset-bottom)`. The footer gets bottom padding so nothing is covered.

## Sections by page
The site is information first (owner, 2026-12-29). No event dates, team counts, prizes, fees or "TBA" on any page; `src/links.test.tsx` guards this. People ask for the date on WhatsApp.
Services come from the trust deed and live in `src/data/services.ts`.
1. Home: Hero > Who we are (4 facts with outline icons in one plain open row; the owner found boxes and hanging cards too much) > Our services (one section: title and index stay on the left with a ball marking the service on show, 4 panels slide over each other beside them) > Programme line > Athletics half (distances to scale) > Cricket half (what a team needs) > How to enter > Legacy (public domain photograph in a turban, Punjab State Archives; owner, 2026-12-29, four years on a line) > Common questions (with the Ask us panel under the title) > Sponsors (once there are any) > Final CTA
2. About: Head > Life in four moments > Aims > Team > The trust on paper > CTA to Services
3. Services: Head > One block per service (what it includes, who it is for, ask on WhatsApp) with a jump list > How to ask for help > Common questions > CTA to Contact
4. Athletics: Head > Distances > Events explained > Age groups > How a meet runs > What to bring > Race the record > Event ticket > Questions > Practise your start > CTA
5. Cricket: Head > Pitch and bowling lengths > Tournament ticket > The game in short > How a match day runs > What to bring > Questions > Toss > CTA
6. Events: Filters > Tickets > When is the next one > CTA. Event detail: Head > At a glance > Events or game explained > How the day runs > What to bring > Questions > sticky Register bar on mobile
7. Register: two large panels with what to keep ready, each opening the Contact form with its subject picked > What happens next. No form here
8. Results (linked from the footer and Events): tables once there are results > How to read a race result > How to read a scorecard > CTA
9. Get involved: Head > Sponsor places > Help a player > Last call to the Contact form
10. News: Stories as a front page (first one large, each with its own picture) > Photos
11. Contact: Call, WhatsApp, email > The one form of the site with the message writing itself beside it, sent by WhatsApp or email > Office and map
Only the Contact page has a form (owner, 2026-12-29). Subjects and fields live in `src/data/topics.ts`; link with `contactLink(id)`.
Footer on every page: logo on white with full name and what we do, office, services, all pages, policies, registration number. Call, WhatsApp and email stand in one row above the lists; services and pages stand in two columns each; a ball rolls along one thin line to the stumps, and one bar below it holds the owner, the registration number and the policies. No large motto in the footer (owner, 2026-12-29); it stays in the top bar.
Last call on every page (`CtaBand`): the title runs in three numbered lanes up to a finish line. Social icons appear only once their address is in `site.ts`.

## Responsive behaviour
| Part | 360-639 | 640-1023 | 1024+ |
|---|---|---|---|
| Top bar | Full width. Runner, phone number, email icon | Motto, phone number, email icon; social icons from 768px | Motto, runner sprinting along a lane, phone, email (icon until 1280px), social icons. No event dates here |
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
- Page header: the lanes or crowd behind the drawing lean a little with the mouse (`data-depth`); key facts sit in a strip below (`facts`).
- Home hero: panels rise, a darker sheet comes up on hover, the ball turns and the runner moves with the scroll.
- Distances: runner and bar cover 200 m, 100 m and 8.95 m to one scale, a mark every 10 m.
- Age groups: five lanes, one runner each, at different speeds (`lanes`).
- Race the record (Athletics): world records in real time beside the visitor's own time. Check the records each season.
- Bowling lengths (Cricket): pick a length and see where the ball pitches, side view to scale.
- Get involved: pick a package and its place on the ground is painted.
- Facts strip and event facts: flip plates (`flap`). Tickets for events, tear line and all.
- Final CTA: the runner makes for the finish line; on Cricket the ball rolls at the stumps.
- Legacy: no effects, only a quiet fade. Life dates sit on one line to scale.
