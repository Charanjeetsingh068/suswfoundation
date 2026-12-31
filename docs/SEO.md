# Page list and ready SEO text

Location: Ambala, Haryana. Never state fees, dates, prizes, team counts or a stadium (owner’s decision, see `docs/FACTS.md`).

## 12 main pages
| Route | Title | H1 | Main phrase |
|---|---|---|---|
| `/` | Shaheed Udham Singh Sports Welfare Foundation (All India) | Athletics and Cricket in Ambala | foundation name |
| `/about` | About Us | A sports trust from Ambala | shaheed udham singh foundation |
| `/services` | Services for Young Players | What We Do for Players | sports support for players haryana |
| `/athletics` | Athletics Competitions in Ambala | Athletics in Ambala | athletics competition in ambala |
| `/cricket` | Cricket Tournaments in Ambala | Cricket Tournaments in Ambala | cricket tournament in ambala |
| `/events` | Sports Events in Ambala, Haryana | Upcoming Sports Events | sports events in ambala |
| `/register` | Athlete and Team Registration | Register for an Event | sports event registration ambala |
| `/faq` | Questions and Answers | Questions and Answers | how to register for athletics in ambala |
| `/get-involved` | Sponsor or Support Young Athletes | Sponsor or Support Us | sports sponsorship haryana |
| `/media` | Sports News from Ambala | News from the Foundation | sports news ambala |
| `/gallery` | Photos and Videos | Gallery | event name + photos |
| `/contact` | Contact Us, Saha, Ambala | Contact the Foundation | foundation name + contact |

Every title except Home ends with " | Shaheed Udham Singh Foundation".
Templates, not counted: `/news/:slug`, five policy pages, 404.
`/get-involved` combines the brief's `/sponsors` and `/support`.

## Meta descriptions
- Home: Athletics meets, cricket tournaments and help with coaching, kit, travel and injury care for young players in Ambala, Haryana. A public charitable trust.
- About: Who we are, what we set out to do in athletics, cricket and welfare, the nine people who founded the trust, and whose name it carries.
- Services: Sports competitions, coaching camps, scholarships, kit, travel and injury help for players in Ambala and across India. See what each service includes.
- Athletics: Track and field events for boys and girls in Ambala. See the 100 m, 200 m and long jump, age groups, eligibility and how to register.
- Cricket: Cricket tournaments for teams in Ambala, Haryana. See how the game works, what to bring and how to register your team.
- Events: Athletics meets and cricket tournaments in Ambala: who can enter, how the day runs, what to bring and how to register.
- Register: Register as an athlete or enter your cricket team in Ambala. See what to keep ready, how to send your entry and what happens next.
- Questions: Who can take part, how to enter an athletics meet or a cricket tournament in Ambala, how to ask for support, and how to book a ground.
- Get involved: Sponsor an event or help young athletes and cricketers with kit, coaching and travel. See where your name goes and what support pays for.
- Media: News from the foundation in Ambala: what we organise, how a race starts, how to read a cricket score, and how to warm up before you play.
- Gallery: Photos and videos of athletics and cricket on open grounds. Filter by sport, open a picture large and swipe through the rest.
- Contact: Call, WhatsApp or visit our office in Saha, Ambala about events, registration or sponsorship.

## Markup
- One H1 per page, then H2 per section and H3 per card.
- Each page: title, description, canonical, og:title, og:description, og:image (1200x630), twitter:card, `lang="en-IN"`.
- JSON-LD: Organization (home), FAQPage (questions), SportsEvent (Events, once year and exact venue are confirmed), NewsArticle, BreadcrumbList.
- Image alt describes the photo; no keyword stuffing. File names are descriptive.
- No `meta keywords` tag: Google ignores it.
- `/register` confirmation and 404: noindex.

## Competitor observations (browser, 2026-12-23)
- JNT: same title on the pages checked, no meta description. Register page showed old dates and "No Events are Available".
- YSCL: strong title, description and structured data; 4 H1s and 120 of 216 home images without alt.
- DY Patil: no description, empty H1 on home; stadium page has capacity and seating map, no hire rate seen.
- PCA: no description or H1 on home, 66 of 84 images without alt; 2024-25 calendar is one row linking to a detail file.
- Criconet: has description, one H1 and structured data; title is only "Criconet".
