# OwnWise Academy - Information Architecture

**Positioning:** a library of investor education, not a trading terminal.

**Principle:** a reader should always be able to tell whether they are reading a taught
sequence, consulting a reference work, doing an exercise, or studying an archived case.
The URL tells them before the page loads.

---

## 1. Content types and URL patterns

| Collection | Purpose | URL pattern | Example | Indexed | Primary structured data |
|---|---|---|---|---|---|
| **Wings (taught)** | Sequential study, read in order | `/library/<wing>/` | `/library/technical-analysis/` | Yes | `Course`, `LearningResource` |
| **Orientation** | Absolute beginner entry point | `/orientation/` | `/orientation/` | Yes | `Course` |
| **Study paths** | Five-level progression | `/study-paths/` | `/study-paths/` | Yes | `EducationalOccupationalProgram` |
| **Catalogue** | All courses and modules | `/library/catalogue/` | `/library/catalogue/` | Yes | `ItemList` |
| **Reference** | Consulted, not read sequentially | `/reference/<tool>/` | `/reference/glossary/` | Yes | `DefinedTermSet`, `WebApplication` |
| **Practice** | Exercises with nothing at risk | `/practice/<room>/` | `/practice/paper-trading/` | Yes | `WebApplication` |
| **Archives** | Recorded past cases | `/archives/<collection>/` | `/archives/case-studies/` | Yes | `Article`, `CollectionPage` |
| **Reading room** | Moderated discussion | `/community/` | `/community/` | Selective | `DiscussionForumPosting` (post level) |
| **Institution** | About, support, policies | `/about/`, `/help/`, `/policies/` | `/policies/` | Yes | `AboutPage`, `WebPage` |
| **Account** | Private learner area | `/account/` | `/account/` | **No** | `noindex, nofollow` |

**Rules**

1. Collections are plural and stable: `library`, `reference`, `practice`, `archives`.
2. Every collection segment is followed by its member: `/reference/glossary/`.
3. Trailing slashes everywhere; no `.html`; lowercase only.
4. No dates in URLs. Lessons update; the URL should not break when a review date changes.
5. No IDs. Slugs are readable and keyword-bearing, never `/p/2947/`.
6. Reference material never sits inside the taught sequence, so a reader cannot confuse a
   definition with a lesson.
7. Practice rooms are not indexed as "strategies" and are never linked with performance claims.

---

## 2. Proposed sitemap

```text
/                                       Home: the entrance to the library
│
├── /library/                           Library index: seven wings
│   ├── /library/foundations/           Wing I   - money, companies, shares
│   ├── /library/instruments/           Wing II  - shares, ETFs, funds, bonds, property
│   ├── /library/technical-analysis/    Wing III - price bars, trend, levels, indicators, limits
│   ├── /library/fundamental-analysis/  Wing IV  - statements, ratios, valuation, research
│   ├── /library/trading-frameworks/    Wing V   - orders, position sizing, backtesting, journals
│   ├── /library/long-term-investing/   Wing VI  - allocation, dividends, tax, retirement
│   ├── /library/behaviour-and-protection/ Wing VII - psychology, rights, AGMs, fraud
│   └── /library/catalogue/             Every course, module and topic list
│
├── /orientation/                       Start here: five lessons from zero
├── /study-paths/                       Five levels and the recommended order
│
├── /reference/                         Reference desk index
│   ├── /reference/glossary/            Investment dictionary, A to Z
│   ├── /reference/calculators/         Nineteen calculators with assumptions
│   └── /reference/market-terminal/     Study screen on fictional instruments
│
├── /practice/                          Practice rooms index
│   ├── /practice/paper-trading/        R100 000 virtual portfolio
│   ├── /practice/portfolio-lab/        Hypothetical allocation builder
│   ├── /practice/company-analysis/     28-field research template
│   ├── /practice/financial-statements/ Statement lab with warning signs
│   └── /practice/agm-simulation/       Mock annual general meeting
│
├── /archives/                          Archive index and standards
│   └── /archives/case-studies/         Ownership, corporate actions, failure, fraud
│
├── /community/                         Moderated reading room
├── /downloads/                         Downloadable study packs and printables
│
├── /for-organisations/                 Employer, educator and scheme programmes
│   └── /for-organisations/financial-wellness/
│
├── /about/
├── /help/
├── /contact/
├── /policies/                          Terms, privacy, cookies, risk warning, accessibility
└── /account/                           Private (noindex)
```

### Beginner, reference and framework separation

- **Beginner study guides:** `/orientation/` then `/library/foundations/`.
- **Reference materials:** `/reference/*` only. Glossary entries, calculator definitions and
  the market terminal. Cross-linked from lessons, never mixed into the sequence.
- **Practical trading frameworks:** `/library/trading-frameworks/*`, with exercises in
  `/practice/*`. These are framed as process and risk management, not as signals.

---

## 3. Redirect mapping (301)

The canonical redirect table lives in **`src/lib/routeMap.ts`** (`REDIRECTS`) and is mirrored in:

- `docs/redirects/.htaccess` (Apache)
- `docs/redirects/nginx.conf` (Nginx)
- `docs/redirects/next.config.js` (Next.js example, not executed by this Vite build)
- `docs/redirects/_redirects` (Netlify / Cloudflare Pages)
- `docs/redirects/vercel.json` (Vercel)

| From (legacy) | To (canonical) | Reason |
|---|---|---|
| `/start-here` | `/orientation/` | Orientation is the entry point |
| `/learning-paths` | `/study-paths/` | Clearer scope |
| `/courses` | `/library/catalogue/` | Catalogue belongs to the library |
| `/calculators` | `/reference/calculators/` | Reference, not a course |
| `/terminal` | `/reference/market-terminal/` | Reference, and clearly labelled as study data |
| `/practice` | `/practice/paper-trading/` | Practice is now a collection |
| `/portfolio-lab` | `/practice/portfolio-lab/` | Collection member |
| `/company-analysis` | `/practice/company-analysis/` | Collection member |
| `/financial-statements` | `/practice/financial-statements/` | Collection member |
| `/agm-school` | `/practice/agm-simulation/` | It is an exercise, not a school |
| `/case-studies` | `/archives/case-studies/` | Archives collection |
| `/glossary` | `/reference/glossary/` | Reference collection |
| `/legal` | `/policies/` | Plain-language policy hub |
| `/dashboard` | `/account/` | Private area, noindex |
| `/wellness` | `/for-organisations/financial-wellness/` | Programme under organisations |
| `/pricing` | `/about/` | Page removed; nearest useful destination |
| `/shares` | `/library/instruments/` | Search intent to wing |
| `/share-trading`, `/trading` | `/library/trading-frameworks/` | Search intent to wing |
| `/technical-analysis`, `/charts` | `/library/technical-analysis/` | Search intent to wing |
| `/fundamental-analysis` | `/library/fundamental-analysis/` | Search intent to wing |
| `/etfs` | `/library/instruments/` | Search intent to wing |
| `/dividends`, `/retirement`, `/tax` | `/library/long-term-investing/` | Search intent to wing |
| `/scams`, `/psychology` | `/library/behaviour-and-protection/` | Search intent to wing |
| `/blog/*`, `/articles/*` | `/library/` | No blog; content is taught material |
| `/privacy`, `/terms`, `/cookies` | `/policies/` | Consolidated policy hub |

### Important note about fragment URLs

This build is a hash-routed single file. The browser never sends the fragment to the server, so
`/#/courses` **cannot** receive a server-side 301. Two mechanisms handle it:

1. **Client-side:** `routeFromPath()` in `src/lib/routeMap.ts` resolves legacy fragments and
   `history.replaceState` rewrites them to the canonical library path.
2. **Server-side:** the templates above redirect path-based legacy URLs, which is what search
   engines actually index once real history routing is enabled.

Deploy on a host that supports history-fallback rewriting (the `try_files` rule and the
SPA fallback in `_redirects` are included), then switch the router from hash to path. Until
then, publish the canonical URLs with the `#` omitted in the sitemap only if the server returns
the application shell for those paths.

### Redirect hygiene

- One hop only. Never chain `/tax -> /long-term -> /library/...`.
- Keep the redirect table under version control, beside the route map.
- Remove a redirect only after analytics show no external traffic for 12 months.
- Never redirect to the home page if a relevant wing exists; relevance matters for equity.
- Re-submit the sitemap after deployment and monitor 404s for 30 days.

---

## 4. SEO implementation in this build

- One canonical URL per route, generated from `ROUTE_PATHS` and written to
  `<link rel="canonical">` and `og:url` on navigation.
- Unique `<title>` and meta description per route, defined in `META` in `src/App.tsx`.
- `public/sitemap.xml` mirrors the canonical paths; `/account/` is excluded and disallowed.
- Breadcrumbs on every route: Institution -> Collection -> Member.
- Internal linking: footer wing index, library index, related shelves, next/previous wing.
- Structured data: `EducationalOrganization`, `WebSite` + `SearchAction`, `Course`, `FAQPage`.
  Add `BreadcrumbList` and `LearningResource` per wing when server rendering is available.
- No orphan pages: each collection member is reachable from its collection index and the footer.
- Reference pages are labels, not thin duplicates: each glossary entry carries a definition,
  example, formula, misconception and related terms.

---

## 5. Adding a shelf (content governance)

Every new shelf requires: a title and slug under an existing wing, a summary, a level (1-5),
four to six learning bullets, a caution where the topic can mislead, a named author and reviewer,
a publication date, a last-reviewed date and a next-review date. Tax, legal and regulatory shelves
also require a jurisdiction, an applicable year and an official source. Content that cannot meet
these fields is not published.
