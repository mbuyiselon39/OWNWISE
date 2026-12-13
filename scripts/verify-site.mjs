import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = (path) => readFileSync(path, 'utf8');
const routeSource = read('src/lib/routeMap.ts');
const routeBlockStart = routeSource.indexOf('export const ROUTE_PATHS');
const routeBlockEnd = routeSource.indexOf('\n};', routeBlockStart);
if (routeBlockStart < 0 || routeBlockEnd < 0) throw new Error('ROUTE_PATHS map could not be read.');
const routeBlock = routeSource.slice(routeBlockStart, routeBlockEnd);
const routePaths = [...routeBlock.matchAll(/:\s*'([^']+)'/g)].map((match) => match[1]);

const sitemap = read('public/sitemap.xml');
const sitemapPaths = [...sitemap.matchAll(/<loc>https:\/\/ownwise\.og365capital\.co\.za([^<]*)<\/loc>/g)]
  .map((match) => match[1]);
if (!sitemapPaths.length) throw new Error('Sitemap has no canonical OwnWise URLs.');
if (new Set(sitemapPaths).size !== sitemapPaths.length) throw new Error('Sitemap contains duplicate URLs.');

const intentionallyExcluded = new Set(['/account/', '/library/lesson/', '/search/', '/404/']);
const missingRoutes = routePaths.filter((path) => !intentionallyExcluded.has(path) && !sitemapPaths.includes(path));
if (missingRoutes.length) throw new Error('Canonical routes missing from sitemap: ' + missingRoutes.join(', '));

const lessonFiles = ['src/data/lessons.ts', 'src/data/lessonsExtra.ts', 'src/data/lessonsMarket.ts'];
const lessonSlugs = lessonFiles.flatMap((path) => [...read(path).matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]));
const uniqueLessonSlugs = [...new Set(lessonSlugs)];
if (uniqueLessonSlugs.length !== lessonSlugs.length) throw new Error('Duplicate lesson slugs found in lesson source files.');
const missingLessons = uniqueLessonSlugs.filter((slug) => !sitemapPaths.some((path) => path.endsWith('/' + slug + '/')));
if (missingLessons.length) throw new Error('Lessons missing from sitemap: ' + missingLessons.join(', '));

const app = read('src/App.tsx');
if (!app.includes('pathFor(p)') || !app.includes('window.history.pushState')) {
  throw new Error('App navigation is not using canonical pathname history.');
}
if (app.includes('hashFor(p)') || app.includes('`#${lessonPathForSchool')) {
  throw new Error('New internal navigation must not generate hash-only routes.');
}

const collectFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? collectFiles(path) : [path];
});
const sourceFiles = collectFiles('src').filter((path) => /\.(tsx?|css)$/.test(path));
const imageRefs = new Set(sourceFiles.flatMap((path) => [...read(path).matchAll(/\/images\/[A-Za-z0-9._/-]+/g)].map((match) => match[0])));
const missingImages = [...imageRefs].filter((asset) => !existsSync(join('public', asset.slice(1))));
if (missingImages.length) throw new Error('Referenced public images are missing: ' + missingImages.join(', '));

const html = read('index.html');
if (!html.includes('ca-pub-1433593703273242')) throw new Error('OwnWise AdSense publisher integration is missing.');
for (const path of ['public/ads.txt', 'public/robots.txt', 'public/sitemap.xml', 'public/llms.txt', 'public/manifest.json', 'public/_headers', 'public/_redirects']) {
  if (!existsSync(path)) throw new Error('Required public file is missing: ' + path);
}
if (!read('public/_redirects').includes('/* /index.html 200')) {
  throw new Error('Cloudflare Pages SPA fallback is missing.');
}

console.log(`Verified ${routePaths.length} route definitions, ${sitemapPaths.length} sitemap URLs, ${uniqueLessonSlugs.length} lesson URLs, ${imageRefs.size} referenced image assets, AdSense and discovery files.`);
