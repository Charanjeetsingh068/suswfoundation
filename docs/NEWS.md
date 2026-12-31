# How to add a story to the News page

1. Make a new file in `src/content/news/`. Its name becomes the address: `my-first-story.md` opens at `/news/my-first-story`. Small letters and hyphens only.
2. Copy this into it and change the words:

```
---
title: The title of the story
category: Athletics
photo: runners
date: 2027-01-31
excerpt: One line that makes people want to read it.
---

The first paragraph stands a little larger.

## A heading for a new part

Text with **strong words** and [a link](/events).

- a list
- of points

1. steps
2. in order

> One thing to remember, set apart.

![pit]
```

3. Run `npm run build`. The story appears by itself on the News page, on its own page, under its subject, under other stories ("More stories") and in the sitemap. Nothing else needs to be changed.

- **category**: `Foundation`, `Athletics` or `Cricket`.
- **photo** and `![name]`: a name from `src/data/photos.ts`. For a new picture see `docs/PHOTOS.md`.
- **date**: may be left out. The newest story stands first and large; stories without a date follow by their `order:` number.
- Leave an empty line between two parts.
- A mistake (a missing line, a photo that does not exist) stops the build and names the file.
- Facts only: see `docs/FACTS.md`. No event dates, prizes or fees.
