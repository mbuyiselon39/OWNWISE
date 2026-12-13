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
npm run dev
npm run build
npm run preview
```

The production build is generated in `dist/`. GitHub Actions runs the locked dependency install, production build and static discovery-asset checks on pushes and pull requests targeting `main`. Cloudflare Pages is connected to the repository for production deployment.

## Search and AI discovery

- Canonical origin: `https://ownwise.og365capital.co.za`
- Sitemap: https://ownwise.og365capital.co.za/sitemap.xml
- Crawler rules: https://ownwise.og365capital.co.za/robots.txt
- AI discovery guide: https://ownwise.og365capital.co.za/llms.txt
- AdSense publisher file: https://ownwise.og365capital.co.za/ads.txt

The application currently uses a Vite/React client-rendered build with route-aware metadata and Cloudflare Pages SPA routing. Do not describe it as server-side rendered until a tested SSR/SSG implementation is introduced.

## Financial and editorial boundaries

OwnWise Academy provides general educational information only. It is not a financial services provider and does not provide personalised financial, investment, legal or tax advice. Readers should verify current rules and material decisions with the relevant official sources and appropriately qualified professionals.
