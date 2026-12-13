import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(path, 'utf8');
const fail = (message) => {
  throw new Error(message);
};

/* ------------------------------------------------------------------ */
/* Routes and the sitemap                                              */
/* ------------------------------------------------------------------ */
const routeSource = read('src/lib/routeMap.ts');
const routeBlockStart = routeSource.indexOf('export const ROUTE_PATHS');
const routeBlockEnd = routeSource.indexOf('\n};', routeBlockStart);
if (routeBlockStart < 0 || routeBlockEnd < 0) fail('ROUTE_PATHS map could not be read.');
const routeBlock = routeSource.slice(routeBlockStart, routeBlockEnd);
const routePaths = [...routeBlock.matchAll(/:\s*'([^']+)'/g)].map((match) => match[1]);

const sitemap = read('public/sitemap.xml');
const sitemapPaths = [...sitemap.matchAll(/<loc>https:\/\/ownwise\.og365capital\.co\.za([^<]*)<\/loc>/g)]
  .map((match) => match[1]);
if (!sitemapPaths.length) fail('Sitemap has no canonical OwnWise URLs.');
if (new Set(sitemapPaths).size !== sitemapPaths.length) fail('Sitemap contains duplicate URLs.');

const intentionallyExcluded = new Set(['/account/', '/library/lesson/', '/search/', '/404/']);
const missingRoutes = routePaths.filter((path) => !intentionallyExcluded.has(path) && !sitemapPaths.includes(path));
if (missingRoutes.length) fail('Canonical routes missing from sitemap: ' + missingRoutes.join(', '));

/* ------------------------------------------------------------------ */
/* Lessons                                                             */
/* ------------------------------------------------------------------ */
const lessonFiles = ['src/data/lessons.ts', 'src/data/lessonsExtra.ts', 'src/data/lessonsMarket.ts'];
const lessonSlugs = lessonFiles.flatMap((path) => [...read(path).matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]));
const uniqueLessonSlugs = [...new Set(lessonSlugs)];
if (uniqueLessonSlugs.length !== lessonSlugs.length) fail('Duplicate lesson slugs found in lesson source files.');
const missingLessons = uniqueLessonSlugs.filter((slug) => !sitemapPaths.some((path) => path.endsWith('/' + slug + '/')));
if (missingLessons.length) fail('Lessons missing from sitemap: ' + missingLessons.join(', '));

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
const app = read('src/App.tsx');
if (!app.includes('pathFor(p)') || !app.includes('window.history.pushState')) {
  fail('App navigation is not using canonical pathname history.');
}
if (app.includes('hashFor(p)') || app.includes('`#${lessonPathForSchool')) {
  fail('New internal navigation must not generate hash-only routes.');
}
if (!app.includes('href="#main-content"')) fail('The application shell has no skip-to-content link.');

/* ------------------------------------------------------------------ */
/* Images referenced from source exist                                 */
/* ------------------------------------------------------------------ */
const collectFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? collectFiles(path) : [path];
});
const sourceFiles = collectFiles('src').filter((path) => /\.(tsx?|css)$/.test(path));
const imageRefs = new Set(sourceFiles.flatMap((path) => [...read(path).matchAll(/\/images\/[A-Za-z0-9._/-]+/g)].map((match) => match[0])));
const missingImages = [...imageRefs].filter((asset) => !existsSync(join('public', asset.slice(1))));
if (missingImages.length) fail('Referenced public images are missing: ' + missingImages.join(', '));

/* ------------------------------------------------------------------ */
/* Responsive plates: every variant named in Plate.tsx must exist      */
/* ------------------------------------------------------------------ */
const plateSource = read('src/components/Plate.tsx');
const plateBlocks = [];
for (const [, name, body] of plateSource.matchAll(/('[a-z-]+'|[a-z-]+):\s*\{([^}]+)\}/g)) {
  const webp = body.match(/webpWidths:\s*\[([^\]]+)\]/)?.[1];
  const jpeg = body.match(/jpegWidths:\s*\[([^\]]+)\]/)?.[1];
  if (webp && jpeg) plateBlocks.push([name.replace(/'/g, ''), webp, jpeg]);
}
if (plateBlocks.length < 4) fail('Could not read the responsive plate manifest from Plate.tsx.');
const missingVariants = [];
for (const [name, webp, jpeg] of plateBlocks) {
  const widths = (list) => [...list.matchAll(/\d+/g)].map((m) => m[0]);
  for (const width of widths(webp)) {
    const file = `public/images/${name}-${width}.webp`;
    if (!existsSync(file)) missingVariants.push(file);
  }
  for (const width of widths(jpeg)) {
    const file = `public/images/${name}-${width}.jpg`;
    if (!existsSync(file)) missingVariants.push(file);
  }
  if (!existsSync(`public/images/${name}.jpg`)) missingVariants.push(`public/images/${name}.jpg`);
}
if (missingVariants.length) fail('Responsive image variants are missing (run: node scripts/build-images.mjs): ' + missingVariants.join(', '));

/* ------------------------------------------------------------------ */
/* Editorial copy must not hard-code counts that can drift             */
/* ------------------------------------------------------------------ */
const copyFiles = collectFiles('src').filter((path) => /\.tsx?$/.test(path));
const spelledCounts = /(nineteen|eighteen|twenty|seventeen|sixteen)\s+(education(al)?\s+)?(calculators|tools|dictionary|lessons|entries)/i;
for (const path of copyFiles) {
  const match = read(path).match(spelledCounts);
  if (match) fail(`Spelled-out count in ${path}: "${match[0]}". Derive it from data instead.`);
}

/* ------------------------------------------------------------------ */
/* Glossary and FAQ integrity                                          */
/* ------------------------------------------------------------------ */
// The source batches are allowed to overlap (they grew by appending), but the
// published collection must not, because a dictionary that repeats itself
// cannot be trusted. The de-duplication helper in src/data/glossaryPrelude.ts is
// what guarantees that; runtime smoke tests assert the published counts.
const glossarySource = read('src/data/glossary.ts') + read('src/data/glossaryExtra.ts');
const norm = (value) => value.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]/g, '');
const terms = [
  ...[...read('src/data/glossary.ts').matchAll(/term:\s*'([^']+)'/g)].map((m) => m[1]),
  ...[...read('src/data/glossaryExtra.ts').matchAll(/^\s*e\('([^']+)'/gm)].map((m) => m[1]),
];
if (!read('src/data/glossary.ts').includes('uniqueGlossary(')) fail('Glossary export is not de-duplicated at runtime.');
if (!read('src/data/glossary.ts').includes('uniqueFaqs(')) fail('FAQ export is not de-duplicated at runtime.');
if (!glossarySource.includes('Reinvesting dividends compounds')) fail('Expected glossary batch is missing.');
const duplicateSources = terms.length - new Set(terms.map(norm)).size;

/* ------------------------------------------------------------------ */
/* Calculator engine covers every declared calculator                  */
/* ------------------------------------------------------------------ */
const calculatorsSource = read('src/data/tools.ts');
const calcBlock = calculatorsSource.slice(calculatorsSource.indexOf('export const CALCULATORS'));
const calcIds = [...calcBlock.slice(0, calcBlock.indexOf('\n];')).matchAll(/\n    id: '([^']+)'/g)].map((m) => m[1]);
const engineSource = read('src/pages/ToolPages.tsx');
const engineBlock = engineSource.slice(engineSource.indexOf('computeCalculator ='), engineSource.indexOf('type CalcResult'));
const missingCases = calcIds.filter((id) => !engineBlock.includes(`case '${id}':`));
if (missingCases.length) fail('Calculators declared without a working calculation: ' + missingCases.join(', '));
const orphanCases = [...engineBlock.matchAll(/case '([^']+)':/g)].map((m) => m[1]).filter((id) => !calcIds.includes(id));
if (orphanCases.length) fail('Calculation cases with no calculator in the index: ' + orphanCases.join(', '));

/* ------------------------------------------------------------------ */
/* Reading-surface control                                             */
/* ------------------------------------------------------------------ */
const html = read('index.html');
if (!html.includes("localStorage.getItem('ow-theme')")) fail('The theme bootstrap is missing, so night mode would flash on load.');
if (!read('src/index.css').includes('[data-theme="dark"]')) fail('The dark reading surface is not defined in CSS.');
if (!read('src/components/Header.tsx').includes('ThemeToggle')) fail('The header offers no way to change the reading surface.');

/* ------------------------------------------------------------------ */
/* Required publishing and discovery files                             */
/* ------------------------------------------------------------------ */
if (!html.includes('ca-pub-1433593703273242')) fail('OwnWise AdSense publisher integration is missing.');
for (const path of ['public/ads.txt', 'public/robots.txt', 'public/sitemap.xml', 'public/llms.txt', 'public/manifest.json', 'public/_headers', 'public/_redirects']) {
  if (!existsSync(path)) fail('Required public file is missing: ' + path);
}
if (!read('public/_redirects').includes('/* /index.html 200')) {
  fail('Cloudflare Pages SPA fallback is missing.');
}
if (!read('public/ads.txt').includes('pub-1433593703273242')) {
  fail('ads.txt does not carry the verified publisher ID used in index.html.');
}
if (!read('public/robots.txt').includes('https://ownwise.og365capital.co.za/sitemap.xml')) {
  fail('robots.txt does not point at the canonical sitemap.');
}

console.log(
  `Verified ${routePaths.length} route definitions, ${sitemapPaths.length} sitemap URLs, ` +
  `${uniqueLessonSlugs.length} lesson URLs, ${terms.length} glossary entries ` +
  `(${duplicateSources} merged at runtime), ${calcIds.length} calculators, ` +
  `${imageRefs.size} referenced images, responsive plate variants, reading-surface control and discovery files.`
);
