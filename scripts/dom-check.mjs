#!/usr/bin/env node
/**
 * BUILT-BUNDLE DOM CHECK
 * ----------------------
 * `smoke` renders the app without a browser. This goes one step further: it
 * executes the real production bundle inside a DOM, then drives the reading
 * surface, the search dialog and the back-to-top control the way a person
 * would, and fails on any React warning or console error.
 *
 *   npm run build && npm run dom
 *
 * It exists because the things most likely to break are the things the compiler
 * cannot see: a focus manager that stops working, a theme that stops persisting,
 * or a dialog that leaves the page scrolled behind it.
 */
import { readdirSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const failures = [];
const expect = (label, condition, detail = '') => {
  if (!condition) failures.push(`${label}${detail ? `: ${detail}` : ''}`);
};

const dom = new JSDOM(
  '<!doctype html><html lang="en-ZA"><head><meta name="theme-color" media="(prefers-color-scheme: light)" content="#15243D"><meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0E1A2E"></head><body class="bg-paper"><div id="root"></div></body></html>',
  { url: 'https://ownwise.og365capital.co.za/', pretendToBeVisual: true }
);

const { window } = dom;
const problems = [];
const originalError = console.error;
const originalWarn = console.warn;
console.error = (...args) => problems.push(args.map(String).join(' '));
console.warn = (...args) => problems.push(args.map(String).join(' '));

globalThis.window = window;
globalThis.document = window.document;
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
for (const key of ['HTMLElement', 'Element', 'Node', 'Event', 'CustomEvent', 'MouseEvent', 'KeyboardEvent', 'MutationObserver', 'getComputedStyle']) {
  globalThis[key] = window[key];
}
globalThis.requestAnimationFrame = (fn) => setTimeout(() => fn(Date.now()), 16);
globalThis.cancelAnimationFrame = clearTimeout;
globalThis.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
globalThis.fetch = async () => ({ ok: true });
globalThis.self = window;
window.IntersectionObserver = globalThis.IntersectionObserver;
window.requestAnimationFrame = globalThis.requestAnimationFrame;
window.cancelAnimationFrame = globalThis.cancelAnimationFrame;
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
window.scrollTo = () => {};
let scrollY = 0;
Object.defineProperty(window, 'scrollY', { get: () => scrollY, configurable: true });

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const bundle = readdirSync('dist/assets').find((file) => file.endsWith('.js'));
if (!bundle) {
  originalError('No built bundle found in dist/assets. Run `npm run build` first.');
  process.exit(1);
}

await import(`../dist/assets/${bundle}`);
await wait(600);

const byLabel = (label) =>
  [...window.document.querySelectorAll('button')].find((node) => node.getAttribute('aria-label') === label);

/* 1. The application actually rendered. */
const root = window.document.getElementById('root');
expect('application renders', (root?.innerHTML.length ?? 0) > 50000, `${root?.innerHTML.length ?? 0} characters`);
expect('hero heading present', root?.innerHTML.includes('Learn money and') ?? false);

/* 2. Reading surface: toggles, persists and announces itself. */
expect('night mode starts off', !window.document.documentElement.hasAttribute('data-theme'));
const toDark = byLabel('Switch to the dark reading surface');
expect('theme control exists', Boolean(toDark));
toDark?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
await wait(150);
expect('document switched to night', window.document.documentElement.getAttribute('data-theme') === 'dark');
expect('choice persisted', window.localStorage.getItem('ow-theme') === 'dark');
expect('control reports pressed', byLabel('Switch to the paper reading surface')?.getAttribute('aria-pressed') === 'true');
const darkChrome = [...window.document.querySelectorAll('meta[name="theme-color"]')].find((m) => (m.getAttribute('media') ?? '').includes('dark'));
expect('browser chrome follows the surface', darkChrome?.getAttribute('content')?.toLowerCase() === '#0e1a2e');
byLabel('Switch to the paper reading surface')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
await wait(150);
expect('document switched back to paper', !window.document.documentElement.hasAttribute('data-theme'));

/* 3. Searching: opens, locks the page, announces results, returns focus. */
expect('page is not locked while idle', !window.document.body.classList.contains('ow-overlay-open'));
const searchTrigger = byLabel('Search the library catalogue');
expect('search control exists', Boolean(searchTrigger));
searchTrigger?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
await wait(250);

const dialog = window.document.querySelector('[role="dialog"]');
expect('search dialog opens', Boolean(dialog));
expect('background scrolling locked', window.document.body.classList.contains('ow-overlay-open'));
expect('focus moved into the dialog', Boolean(dialog?.contains(window.document.activeElement)));
expect('search field is a combobox', window.document.getElementById('ow-search')?.getAttribute('role') === 'combobox');
expect('result count is live', window.document.getElementById('ow-search-count')?.getAttribute('aria-live') === 'polite');

const input = window.document.getElementById('ow-search');
if (input) {
  const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setValue.call(input, 'dividend');
  input.dispatchEvent(new window.Event('input', { bubbles: true }));
  await wait(200);
}
const countText = window.document.getElementById('ow-search-count')?.textContent ?? '';
expect('results narrow to the query', /\d+ results? for "dividend"/.test(countText), countText.slice(0, 60));

window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
await wait(250);
expect('Escape closes the dialog', !window.document.querySelector('[role="dialog"]'));
expect('scroll lock released', !window.document.body.classList.contains('ow-overlay-open'));
expect('focus returned to the trigger', window.document.activeElement === searchTrigger);

/* 4. Back to top appears only after the reader has gone down the page. */
expect('no back-to-top at the top', !byLabel('Back to the top of the page'));
scrollY = 1400;
window.dispatchEvent(new window.Event('scroll'));
await wait(150);
expect('back-to-top appears after scrolling', Boolean(byLabel('Back to the top of the page')));

/* 5. The skip link is present in the application shell. */
expect('skip link present', Boolean(window.document.querySelector('a[href="#main-content"]')));

/* 6. Nothing complained along the way. */
expect('no console errors or warnings', problems.length === 0, problems.slice(0, 3).join(' | '));

if (failures.length) {
  originalError(`\n${failures.length} DOM check(s) failed:\n`);
  for (const failure of failures) originalError(`  - ${failure}`);
  process.exit(1);
}

console.log('Built bundle executed in a DOM: reading surface, search dialog, focus handling and back-to-top all behave.');
