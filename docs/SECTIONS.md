# Page and section blueprint

This is the section list to build from. Facts come from `docs/FACTS.md`, SEO text from `docs/SEO.md`, brand and CSS rules from `CLAUDE.md`.
Hide a section that has no real content yet (testimonials, sponsors, counters, news). Never fill it with invented content.

## On every page
- Announcement bar (next event), sticky header, breadcrumbs (not on Home), footer.
- WhatsApp button: fixed bottom right, 56px, `aria-label="Chat on WhatsApp"`. One click opens `https://wa.me/<number>` with a message for that page, in a new tab, `rel="noopener"`. No popup in between. Number lives only in `src/data/site.ts`; while it is missing, do not render the button.
- Back to top: 48px, directly above WhatsApp with a 12px gap. Appears after 400px of scroll, smooth scroll (instant with reduced motion), then moves focus to the top. Hidden while a menu or lightbox is open.
- On mobile pages with the sticky Register bar, both buttons sit above the bar. Respect `env(safe-area-inset-bottom)`. The footer gets bottom padding so nothing is covered.

## Sections by page
1. Home: Hero (words on cream, one upright panel per sport, no logo) > Numbers strip > Athletics half and half > Cricket half and half (podium) > Beat the gun (reaction test) > How to enter (runner passes 3 steps) > Legacy half and half (engraved portrait) > What we do (4 columns) > Sponsors (once there are any) > Final CTA
2. About: Page hero > Legacy story > Aims > Team grid > Trust details > Timeline
3. Athletics: Hero > Event cards (100 m, 200 m, long jump) > Age group table > Eligibility and documents > Day schedule > FAQ > CTA
4. Cricket: Hero > Quick facts (teams, format, venue, date) > Prize podium > Rules > Bracket or groups > FAQ > CTA
5. Events: Filters (sport, status) > Event cards > Past events
   Event detail: Hero > Quick facts > Schedule > Eligibility > Rules > Venue map > FAQ > sticky Register bar on mobile
6. Register: Choose Athlete or Cricket Team > Steps with progress bar > Review > Send on WhatsApp > What happens next
7. Results: Sport tabs > Event picker > Athletics table (rank, name, club, time or distance) or cricket fixtures, scorecard, points > Past results
8. Get Involved: Two paths (Sponsor / Support) > Sponsor packages > Where support goes > How to give > Enquiry form
9. Media: Tabs (News, Photos, Videos) > Card grid > Lightbox
10. Contact: Call, WhatsApp, visit cards > Form > Map (loads on click) > Office hours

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

## Creative ideas, one per section
- Hero: the two panels rise into place.
- Athletics: running-track lanes draw across the section on scroll; long jump shown as a distance line.
- Cricket: ball follows a seam-stitch line; prize podium rises.
- How to register: relay baton moves from step 1 to 3.
- Timeline: track lane fills as you scroll.
- Legacy: no effects, only a quiet fade.
