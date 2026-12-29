# Ahd Azzam — Portfolio

Personal portfolio website of **Ahd Azzam**, automation engineering student in
Bratislava. A multi-page website — not a landing page — built around one
personal identity: quiet, direct, evidence before adjectives.

**Live site:** https://ahdazzam.github.io/ff/

> **Sense. Model. Decide. Move.**

## Pages

| Page | URL | Content |
| --- | --- | --- |
| Home | [`/`](https://ahdazzam.github.io/ff/) | Hero, what I do, featured work, experience snapshot, now learning, latest on Instagram |
| Work | [`/work/`](https://ahdazzam.github.io/ff/work/) | Five documented projects — title and result first, details on open |
| About | [`/about/`](https://ahdazzam.github.io/ff/about/) | Story, experience & education, toolkit, languages, downloadable CV |

There is no separate Contact page: **Get in touch** opens email directly, and
the footer carries the social links. The old `/contact/` URL redirects home.

## Identity

- **Graphite + signal orange** — dark graphite ground, signal orange
  (`#ff6b2c`) as the single accent, orange signal-line motif.
- **Type:** Archivo (display), Inter (body), IBM Plex Mono (labels/specs).
- Circular portrait, engineering decorations, minimal copy — no
  over-writing, no over-explaining.
- Each page has its own effect, in the same identity:
  Home — signal loop · Work — blueprint/drawing · About — timeline/path.
- ~1s loading intro in the same identity (first load per session only).

The same identity carries into the downloadable CV, so the site, the CV and
the social profiles read as one personal brand.

## Languages

The site is bilingual — **English / Slovak** — with the switcher in the header
of every page. The choice persists across pages (`localStorage`, plus
`?lang=sk` support), and the CV button downloads the CV in the page's
language. Ahed speaks Arabic, English and Slovak; German is in progress.

## Content rules

- **Real work only.** Five proven projects: a numerical-mathematics drone
  vertical-flight dynamics study (Euler / Heun / RK4 in Wolfram Mathematica)
  and four CATIA technical drawings. New projects are added only when they
  are finished and documented.
- **Honest toolkit.** Tools are split into *Documented* and *Currently
  studying* — nothing is claimed before it is proven.
- No invented projects, skills, specs or language levels.

## Tech

- Plain **HTML, CSS and JavaScript** — no framework, no build step.
- Shared `assets/style.css` + `assets/app.js`, cached across pages.
- Hosted on **GitHub Pages** from this repository.
- Per-page SEO (title, meta, canonical, hreflang, Open Graph, JSON-LD),
  `sitemap.xml`, `robots.txt`, branded `404.html`.
- Accessibility: skip link, focus rings, ≥44px targets, reduced-motion
  respected; mobile bottom navigation.

## Structure

```text
.
├── index.html          # Home
├── work/index.html     # Projects
├── about/index.html    # About + CV download
├── contact/index.html  # Redirect to Home (no Contact page)
├── assets/
│   ├── style.css       # Shared styles (identity tokens at the top)
│   └── app.js          # Shared behaviour, EN/SK, effects
├── cv/
│   ├── Ahd-Azzam-CV.pdf      # English CV
│   └── Ahd-Azzam-CV-SK.pdf   # Slovak CV
├── favicon.svg
├── og.svg              # Social share image
├── 404.html
├── robots.txt
└── sitemap.xml
```

## Updating

- **New project:** add it to `work/index.html` (and the featured-work teaser
  on Home if it earns a place), in both EN and SK, with real specs/files.
- **Instagram section:** the "Latest on Instagram" block on Home is a static
  snapshot of the last three [@3hed3zzam](https://www.instagram.com/3hed3zzam/)
  posts — refresh the images/links when new posts go up.
- **CV:** replace the PDFs in `cv/` (keep the file names); the download
  button already switches EN/SK with the page language.
- **Copy/design:** keep EN/SK parity for every string, and bump the
  `?v=` cache-buster on `assets/style.css` / `assets/app.js` links after
  editing them, so phones fetch the new version immediately.
- **Publish:** commit to `main` — GitHub Pages deploys automatically.

## Links

- Website: https://ahdazzam.github.io/ff/
- GitHub: https://github.com/AhdAzzam
- Instagram: https://www.instagram.com/3hed3zzam/
- Facebook: https://facebook.com/3hed3zzam

---

© Ahd Azzam · Designed and built by me.
