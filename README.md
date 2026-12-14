# OwnWise Academy

OwnWise Academy is a free South African investor-education library. It explains money, companies, shares, investment instruments, financial statements, markets, portfolio construction, trading risk and investor protection.

**Live website:** https://ownwise.og365capital.co.za/  
**Primary language:** English (South Africa), `en-ZA`  
**Hosting:** Cloudflare Pages  
**Repository:** https://github.com/mbuyiselon39/OWNWISE

## Project principles

- Free access to the educational library and learning tools.
- South African examples, terminology and currency where relevant.
- Clear explanations of assumptions, risk, limitations and review dates.
- No guaranteed returns, hype, or personalised financial, investment, legal or tax advice.
- Preserve the existing learning paths, lessons, glossary, calculators, practice rooms and downloadable resources when making changes.

## Development

```bash
npm ci
npm run dev        # local site on http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
npm run verify     # static checks: routes, lessons, images, calculators, discovery
npm run smoke      # render every route and exercise every calculator, no browser needed
npm run check      # verify + smoke
npm run dom        # run the built bundle in a DOM and drive its controls
npm run images     # regenerate the responsive image variants (needs ImageMagick)
```

The production build is generated in `dist/`. GitHub Actions runs the locked dependency install, the production build, the static checks, the runtime smoke test and a transfer-budget check on pushes and pull requests targeting `main`. Cloudflare Pages is connected to the repository for production deployment.

### Reading surface

The site has a paper surface and a night surface. The header carries the control; the choice is stored locally under `ow-theme` and is applied before first paint. Until a reader chooses, the operating-system preference is used.

### Images

Four commissioned plates are served as responsive WebP and JPEG variants listed in `src/components/Plate.tsx`. If a plate is ever changed, run `npm run images` to regenerate the variants; CI fails if the manifest and the files disagree.

## Verification

| Gate | Command | Covers |
|---|---|---|
| Static | `npm run verify` | 39 routes, the sitemap, 30 lesson URLs, glossary de-duplication, calculator coverage, responsive plate variants, the reading-surface wiring, and the AdSense, robots, sitemap and AI-discovery files |
| Runtime | `npm run smoke` | Every canonical route and every written lesson renders; all 20 calculators answer with defaults and survive seven edge cases |
| Built bundle | `npm run build && npm run dom` | The real production bundle renders in a DOM with no console output, the reading surface toggles and persists, the search dialog traps and returns focus, and back-to-top appears after scrolling |
| Transfer budget | CI | Built JavaScript and CSS stay inside the written budget |

Both gates run without a browser or network access, so they work in CI, in a restricted sandbox and locally.

## Search and AI discovery

- Canonical origin: `https://ownwise.og365capital.co.za`
- Sitemap: https://ownwise.og365capital.co.za/sitemap.xml
- Crawler rules: https://ownwise.og365capital.co.za/robots.txt
- AI discovery guide: https://ownwise.og365capital.co.za/llms.txt
- AdSense publisher file: https://ownwise.og365capital.co.za/ads.txt

The application currently uses a Vite/React client-rendered build with route-aware metadata and Cloudflare Pages SPA routing. Do not describe it as server-side rendered until a tested SSR/SSG implementation is introduced.

## Financial and editorial boundaries

OwnWise Academy provides general educational information only. It is not a financial services provider and does not provide personalised financial, investment, legal or tax advice. Readers should verify current rules and material decisions with the relevant official sources and appropriately qualified professionals.
