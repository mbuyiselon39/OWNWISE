# OwnWise Academy

A South African library of investor education. Seven wings of study, a reference
desk, practice rooms, archives and downloadable study materials.

**Understand Money. Understand Investing. Build Wisely.**

---

## Live deployment

| Target | URL | Notes |
|---|---|---|
| Production | `https://ownwise.og365capital.co.za/` | Served from this repository's `main` branch |
| GitHub Pages | `https://mbuyiselon39.github.io/OWNWISE/` | Needs Settings > Pages > Source = **GitHub Actions** (one-time) |
| Repository | `https://github.com/mbuyiselon39/OWNWISE` | |

Hosting notes:

- Build command `npm run build`, output directory `dist`. No environment variables.
- If the page is blank behind Cloudflare, turn off **Rocket Loader** for the domain. The build
  also tags every script with `data-cfasync="false"` so Rocket Loader leaves it alone.
- The site is a static build with no server or database.

---|---|---|
| GitHub Pages | `https://mbuyiselon39.github.io/OWNWISE/` | Ready to deploy |
| Repository | `https://github.com/mbuyiselon39/OWNWISE` | Target remote |
| Intended custom domain | `https://ownwise.og365capital.co.za/` | Optional, see `DEPLOY.md` |

The site is a static build. There is no server, no database and no runtime
dependency. Everything is generated at build time into `dist/`.

---

## What is in this repository

```text
index.html                  Document shell, SEO tags, JSON-LD, crawlable index
src/
  App.tsx                   Router, page transitions, layout
  types.ts                  Shared types and route union
  lib/
    routeMap.ts             Canonical paths, legacy aliases, 301 redirect table
    seo.ts                  Per-page metadata, keywords and structured data
    assets.ts               Subpath-safe asset and canonical helpers
    download.ts             Lesson and pack serialisers, share and print
  data/
    curriculum.ts           17 courses, modules, topic lists, five levels
    lessons.ts              Core written lessons
    lessonsExtra.ts         Additional written lessons
    lessonsMarket.ts        JSE, Strate, CSDP, money market, CFD, wrappers
    glossary.ts             107 dictionary entries and 69 FAQs
    tools.ts                Calculators, terminal instruments, research template
    library.ts              Seven wings, shelves, school-to-wing mapping
  components/               Header, footer, modals, ornaments, motion, downloads
  pages/                    Every route
public/
  images/                   Four commissioned photographic plates
  robots.txt  sitemap.xml  ads.txt  .nojekyll
docs/
  INFORMATION-ARCHITECTURE.md
  PALETTE.md
  VISUAL-SYSTEM.md
  CONTENT-AUDIT.md
  DEPLOY.md
.github/workflows/deploy.yml
scripts/deploy.sh
```

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Local development

```bash
npm install
npm run dev
```

The development server prints a local address, usually `http://localhost:5173/`.
Navigation is hash based, so every route works without server rewrites.

## Production build

```bash
npx tsc --noEmit
npm run build
```

Output is written to `dist/`. The bundle is a single HTML file with the CSS and
JavaScript inlined, plus the image assets and SEO files. Serve `dist/` with any
static host.

Preview the production build locally:

```bash
npm run preview
```

## Deploying

The fastest route is GitHub Actions. Full instructions, including the manual
fallback and a custom domain setup, are in [`DEPLOY.md`](./DEPLOY.md). The short
version:

```bash
GITHUB_TOKEN=your_token_here bash scripts/deploy.sh
```

Every subsequent push to `main` triggers `.github/workflows/deploy.yml`, which
type checks, builds and publishes to GitHub Pages.

## Content and editorial standard

- 30 lessons are written in full across all 17 courses, each with objectives,
  worked calculations, risks, misconceptions, a knowledge check with an
  explanation for every option, a worksheet and a governance record.
- 107 dictionary entries and 69 FAQ answers.
- Tax figures are never hardcoded. Tax lessons explain structure, state the
  jurisdiction and review date, and point to official sources.
- All market instruments in the terminal and practice rooms are fictional and
  labelled as fictional. No live market data is used.
- There are no guarantees, no performance claims and no investment
  recommendations anywhere in the collection.

## Downloads and printing

`/downloads/` generates six study packs in the browser: the complete curriculum,
worksheet pack, dictionary, formula sheet, question handbook and archive
casebook. Every lesson also offers download, plain text, print or PDF, share and
citation. Files are produced locally. No account, email address or upload is
involved.

## Licensing

Educational material may be printed, downloaded and shared for personal study,
classroom use and non-commercial community education, provided OwnWise Academy is
credited. Commercial reuse and content licensing require written agreement. See
`/terms/` in the running site.

## Disclaimer

OwnWise Academy provides general financial education only. It is not a broker,
investment manager or provider of personalised financial advice, and it does not
recommend any security. Investing involves risk, including the possible loss of
all money invested.
