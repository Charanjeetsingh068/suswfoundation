# Requirements and progress

> The first plan, kept for reference. The present state is in `docs/PROGRESS.md`, the present sections in `docs/SECTIONS.md`; where they differ from this file, they win.

Tagline: "One Effort For Nation – One Effort For Life"

## Not confirmed by the user yet
- Name and motto are settled by the deed and poster; see `docs/FACTS.md`.
- Domain name: use a placeholder in `src/data/site.ts`.
- Phone, WhatsApp, email, address, photos, rates, tournament details, trustees, UPI ID, 80G status.

## Build order
- [x] 1. Setup: config, test tooling, lint, `global.css` foundation, logo and fonts
- [x] 2. Data files, types and utils
- [x] 3. Shared UI: Button, Badge, SectionHeading, TricolorDivider (thin wavy saffron/white/green ribbon), Breadcrumbs, FormField, Seo, Reveal, TournamentCard, PointsTable
- [x] 4. Layout: top bar with motto, phone, email and social icons, sticky header with one CTA, mobile drawer, LiveScoreStrip under the header, floating WhatsApp button, rich footer (address, map placeholder, quick links, social, policies)
- [x] 5. Pages, in the order below
- [x] 6. Prerender, sitemap, robots, JSON-LD
- [ ] 7. Final check: Lighthouse, all breakpoints, keyboard

First version of all pages built 2026-12-23. Not built, on purpose: stadium page, demo live scores, testimonials, counters, payment step (no entry fee known), sponsorship deck download.

## Design direction: "Tricolor Stadium"
Two brand colours and two fonts; see Brand in `CLAUDE.md`, which overrides the original brief's gold accents. Navy hero with a slow sunburst in lighter navy tints behind the logo. Medal-style tournament cards: white, thin navy ring icon, small kesari star, status badge (Open / Closing Soon / Completed). Stadium section with a soft white floodlight glow. The legacy section stays quiet: large portrait, few words, no effects.

## Pages
The current page list is in `docs/SEO.md` (proposed, awaiting approval). It replaces the routes below: athletics and cricket each get a page, `/tournaments` becomes `/events`, `/live` becomes `/results`, gallery and news merge into `/media`, and `/stadium` is on hold until ownership is confirmed. The section details below still apply where the page exists.
`/register` starts with a choice: Athlete (individual: details, events and age group, documents, confirmation) or Cricket Team (the 5 steps below). Show a payment step only if there is an entry fee.
Results: athletics needs heats, time or distance and medal places; cricket needs fixtures and scorecards. With 32 teams, show a knockout bracket or group tables according to the confirmed format.

- [ ] `/` Home: hero ("Register Team" kesari, "Book Stadium" white outline), live/upcoming strip, 3 upcoming tournaments, impact counters (matches, teams, players, years), stadium preview and amenities, legacy and mission, sponsor strip with "Become a Sponsor", latest gallery, testimonials, final CTA
- [ ] `/about`: legacy of Shaheed Udham Singh, mission and vision, trustees/team grid, registration details, milestones timeline
- [ ] `/tournaments`: filters by status (Upcoming/Ongoing/Completed) and age group (U-14/U-16/U-19/Open/Corporate); cards with format, dates, venue, entry fee, prize, last date, slots left, status
- [ ] `/tournaments/:slug`: overview, eligibility (DOB cutoff, documents), rules, fixtures and points as HTML tables, teams, FAQ, sticky mobile "Register Team" button, breadcrumbs
- [ ] `/live`: today's matches, scorecards, points table, top run-scorers and wicket-takers, results archive by season
- [ ] `/register`: 5 steps with progress bar: Team details, Players, Documents, Payment, Confirmation; at most 5–6 fields per step, inline validation, progress kept in state
- [ ] `/stadium`: hero, capacity and pitch, amenities (floodlights, pavilion, changing rooms, washrooms, parking, canteen, scoreboard), rate card (slot by weekday/weekend), mock availability calendar with "Enquire on WhatsApp", booking rules, map placeholder, gallery
- [ ] `/sponsors`: audience numbers, packages (Title, Associate, Jersey, Boundary, Match) as comparison cards, past sponsors, deck download placeholder, enquiry form
- [ ] `/support`: where donations go, amount chips (₹500/₹1,000/₹5,000/custom), UPI QR placeholder, impact stories, 80G only as a TODO
- [ ] `/gallery`: albums by tournament/year, lightbox, lazy images, YouTube embeds
- [ ] `/news` and `/news/:slug`: date, category, share buttons, breadcrumbs
- [ ] `/contact`: phone, WhatsApp, email, address, map placeholder, form (name, mobile, purpose: Tournament/Stadium/Sponsorship/Other), office hours
- [ ] `/privacy`, `/terms`, `/refund-policy`, `/code-of-conduct`, `/safety-policy`: placeholder text
- [ ] Friendly 404 page

## At delivery
Run the dev server, fix all TypeScript and ESLint errors, and give a short summary of the folder structure and how to edit `src/data`.
