# Where the project stands

**Read this first in a new session.** It says what is done, what is next and what went wrong before. Rules are in `CLAUDE.md`, facts in `docs/FACTS.md`, the sections of every page in `docs/SECTIONS.md`, photos in `docs/PHOTOS.md`, titles in `docs/SEO.md`. This repository is public: nothing private belongs in this file.

Last updated: 2027-01-01. Pushed to `main` on that day with everything below; see `git log` for the last commit.

## Start here
1. Read this file, then `docs/FACTS.md` before writing any words, and the page's line in `docs/SECTIONS.md`.
2. `git status` and `git log -5`: is anything not pushed yet?
3. `npm run dev` (port 5173), or look at the finished build: `npx vite preview --base=/susw/ --outDir dist-susw --port 4174 --strictPort`, then `http://localhost:4174/susw/`.
4. Do not redesign finished pages. Change only what the owner asks for.

## Pages
| Page | State |
|---|---|
| Home | Done, approved step by step by the owner. Do not change its look or the shared font sizes |
| About | Done: about the foundation, one small Udham Singh section, trust deed pages |
| Services | Done: "Our services", one section each, `#education` is linked from Home |
| Athletics | Done 2026-12-30, pushed at the owner's request |
| Cricket | Done 2026-12-31, pushed to `main` at the owner's request |
| Events and a page per event (`/events/<slug>`) | Redone 2026-12-31, all from `src/data/events.ts`; its buttons lead to the form on Register |
| Gallery | Redone 2026-12-31: photo wall with figure tabs, small cinema |
| Blogs (`/blogs`) and a page per blog (`/blogs/<slug>`) | Redone 2026-12-31 as News, renamed 2027-01-01 by the owner; `/media`, `/news` and `/news/<slug>` lead to the new addresses inside the app. A blog is one file in `src/content/blogs`; how to add one: `docs/BLOGS.md`. Five of the seven stories explain rules and were written by Claude: the owner should read them before going live |
| Register, Get involved, Contact | Redone 2027-01-01, each with the same short form. Same look for every form, without a preview. The Google map shows at once, on Aradhya Enclave, not the exact plot |
| Questions | Built in the common look with a photo banner. Not yet redone in detail |
| Policies, 404 | Built, with photo banners. The policy text needs the owner's check before going live |

## Waiting for the owner
- Licensed Envato files for every photo marked **sample** in `docs/PHOTOS.md`, and for the Athletics and Gallery films. Must be replaced before going live.
- A yes to `susswfoundation.org` as the live domain (it stands in the Google profile and shows "Coming soon"), for `url` in `src/data/site.ts`. Until then there is no `sitemap.xml` and no canonical link; the build says so.
- The registration certificate, to confirm the number (see `docs/FACTS.md`), the signed deed, Instagram and YouTube addresses if there are any, the exact Google Maps pin of the office, and the address of the second place the owner wants on the map (add it to `places` in `src/data/site.ts`, nothing else is needed).
- Is any education work already running? The page must not claim more than is true.
- Does the foundation really offer coaching, ground booking, player support and education now, or only matches? The owner said on 2027-01-01 that it only holds matches and keeps entries. Kit was taken out everywhere; the rest waits for the answer.
- A yes or no to updating `react-router-dom` to 7 and `zod` to 4. Both are major versions: read the change notes and run every check.
- The Google Business Profile has no address and no phone number, so Google puts its pin in the middle of India. Facebook shows another phone number (089013 93939) than the site. The owner has to settle both.

## Still to do
- After the ZIP is uploaded to Hostinger (`public_html/susw`): check the live site and measure Google's mobile speed score. No score has been measured for the present build.
- Test on a real phone and in Safari. So far everything was checked in Chrome at set widths.

## How the owner works
- Writes Hinglish and sends screenshots (prnt.sc). Answer in short, simple Hinglish with small tables.
- A screenshot may show an older build. Compare it with the present page before changing anything.
- Ask before every push to `main`, before installing a package, and before spending anything. Free resources only.
- Wants to see each change in the browser, on phone, tablet and desktop, before calling it finished.

## What the owner turned down, so do not do it again
- Dates, prices, team counts, "TBA", or a number of services.
- Boxes on photographs, overlapping photographs, slanted shapes, uneven hanging cards, swipe rows on a phone.
- Large empty areas, very bold type, big buttons and long banners on a phone, too much on one page.
- A preview beside a form (chat, entry slip, a name painted on the ground): it pulls the eye away from the fields. A map behind a button. A drawing where a real photograph could stand.
- Long forms with many choices. The enquiry goes with a name and a number, the rest is a talk.
- Obvious foreigners in photos; one person touching another's skin; boys and girls mixed in the coaching picture; an object instead of a real player for injury help; heads cut off by the crop.
- The same photograph on several pages. Each page gets its own.
- Controls that do not explain themselves. From the Athletics games:
  - Only things that can be pressed may look like buttons. Outlined step boxes were pressed and "did not work".
  - The button itself says what to do now, in words and not by colour alone.
  - Everything beside it must visibly react. A bar with a fixed end of 0.5 s was always full, so it looked broken.
  - A double click must not count as a mistake.
  - Try slow, wrong and missing input too, not only the perfect case.

## Before saying "done"
1. Test first, then code (`CLAUDE.md`, Workflow). Use the interactive parts with a real mouse as well.
2. `npm run lint` and the tests. The suite is faster in three parts at once: `npx vitest run --shard=1/3`, `2/3`, `3/3`. Under heavy load an accessibility test can time out after 5 s; run that part again alone before believing it.
3. Look at the page at 320, 360, 390, 430, 600, 768, 820, 844x390, 1024, 1280, 1440 and 1920px: no sideways scroll, no cut or overlapping words, no gaps. 768 and 1024 are where layouts broke most often. In one browser tab open at most three or four frames at a time; more has frozen Chrome.
4. `npm run build:susw`, then the ZIP. Run it in its own subshell, from the project root:
   `(cd dist-susw && rm -f ../dist-susw.zip && /c/Windows/System32/tar.exe -a -c -f ../dist-susw.zip *)`
   `index.html` must lie at the top of the ZIP, not in a folder.
5. Update this file, `docs/SECTIONS.md` and `docs/PHOTOS.md`.

## Never commit
`docs/trust-deed.pdf` (private, git-ignored), full-size Envato originals, `.env` files, `dist*` folders, ZIP files, `tsconfig.tsbuildinfo`.

## New photos from Envato
Search with "indian", look at the faces large, avoid pictures already in `docs/PHOTOS.md`. Put the watermarked preview in `images/photos/`, add a line in `src/data/photos.ts` with its Envato address and a row in `docs/PHOTOS.md`, set the crop in `scripts/photos.mjs` if needed, then `npm run photos`.

## Diary
- **2026-12-23** First version of all pages.
- **2026-12-29** Information first, one form on Contact, light look, film banner, photographs and gallery.
- **2026-12-30** Phone redesign; inner pages with photo banners; trust deed on About; licensed photos on Home and About; Services made clear; Education section; smooth scroll on links; WhatsApp texts in simple English.
- **2026-12-30** Athletics: three events with large photos, one distance scale, age groups beside a girl on the start line, meet day, what to bring, "Race the record" with a slider, "Practise your start" with a live clock.
- **2026-12-31** Cricket page redone with 8 sample photos. The owner sent back four sections (six balls, fielders, pitch, toss): they were rebuilt as scenes. Turned down on the way: a ground whose boundary runs out of the picture, several ways to play at once, small plain buttons. The F: drive has a damaged file system (needs `chkdsk F: /f`, back up first), so the work is in `C:\Users\CHARANJEET SINGH\susw-foundation-work`.
- **2026-12-31** Cricket tested in real Chrome and Edge at 12 widths with real clicks. Fixed: names covering each other on the ground, a touched button that kept its hover look on a phone, a coin that lost its top edge for a moment (3D turning in Chrome and Edge, now a flat squeeze: do not go back to `rotateX`), GSAP warnings from the closing lane. Firefox and Safari are not installed here and not tested.
- **2026-12-31** Events page (tickets, ask for the next date) and a page per event. The owner asked for the entry form on the event itself, so entries left the Contact page, and every "enter" button of the site now leads to `/events/<slug>#entry`. Tried with extra events in the data (running, dated, finished, a very long name) and taken out again. Checked in Chrome and Edge at 12 widths. When testing the build from Git Bash, start the preview with `MSYS_NO_PATHCONV=1` or PowerShell: Git Bash rewrites `--base=/susw/`, every page is then a 404 and the check looks clean. Photos on Envato were unavailable that day, so existing ones are used.
- **2026-12-31** Events, sent back by the owner: a left-handed batter in the banner (now right-handers in the Events pictures) and a packing list to tick that led nowhere (now a list with reasons and one button that sends it on WhatsApp). A control must give the visitor something.
- **2026-12-31** Gallery redone: a photo wall that rearranges itself, albums as figures on a ground line, a small cinema. The owner did not want the section "A day at the ground", nor boxed filter buttons. 21st.dev gallery section looked at for ideas; no code taken. Left-handed batters left out of the wall.
- **2026-12-31** News redone: seven stories, each its own file, page, photo and share buttons. GoSports, Laureus and the 21st.dev blog section looked at for ideas; no code or text taken. Start and long jump rules checked against the World Athletics rule book; the cricket ones were not, the MCC site did not answer.
- **2026-12-31** News list made simpler (owner): cards in columns, six to a page, page numbers below (`Pagination`). Turned down: one large story with small ones round it, and a plain list of headlines. "Read next" is now "More athletics stories" or "More stories", after what stands there.
- **2027-01-01** News renamed to Blogs (owner), with new addresses and banner. Turned down for the banner: a man with a newspaper, and one boy writing under a tree; now five students reading on the grass. Blogs checked in Chrome at 12 sizes, each blog page at 320, 768 and 1024px. The touch area of the breadcrumb links was 38px high, now 44px on every page.
- **2027-01-01** Register, Get involved and Contact built again, then changed after the owner's look: previews removed from every form, one shared form sheet, real photographs for the ways to help, new Contact banner, Google map without a press. After many files change at once the dev server can serve a half-written one and the page stays blank: save that file again and reload.
- **2027-01-01** Forms cut down to one short one on Contact, Register and Get involved (owner); kit taken out of the site; policy pages rebuilt; footer lists every page; Facebook and Google profile linked; a test follows every link.
- **2027-01-01** Items 1 to 20 of the owner's Envato list are in place: both banner films (Cricket, Athletics, each with a small copy for phones) and 18 photographs; four unused samples removed; 29 samples left. Banners got a 1040px size and the header a 200px logo. Lighthouse on the finished build, one run a page, on this computer: mobile 96 to 100, desktop 100; accessibility, best practices and SEO 100.
- **2027-01-01** The form mails to info@susswfoundation.org: `public/send.php` (own SMTP code, no library), password in `susw-mail.php` above `public_html` on Hostinger, typed there by the owner. The mailbox is a free trial until 2028-01-01 with auto-renewal off. Tested with a pretend server only; PHP is not installed here, so the first real mail has to be tried on the live site after the owner uploads build v3.
- **2027-01-01** The site is live at the root, https://susswfoundation.org/ (the owner deleted the old /susw folder). `site.url` is set, so canonical links and sitemap.xml are on. Build with `npm run build` (folder `dist`), no longer `build:susw`.
- **2027-01-01** Form mail tested live. Written in base64 it went to Spam (SPF, DKIM and DMARC all passed); since `send.php` writes plain text, three of three reached the Inbox, one of them in Hindi. The white page "Checking your browser" on a first visit was the check of the Hostinger CDN: Performance > CDN > Security level went from Medium to Low, as the owner asked. Low did not stop it: a new Chrome profile still waits 3 to 4 seconds. Next step is "Essentially off", once the owner agrees.
- **2027-01-01, later** The owner moved the site back into /susw for now and will move it to the root later. A build works only at the address it was made for: `npm run build:susw` for the folder, `npm run build` for the root. Live now: the /susw build, form tested there. Canonical links and share image already name the root, which is empty until the move. The "Checking your browser" page no longer came up in two new Chrome profiles; the owner was setting the CDN level to "Essentially off" themselves.
- **2027-01-01, DNS** MX, SPF, DKIM and DMARC are right in the Hostinger panel, on both name servers, at Cloudflare and Quad9. Google DNS still answered with the old "no mail" records, so mail to and from Gmail may fail and the webmail shows a yellow bar. Nothing to change; look again after 24 to 48 hours, then ask Hostinger support.
