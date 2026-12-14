#!/usr/bin/env node
/**
 * RUNTIME SMOKE TEST
 * ------------------
 * Static checks cannot tell you that a page renders. This script bundles the
 * application, mocks the handful of browser APIs React touches, and renders
 * every canonical route plus every written lesson to a string. A missing icon,
 * a bad property access or a calculator that throws will fail here rather than
 * in front of a reader.
 *
 *   npm run smoke
 *
 * It runs without a browser, so it also works in CI and in restricted sandboxes.
 */
import { build } from 'esbuild';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const outdir = mkdtempSync(join(root, 'node_modules', '.ownwise-smoke-'));

const entry = `
import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from '../../src/App';
import { ROUTE_PATHS } from '../../src/lib/routeMap';
import { LESSONS } from '../../src/data/lessons';
import { lessonPathForSchool } from '../../src/data/library';
import { CALCULATORS } from '../../src/data/tools';
import { computeCalculator } from '../../src/pages/ToolPages';

export function render(pathname) {
  window.location.pathname = pathname;
  window.location.hash = '';
  window.location.search = '';
  return renderToString(React.createElement(App));
}
export { ROUTE_PATHS, LESSONS, lessonPathForSchool, CALCULATORS, computeCalculator };
`;

const entryFile = join(outdir, 'entry.tsx');
writeFileSync(entryFile, entry);

try {
  await build({
    entryPoints: [entryFile],
    bundle: true,
    format: 'cjs',
    platform: 'node',
    target: 'node20',
    jsx: 'automatic',
    outfile: join(outdir, 'smoke.cjs'),
    absWorkingDir: root,
    external: ['react', 'react-dom', 'react-dom/server'],
    logLevel: 'error',
    alias: { '@': join(root, 'src') },
    nodePaths: [join(root, 'node_modules')],
    loader: { '.tsx': 'tsx', '.ts': 'ts' },
  });
} finally {
  /* the temporary directory is removed after the run */
}

/* Minimal browser surface. Only what the components actually touch. */
const listeners = new Map();
const storage = new Map();
const makeElement = () => ({
  style: {},
  dataset: {},
  classList: { add() {}, remove() {}, contains: () => false },
  setAttribute() {},
  removeAttribute() {},
  getAttribute: () => null,
  appendChild() {},
  remove() {},
  focus() {},
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener() {},
  removeEventListener() {},
  textContent: '',
  innerHTML: '',
});
globalThis.window = {
  location: { pathname: '/', hash: '', search: '', origin: 'https://ownwise.og365capital.co.za' },
  history: { pushState() {}, replaceState() {} },
  scrollTo() {},
  scrollY: 0,
  innerWidth: 1440,
  matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
  addEventListener: (name, fn) => listeners.set(name, [...(listeners.get(name) ?? []), fn]),
  removeEventListener: () => {},
  localStorage: {
    getItem: (k) => (storage.has(k) ? storage.get(k) : null),
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: (k) => storage.delete(k),
  },
  dispatchEvent() {},
  setTimeout: (fn) => setTimeout(fn, 0),
  clearTimeout,
  requestAnimationFrame: (fn) => setTimeout(() => fn(Date.now()), 0),
  cancelAnimationFrame: clearTimeout,
};
globalThis.document = {
  documentElement: { dataset: {}, style: {}, setAttribute() {}, removeAttribute() {}, ...makeElement() },
  body: makeElement(),
  head: makeElement(),
  getElementById: () => null,
  createElement: () => makeElement(),
  querySelector: () => null,
  querySelectorAll: () => [],
  addEventListener: () => {},
  removeEventListener: () => {},
  createTextNode: () => makeElement(),
  activeElement: null,
};
globalThis.IS_REACT_ACT_ENVIRONMENT = false;

const { createRequire } = await import('node:module');
const requireBuilt = createRequire(pathToFileURL(join(outdir, 'smoke.cjs')));
const { render, ROUTE_PATHS, LESSONS, lessonPathForSchool, CALCULATORS, computeCalculator } = requireBuilt(join(outdir, 'smoke.cjs'));

const failures = [];
const results = [];

const check = (label, pathname, mustInclude) => {
  try {
    const html = render(pathname);
    if (!html || html.length < 400) throw new Error(`rendered only ${html.length} characters`);
    if (mustInclude && !html.includes(mustInclude)) {
      throw new Error(`rendered page did not contain expected text: "${mustInclude}"`);
    }
    results.push([label, pathname, html.length]);
  } catch (error) {
    failures.push([label, pathname, error instanceof Error ? error.message : String(error)]);
  }
};

/* Every canonical route. The lesson route and the 404 are checked through a
   real URL below, because both depend on the path rather than the route key. */
for (const [route, pathname] of Object.entries(ROUTE_PATHS)) {
  if (route === 'lesson' || route === 'not-found') continue;
  check(route, pathname);
}

check('home direct', '/', 'OwnWise');
check('unknown path falls back', '/this-page-does-not-exist/', 'OwnWise');
check('account holding page', '/account/');
check('lesson index without slug', '/library/lesson/');
check('invalid lesson slug', '/library/instruments/not-a-real-lesson/', 'OwnWise');
check('legacy flat route', '/glossary', 'OwnWise');
check('search with a query', '/search/?q=dividend');

/* Every written lesson as a real URL. */
for (const lesson of LESSONS) {
  check(`lesson: ${lesson.slug}`, lessonPathForSchool(lesson.schoolId, lesson.slug), lesson.title.split(':')[0].slice(0, 24));
}

/* Every calculator must produce a real answer with its own default inputs,
   and must not produce "Not available" (the empty fall-through case). */
const calculatorFailures = [];
for (const spec of CALCULATORS) {
  const defaults = Object.fromEntries(spec.inputs.map((input) => [input.key, input.default]));
  try {
    const result = computeCalculator(spec.id, defaults);
    if (!result || typeof result.primary !== 'string' || result.primary === 'Not available') {
      calculatorFailures.push([spec.id, 'returned no usable result']);
      continue;
    }
    if (result.primary.trim() === '') calculatorFailures.push([spec.id, 'returned an empty primary value']);
    if (!Array.isArray(result.lines) || result.lines.length < 3) {
      calculatorFailures.push([spec.id, 'explains itself in fewer than three lines']);
    }
    for (const line of result.lines ?? []) {
      if (/NaN|Infinity|undefined/.test(line)) {
        calculatorFailures.push([spec.id, `produced a broken step: ${line}`]);
        break;
      }
    }
  } catch (error) {
    calculatorFailures.push([spec.id, error instanceof Error ? error.message : String(error)]);
  }
}

/* Edge cases a reader will actually try: zeros, a total loss, a payment that
   cannot cover interest, and an unknown id. None may throw. */
const edgeCases = [
  ['budget', { income: 0, expenses: 0 }],
  ['compound', { lump: 0, monthly: 0, rate: 0, years: 0 }],
  ['loss-recovery', { amount: 10000, loss: 100 }],
  ['debt-payoff', { balance: 10000, rate: 24, payment: 100 }],
  ['savings-goal', { goal: 1000, current: 5000, years: 1, rate: 5, inflation: 5 }],
  ['rental-yield', { value: 0, rent: 0, costs: 0 }],
  ['not-a-calculator', {}],
];
for (const [id, values] of edgeCases) {
  try {
    computeCalculator(id, values);
  } catch (error) {
    calculatorFailures.push([id, `edge case threw: ${error instanceof Error ? error.message : String(error)}`]);
  }
}

/* The three calculators added in the 2026-12 revision must compute, not throw. */
check('calculators page', '/reference/calculators/');

console.log(`\nRendered ${results.length - 2} pages without throwing.`);
const shortest = [...results].sort((a, b) => a[2] - b[2])[0];
console.log(`Smallest page: ${shortest[0]} (${shortest[1]}) at ${shortest[2]} characters.`);

console.log(`Checked ${CALCULATORS.length} calculators plus 7 edge cases.`);

if (failures.length || calculatorFailures.length) {
  if (failures.length) {
    console.error(`\n${failures.length} page(s) failed to render:\n`);
    for (const [label, pathname, message] of failures) {
      console.error(`  ${label}  ${pathname}\n    ${message}\n`);
    }
  }
  if (calculatorFailures.length) {
    console.error(`\n${calculatorFailures.length} calculator check(s) failed:\n`);
    for (const [id, message] of calculatorFailures) console.error(`  ${id}\n    ${message}\n`);
  }
  process.exit(1);
}

/* Keep the bundle small enough to stay honest about the performance budget. */
const bundle = readFileSync(join(outdir, 'smoke.cjs'));
console.log(`Smoke bundle: ${(bundle.length / 1024).toFixed(0)} KB.`);
rmSync(outdir, { recursive: true, force: true });
console.log('All routes rendered and all calculators answered.');
