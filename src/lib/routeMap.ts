import { PageRoute } from '../types';
import { siteRoot } from './assets';

/**
 * CANONICAL URL ARCHITECTURE
 * --------------------------
 * Every route has one canonical, library-style path. The app is currently served
 * as a hash-routed single file, so the path appears after "#". The same strings are
 * the intended server paths once real history routing is enabled, and they are the
 * destination values used in the 301 redirect templates in /docs/redirects.
 *
 * Conventions:
 *   /library/<wing>/        a wing of study (a collection of shelves)
 *   /reference/<tool>/      reference material, consulted not read start-to-finish
 *   /practice/<room>/       simulations and labs
 *   /archives/<collection>/ past cases and recorded material
 */
export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',

  library: '/library/',
  'library-foundations': '/library/foundations/',
  'library-instruments': '/library/instruments/',
  'library-technical-analysis': '/library/technical-analysis/',
  'library-fundamental-analysis': '/library/fundamental-analysis/',
  'library-trading-frameworks': '/library/trading-frameworks/',
  'library-long-term': '/library/long-term-investing/',
  'library-behaviour': '/library/behaviour-and-protection/',

  'start-here': '/orientation/',
  'learning-paths': '/study-paths/',
  courses: '/library/catalogue/',

  reference: '/reference/',
  glossary: '/reference/glossary/',
  calculators: '/reference/calculators/',
  terminal: '/reference/market-terminal/',

  practice: '/practice/paper-trading/',
  'portfolio-lab': '/practice/portfolio-lab/',
  'company-analysis': '/practice/company-analysis/',
  'financial-statements': '/practice/financial-statements/',
  'agm-school': '/practice/agm-simulation/',

  archives: '/archives/',
  'case-studies': '/archives/case-studies/',
  community: '/community/',

  wellness: '/for-organisations/financial-wellness/',
  organisations: '/for-organisations/',
  about: '/about/',
  help: '/help/',
  contact: '/contact/',
  legal: '/policies/',
  dashboard: '/account/',
  lesson: '/library/lesson/',
  accessibility: '/accessibility/',
  privacy: '/privacy/',
  terms: '/terms/',
  search: '/search/',
  sitemap: '/site-index/',
  downloads: '/downloads/',
  'not-found': '/404/',
};

/**
 * Resolve a lesson deep link of the form /library/<school>/<lesson-slug>/.
 * Returns the slug when it matches a known lesson.
 */
export function lessonSlugFromPath(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const parts = raw.replace(/^#/, '').split('?')[0].split('/').filter(Boolean);
  if (parts.length < 3) return null;
  if (parts[0] !== 'library') return null;
  const slug = parts[parts.length - 1];
  return /^[a-z0-9-]+$/.test(slug) ? slug : null;
}

const normalise = (value: string) =>
  value
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .replace(/\/+/g, '/')
    .toLowerCase();

/**
 * LEGACY SLUGS
 * -------------
 * Old URLs, printed links and inbound search results keep working. Anything not
 * found here falls back to the library index rather than an error page.
 */
const LEGACY_ALIASES: Record<string, PageRoute> = {
  // Former flat application routes
  'start-here': 'start-here',
  'learning-paths': 'learning-paths',
  calculators: 'calculators',
  terminal: 'terminal',
  practice: 'practice',
  'portfolio-lab': 'portfolio-lab',
  'company-analysis': 'company-analysis',
  'financial-statements': 'financial-statements',
  'agm-school': 'agm-school',
  'case-studies': 'case-studies',
  glossary: 'glossary',
  community: 'community',
  wellness: 'wellness',
  organisations: 'organisations',
  about: 'about',
  help: 'help',
  contact: 'contact',
  legal: 'legal',
  dashboard: 'dashboard',

  // Removed or superseded pages
  pricing: 'about',
  plans: 'about',
  subscribe: 'about',
  premium: 'about',

  // Common inbound / SEO slugs
  shares: 'library-instruments',
  'what-is-a-share': 'start-here',
  'share-trading': 'library-trading-frameworks',
  trading: 'library-trading-frameworks',
  'technical-analysis': 'library-technical-analysis',
  charts: 'library-technical-analysis',
  'fundamental-analysis': 'library-fundamental-analysis',
  etfs: 'library-instruments',
  'unit-trusts': 'library-instruments',
  bonds: 'library-instruments',
  property: 'library-instruments',
  dividends: 'library-long-term',
  portfolios: 'library-long-term',
  retirement: 'library-long-term',
  tax: 'library-long-term',
  psychology: 'library-behaviour',
  scams: 'library-behaviour',
  blog: 'library',
  articles: 'library',
  learn: 'library',
  courses: 'courses',
  academy: 'library',
  cookies: 'legal',
  disclaimer: 'legal',
  'risk-warning': 'legal',
  investors: 'library-foundations',
  beginners: 'start-here',
  'beginner-guide': 'start-here',
  'reading-list': 'library',
  library: 'library',
  'library-index': 'library',
  archives: 'archives',
  'case-study': 'case-studies',
  reference: 'reference',
  dictionary: 'glossary',
  'for-business': 'organisations',
  'site-index': 'sitemap',
  download: 'downloads',
  'study-materials': 'downloads',
  'worksheets': 'downloads',
  'printables': 'downloads',
  'site map': 'sitemap',
  '404': 'not-found',
  'page-not-found': 'not-found',
  accessibility: 'accessibility',
  'accessibility-statement': 'accessibility',
  'privacy-notice': 'privacy',
  privacy: 'privacy',
  'terms-of-use': 'terms',
  terms: 'terms',
  search: 'search',
  employers: 'organisations',
  schools: 'organisations',
  universities: 'organisations',
};

/** Canonical path (no normalisation) for a route key. */
export const pathFor = (route: PageRoute): string => ROUTE_PATHS[route] ?? '/';

/** Canonical path for a lesson, used by links, canonicals and the sitemap. */
export const lessonPath = (schoolId: string, slug: string) => `/library/${schoolId}/${slug}/`;

/** Canonical browser URL for a route key, used by the client router. */
export const hashFor = (route: PageRoute): string => pathFor(route);

const CANONICAL_LOOKUP: Record<string, PageRoute> = Object.entries(ROUTE_PATHS).reduce(
  (acc, [route, path]) => {
    acc[normalise(path)] = route as PageRoute;
    return acc;
  },
  {} as Record<string, PageRoute>
);

/** Parse any URL fragment or path into a known route key. */
export function routeFromPath(raw: string | undefined | null): PageRoute | null {
  if (!raw) return 'home';
  const key = normalise(raw);
  if (key === '') return 'home';
  return CANONICAL_LOOKUP[key] ?? LEGACY_ALIASES[key] ?? null;
}

/** Absolute canonical URL, used for <link rel="canonical">. */
export const absoluteCanonical = (route: PageRoute): string => {
  const site = siteRoot();
  return route === 'home' ? `${site}/` : `${site}${pathFor(route)}`;
};

/** All canonical paths, used to generate the sitemap. */
export const ALL_PATHS = Object.entries(ROUTE_PATHS).map(([route, path]) => ({
  route: route as PageRoute,
  path,
}));

/**
 * The 301 redirect source list. Kept in one place so the server templates in
 * /docs/redirects and the sitemap cannot drift apart.
 */
export const REDIRECTS: { from: string; to: string; status: 301 }[] = [
  { from: '/start-here', to: '/orientation/', status: 301 },
  { from: '/learning-paths', to: '/study-paths/', status: 301 },
  { from: '/courses', to: '/library/catalogue/', status: 301 },
  { from: '/calculators', to: '/reference/calculators/', status: 301 },
  { from: '/terminal', to: '/reference/market-terminal/', status: 301 },
  { from: '/practice', to: '/practice/paper-trading/', status: 301 },
  { from: '/portfolio-lab', to: '/practice/portfolio-lab/', status: 301 },
  { from: '/company-analysis', to: '/practice/company-analysis/', status: 301 },
  { from: '/financial-statements', to: '/practice/financial-statements/', status: 301 },
  { from: '/agm-school', to: '/practice/agm-simulation/', status: 301 },
  { from: '/case-studies', to: '/archives/case-studies/', status: 301 },
  { from: '/glossary', to: '/reference/glossary/', status: 301 },
  { from: '/pricing', to: '/about/', status: 301 },
  { from: '/legal', to: '/policies/', status: 301 },
  { from: '/dashboard', to: '/account/', status: 301 },
  { from: '/wellness', to: '/for-organisations/financial-wellness/', status: 301 },
  { from: '/shares', to: '/library/instruments/', status: 301 },
  { from: '/share-trading', to: '/library/trading-frameworks/', status: 301 },
  { from: '/trading', to: '/library/trading-frameworks/', status: 301 },
  { from: '/technical-analysis', to: '/library/technical-analysis/', status: 301 },
  { from: '/charts', to: '/library/technical-analysis/', status: 301 },
  { from: '/fundamental-analysis', to: '/library/fundamental-analysis/', status: 301 },
  { from: '/etfs', to: '/library/instruments/', status: 301 },
  { from: '/dividends', to: '/library/long-term-investing/', status: 301 },
  { from: '/retirement', to: '/library/long-term-investing/', status: 301 },
  { from: '/tax', to: '/library/long-term-investing/', status: 301 },
  { from: '/scams', to: '/library/behaviour-and-protection/', status: 301 },
  { from: '/psychology', to: '/library/behaviour-and-protection/', status: 301 },
  { from: '/blog', to: '/library/', status: 301 },
  { from: '/articles', to: '/library/', status: 301 },
  { from: '/privacy', to: '/privacy/', status: 301 },
  { from: '/terms', to: '/terms/', status: 301 },
  { from: '/cookies', to: '/privacy/', status: 301 },
  { from: '/accessibility-statement', to: '/accessibility/', status: 301 },
  { from: '/site-index', to: '/site-index/', status: 301 },
];
