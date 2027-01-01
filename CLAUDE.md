# Shaheed Udham Singh Sports Welfare Foundation website

Static, data-driven React site for a public charitable trust in Ambala, Haryana. Focus: athletics and cricket, given equal weight.
**Start every session with `docs/PROGRESS.md`**: what is done, what is next, what the owner turned down. Update it at the end of the work.
Verified facts, unconfirmed points and private data rules: `docs/FACTS.md`. Read it before writing any content.
Section blueprint for every page, and the WhatsApp and back-to-top rules: `docs/SECTIONS.md`. Where it differs from `docs/REQUIREMENTS.md`, it wins.
The first plan, for reference only: `docs/REQUIREMENTS.md`.

## Stack
- Vite, React 18, TypeScript, React Router v6, lucide-react, react-hook-form + zod, react-helmet-async
- GSAP + ScrollTrigger for animation. No Framer Motion.
- Plain external CSS. No Tailwind, CSS modules, CSS-in-JS or inline styles.
- Vitest + React Testing Library + user-event + jest-axe for tests.
- No backend but one file: `public/send.php` mails the form to info@susswfoundation.org over SMTP (owner, 2027-01-01). Its password stands only on the server, in `susw-mail.php` above `public_html`. One short form, `MessageForm`, on Contact, Register and Get involved only (owner, 2027-01-01); other pages have buttons to it. WhatsApp is its second button. Razorpay is a placeholder; no real keys.

## Workflow: TDD, one component at a time
1. RED: write `Component.test.tsx` next to the component; run it and see it fail for the right reason.
2. GREEN: write the minimum code that passes.
3. REFACTOR: clean up with tests green.
4. RESPONSIVE: write its CSS mobile-first in the same step, and check 360, 768, 1024 and 1440px in a browser. Never leave responsive work for later.
5. A page is done only when `npm test`, `npm run lint` and `npm run build` all pass. Then update `docs/PROGRESS.md`.

What to test: behaviour the user sees (rendering from data, filters, form validation, step navigation, keyboard use, links), all of `utils/` and `hooks/`, data integrity (unique slugs, valid references, alt text present), and one H1 per page.
Never weaken or skip a test to make it pass. jsdom has no layout, so responsive behaviour is checked in a browser, not in unit tests.

## Folder structure
- `src/pages/<Page>/index.tsx` only composes sections; its sections live in `src/pages/<Page>/components/`.
- `src/components/layout` and `src/components/ui`: only components used by two or more pages, or by the layout.
- `src/content/blogs/`: one Markdown file per blog; how to add one: `docs/BLOGS.md`.
- `src/data/`: all other content, typed. `site.ts` holds name, motto, domain, phone and address.
- `images/`: original photos and films, swapped by the owner (`licensed/` holds full-size originals only while they are being cut, never in git); `npm run photos` makes the light versions in `src/assets`. `src/data/photos.ts` is their registry, `src/data/images.ts` the one for logo, team and portrait.
- `src/hooks`, `src/utils`, `src/types`, `src/routes/AppRoutes.tsx`.
- Tests sit beside the file they test.

## CSS
- Only one stylesheet: `src/styles/global.css`, imported once in `main.tsx`.
- Numbered sections: variables, reset, typography, layout, buttons/forms, shared components, one section per page, keyframes, reduced motion.
- Colours, heading sizes, spacing, radius and shadows are CSS variables, set once and reused. No raw hex outside the variables section.
- The page container is 1720px wide with 20px sides (`--container`, `--gutter`), asked for by the owner. Full-width blocks line up with it through `--wrap`.
- One gap between sections everywhere: `--section` (48px phone, 64px tablet, 80px desktop; owner). Two sections on the same ground share one gap, never two; the rule sits in the Layout section of global.css.
- BEM class names. Mobile-first with `min-width` breakpoints at 640, 768 and 1024px.
- Every page uses the shared `SectionHeading`, `Button`, `Badge` and card components, so headings and colours stay the same everywhere.

## Brand: professional, minimal, creative
- Two brand colours only: navy #0A2E86 (deep shade #071F5C) and kesari #C2410C (hover #9A3412).
- Light and minimal (owner, 2026-12-29): white and pale blue grounds with navy words. Solid navy only for the thin top bar, the banners and the last bar of the footer; kesari only for the main button, small marks and drawings. Pale panels redefine the colour variables once (section "Day" in global.css).
- Neutrals: paper #F4F6FB, surface #FFFFFF, ink #0B1530, muted #5B6475.
- Status only, never decoration: green #0B7A1F (open, success), red #D7261E (LIVE, deadlines, errors). Always pair with text or an icon.
- No gold in the UI. Gold appears only inside the logo image. Green and saffron appear together only in TricolorDivider, at most twice per page.
- About 80% white and pale blue, 15% navy, 5% kesari. At most one filled kesari CTA on screen: the header CTA is outlined while the hero CTA is visible.
- Kesari buttons use white text (5.2:1). Kesari on navy is 2.3:1, so give the button a white outline there and never use kesari text on navy. LIVE is white text on solid red.
- One font, self-hosted: Archivo (owner asked for a more professional look, 2026-12-29). Weights come from `--w-head`, `--w-strong` and `--w-mid`: 800, 700, 600, and one step lighter on a phone (owner, 2026-12-30). Phone sizes: 22px section title, 17px title inside it, 15px text, 14px small print. Headings in normal letters; capitals only for the motto.
- One idea per section, generous white space, one icon style (lucide outline), one card style, one radius, at most one soft shadow.
- Solid panels and drawings stay, now with photographs and one film of open grounds (owner, 2026-12-29). Home and About have licensed ones; the rest are watermarked samples, marked "Sample photo"; replace them before going live (`docs/PHOTOS.md`). No nets, turf boxes or indoor scenes.
- Creativity comes from drawings, solid colour panels, large type, photos and motion, not from extra colours.
- Logo source: `sussw-logo.png` (400x372, no SVG yet). Serve compressed WebP.

## UX and accessibility
- WCAG AA contrast, visible focus rings, touch targets at least 44px, body text 15px on a phone and 16px from 640px (owner, 2026-12-30); form fields stay 16px, so iPhones do not zoom in.
- Menus, drawer and lightbox work by keyboard, trap focus and close on Esc.
- Wide tables scroll inside their own box; the page never scrolls sideways.
- Forms have no preview of what is typed (owner, 2027-01-01: it pulls the eye away); one sheet, simple fields, one way to send.
- Forms show errors inline at the field, and going back never loses data.

## Animation
- CSS keyframes: LIVE pulse, panel rise, hover. GSAP: hero entrance, scroll reveals, counters, timeline.
- Never animate the same element with both. Animate `transform` and `opacity`.
- Respect `prefers-reduced-motion`. Content must be readable without JavaScript or animation.

## Speed
- Targets: mobile Lighthouse 90+, LCP under 2.5s. Report measured numbers only.
- Lazy-load routes, load GSAP after first content, load YouTube on click, the Google map on Contact by itself but lazily (owner, 2027-01-01).
- WebP images with width and height; lazy-load all except the hero image.

## SEO
- Ready titles, H1s and descriptions: `docs/SEO.md`. Use them as written.
- Prerender every route to static HTML at build time.
- One H1 per page, ordered H2/H3, unique title, description and canonical per page.
- Generate `sitemap.xml` and `robots.txt` from the data. Breadcrumbs on detail pages.
- JSON-LD for organization, stadium, breadcrumbs and blogs. Add tournament Event data only once real dates and venue exist.

## Honest content
- Never invent dates, fees, names, phone numbers, statistics, testimonials or 80G status. Use "TBA" and a TODO comment.
- Label mock scores "Demo". Do not claim a registration is complete when it was only prepared for WhatsApp.
- Player DOB and documents, often of minors, are sensitive: no real uploads until a secure backend exists.

## Must not look AI-made
Concept: ground markings. White chuna (lime) lines on navy ground. Track lanes, the cricket crease and the race bib are the visual language.
- Straight and simple: the owner rejected slanted cuts, tilted strips, diagonal stripes, light beams and ghost outline words. Use upright and level edges only; `Home.test.tsx` guards this.
- No logo in the home banner. It stays in the header. The banner is the film across the whole width, kept clear, with the words on the dark side and a typed line that stops within 5 seconds; four facts stand under it. The white header is at most 100px high (owner).
- No plain text-only pages either: use full-width halves (`.duo`), number strips, and a drawing from `src/components/drawings/` in a pale panel. Every page, policies and 404 too, opens with `PageHead`: a photograph or film with the words on its navy side, as on Home but lower (owner, 2026-12-30). About is about the foundation: Udham Singh gets one small section near its end.
- Text stays readable: no background line strong enough to compete with it.
- Runner silhouettes come from `sussw-logo.png`. Reuse them; do not add figures in another style. Udham Singh is shown on Home and About with the bearded portrait of the logo, chosen by the owner on 2026-12-30. The file was made with AI (OpenAI label inside it), so it always carries the credit "Portrait made with AI" and is never called a photograph. Real photographs, all public domain on Wikimedia Commons: Punjab State Archives (turban, no beard; used until 2026-12-30, in git) and Kirti, May 1929 (turban and beard, small and grainy).
- Scroll-linked artwork uses `data-drift` (percent sideways) or `data-spin` (degrees). Nothing moves on its own for more than 5 seconds, except the banner film; the owner wants no visible play or pause button on it, so the button shows only on keyboard focus. Never put boxes, tiles or mock-ups on top of photographs, and never overlap two photographs (owner).
- Interactive pieces live in `src/components/play/` and must teach something about the sport.
- The only gradient is the dark side of the banners, there so the words can be read.
- Do not use: decorative colour gradients or blobs, glass effects, glow, pill labels above headings, rows of identical icon cards, emoji, stock or AI-generated people, the same fade-up on every section, or slogans such as "Empowering the future".
- Every drawing carries real information: distances to scale, true pitch dimensions, 32 numbered team places.
- Layouts differ between sections. Prefer lines, large numerals and lists over boxes. Corners are square (2px at most).
- Copy is plain and specific: names, places, numbers. If a sentence would fit any other foundation, rewrite it.
- Every section and every photograph moves (owner, 2026-12-30), but not all in the same way: pick a named effect in `src/components/layout/motionEffects.ts` with `data-motion`. The legacy sections use only `quiet`. Content already in view never disappears to animate.
