# Changelog

All notable changes to the OwnWise Academy site are recorded here. The project uses a
plain-language changelog rather than semantic-version tags, because the published unit is
the collection itself rather than a package.

## December 2026

### Reading surface

- Added a night reading surface. The `[data-theme="dark"]` token map already existed in
  `src/index.css` but had no control; it is now reachable from the header on every page,
  stored under `ow-theme`, and applied before first paint by an inline bootstrap in
  `index.html` so there is no flash of the wrong surface.
- Night mode re-points brand *text* to lighter values while keeping button *fills* deep,
  so white labels stay readable. Printing always resolves to paper.
- `theme-color` follows the active surface.
- Replaced the day-only hard-coded ink values in tinted panels, the search dialog, the
  lesson reader, toasts and primary buttons with palette tokens, which is what made a
  consistent dark surface possible without touching every component.

### Accessibility

- The skip-to-content link now exists in the application shell, not only in the static
  fallback, and the `<main>` landmark can receive focus.
- The search dialog and the lesson reader now trap focus, close on Escape, return focus to
  the control that opened them, and lock background scrolling.
- Search results are announced through a live region with a visible count, and the input
  is a labelled combobox.
- Added a back-to-top control for long lessons.
- Print styles keep the URL of every link visible on paper.

### Search

- Every typed word must now match, so a multi-word query narrows rather than widens.
- One-character tolerance applies to words of four letters or more.
- Lessons are searched across their block text as well as title and summary.

### Imagery

- Added responsive `WebP` and `JPEG` variants for all four commissioned plates, served
  through a `<picture>` element with intrinsic dimensions. The hero drops from 268 KB to
  37 KB on a phone.
- `node scripts/build-images.mjs` regenerates variants; CI verifies that every variant the
  components request exists.

### Content integrity

- Merged ten duplicate glossary terms and four duplicate questions. The published
  collection is now 121 terms and 65 questions, de-duplicated at runtime.
- Corrected a sign error in the HEPS example.
- Added 25 glossary entries covering statement literacy and fund costs, each cross-linked
  to a written lesson.
- Counts shown on the site are derived from the data rather than typed, so they cannot
  drift again.

### Reference desk

- Added a savings goal calculator and a debt payoff planner. Every calculator now has a
  live case in the calculation engine, and every tool explains itself in at least three
  steps.

### Verification

- `npm run verify` now also checks glossary de-duplication, calculator coverage, responsive
  plate variants, the reading-surface wiring and the absence of spelled-out counts.
- `npm run smoke` renders every canonical route and every written lesson, and exercises all
  20 calculators plus seven edge cases, without a browser.
- `npm run dom` executes the real production bundle in a DOM and drives the reading surface,
  the search dialog and the back-to-top control, failing on any console output.
- CI runs both gates, plus a transfer-budget check on the built bundle.
- Fixed the development server so the deployed preview host is accepted, which previously
  returned HTTP 403.

## November 2026

- Market infrastructure expansion: eight lessons covering the JSE, Strate and CSDPs, money
  markets, CFDs, tax-free savings accounts, stokvels, employee share schemes and estates.
- Downloadable study packs generated entirely in the browser.
- Canonical navigation moved from hash routes to real paths.

## October 2026

- The library relaunch: seven wings, 30 written lessons, a reference desk, five practice
  rooms, archives and a moderated reading room.
