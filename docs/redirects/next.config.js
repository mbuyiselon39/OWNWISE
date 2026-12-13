/**
 * OwnWise Academy - Next.js redirect template (EXAMPLE ONLY)
 * ----------------------------------------------------------------------------
 * This project is built with Vite, so this file lives in /docs and is NOT
 * executed. It is included because the brief asked for a ready-to-use
 * next.config.js mapping. Copy it to the repository root only if the front end
 * is migrated to Next.js. Keep the destination list in sync with
 * src/lib/routeMap.ts and public/sitemap.xml.
 *
 * @type {import('next').NextConfig}
 */
const redirects = [
  // Legacy flat application routes
  { source: '/start-here', destination: '/orientation/', permanent: true },
  { source: '/learning-paths', destination: '/study-paths/', permanent: true },
  { source: '/courses', destination: '/library/catalogue/', permanent: true },
  { source: '/calculators', destination: '/reference/calculators/', permanent: true },
  { source: '/terminal', destination: '/reference/market-terminal/', permanent: true },
  { source: '/practice', destination: '/practice/paper-trading/', permanent: true },
  { source: '/portfolio-lab', destination: '/practice/portfolio-lab/', permanent: true },
  { source: '/company-analysis', destination: '/practice/company-analysis/', permanent: true },
  { source: '/financial-statements', destination: '/practice/financial-statements/', permanent: true },
  { source: '/agm-school', destination: '/practice/agm-simulation/', permanent: true },
  { source: '/case-studies', destination: '/archives/case-studies/', permanent: true },
  { source: '/glossary', destination: '/reference/glossary/', permanent: true },
  { source: '/legal', destination: '/policies/', permanent: true },
  { source: '/dashboard', destination: '/account/', permanent: true },
  { source: '/wellness', destination: '/for-organisations/financial-wellness/', permanent: true },

  // Removed pages
  { source: '/pricing', destination: '/about/', permanent: true },
  { source: '/plans', destination: '/about/', permanent: true },
  { source: '/subscribe', destination: '/about/', permanent: true },
  { source: '/premium', destination: '/about/', permanent: true },

  // Search-intent URLs
  { source: '/shares', destination: '/library/instruments/', permanent: true },
  { source: '/share-trading', destination: '/library/trading-frameworks/', permanent: true },
  { source: '/trading', destination: '/library/trading-frameworks/', permanent: true },
  { source: '/technical-analysis', destination: '/library/technical-analysis/', permanent: true },
  { source: '/charts', destination: '/library/technical-analysis/', permanent: true },
  { source: '/fundamental-analysis', destination: '/library/fundamental-analysis/', permanent: true },
  { source: '/etfs', destination: '/library/instruments/', permanent: true },
  { source: '/dividends', destination: '/library/long-term-investing/', permanent: true },
  { source: '/retirement', destination: '/library/long-term-investing/', permanent: true },
  { source: '/tax', destination: '/library/long-term-investing/', permanent: true },
  { source: '/scams', destination: '/library/behaviour-and-protection/', permanent: true },
  { source: '/psychology', destination: '/library/behaviour-and-protection/', permanent: true },
  { source: '/blog/:path*', destination: '/library/', permanent: true },
  { source: '/articles/:path*', destination: '/library/', permanent: true },
  { source: '/privacy', destination: '/privacy/', permanent: true },
  { source: '/terms', destination: '/terms/', permanent: true },
  { source: '/cookies', destination: '/privacy/', permanent: true },
  { source: '/accessibility-statement', destination: '/accessibility/', permanent: true },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return redirects;
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
