# Page list and ready SEO text

Location: Ambala, Haryana. Do not state fees, dates, prizes or a stadium in a description until `docs/FACTS.md` lists them as confirmed.

## 10 main pages (proposed)
| Route | Title | H1 | Main phrase |
|---|---|---|---|
| `/` | Shaheed Udham Singh Sports Welfare Foundation (All India) | Athletics and Cricket in Ambala | foundation name |
| `/about` | About Us | The Legacy of Shaheed Udham Singh | shaheed udham singh foundation |
| `/athletics` | Athletics Competitions in Ambala | Athletics in Ambala | athletics competition in ambala |
| `/cricket` | Cricket Tournaments in Ambala | Cricket Tournaments in Ambala | cricket tournament in ambala |
| `/events` | Sports Events in Ambala, Haryana | Upcoming Sports Events | sports events in ambala |
| `/register` | Athlete and Team Registration | Register for an Event | sports event registration ambala |
| `/results` | Fixtures and Results | Fixtures and Results | event name + results |
| `/get-involved` | Sponsor or Support Young Athletes | Sponsor or Support Us | sports sponsorship haryana |
| `/media` | Sports News, Photos and Videos | News and Gallery | event name + photos |
| `/contact` | Contact Us, Saha, Ambala | Contact the Foundation | foundation name + contact |

Every title except Home ends with " | Shaheed Udham Singh Foundation".
Templates, not counted: `/events/:slug`, `/news/:slug`, five policy pages, 404.
`/get-involved` combines the brief's `/sponsors` and `/support`.

## Meta descriptions
- Home: Athletics and cricket events for young players in Ambala, Haryana, in the name of Shaheed Udham Singh. See events and register as an athlete or team.
- About: Why the foundation carries the name of Shaheed Udham Singh, our aims in sport and welfare, and the people who run the trust.
- Athletics: Track and field events for boys and girls in Ambala. See the 100 m, 200 m and long jump, age groups, eligibility and how to register.
- Cricket: Cricket tournaments for teams in Ambala, Haryana. See format, rules, fixtures and prizes, and register your team.
- Events: Upcoming and past athletics and cricket events in Ambala, with dates, venue, age groups and registration details.
- Register: Register as an athlete or enter your cricket team. Check age group, eligibility and documents before you begin.
- Results: Fixtures, scorecards and points tables for cricket, plus timings, distances and medal winners for athletics.
- Get involved: Sponsor an event or help young athletes and cricketers with kit, coaching and travel. See packages and where support goes.
- Media: News, photos and videos from the foundation's athletics and cricket events in Ambala.
- Contact: Call, WhatsApp or visit our office in Saha, Ambala about events, registration or sponsorship.

## Markup
- One H1 per page, then H2 per section and H3 per card.
- Each page: title, description, canonical, og:title, og:description, og:image (1200x630), twitter:card, `lang="en-IN"`.
- JSON-LD: Organization (home), SportsEvent (event detail, once year and exact venue are confirmed), NewsArticle, BreadcrumbList.
- Image alt describes the photo; no keyword stuffing. File names are descriptive.
- No `meta keywords` tag: Google ignores it.
- `/register` confirmation and 404: noindex.

## Competitor observations (browser, 2026-12-23)
- JNT: same title on the pages checked, no meta description. Register page showed old dates and "No Events are Available".
- YSCL: strong title, description and structured data; 4 H1s and 120 of 216 home images without alt.
- DY Patil: no description, empty H1 on home; stadium page has capacity and seating map, no hire rate seen.
- PCA: no description or H1 on home, 66 of 84 images without alt; 2024-25 calendar is one row linking to a detail file.
- Criconet: has description, one H1 and structured data; title is only "Criconet".
