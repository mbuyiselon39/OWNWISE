/**
 * THEME CONTROL
 * -------------
 * The palette in `src/index.css` declares a complete `[data-theme="dark"]`
 * mapping, but a token map with no switch is dead code. This module owns the
 * single source of truth for the chosen reading mode:
 *
 *   stored preference  ->  system preference  ->  light (paper)
 *
 * The choice is applied to <html data-theme> before first paint by the inline
 * bootstrap in index.html, so the page never flashes the wrong surface. This
 * module keeps later changes (toggle, cross-tab, OS-level change) in sync and
 * also updates the browser UI colour.
 */

export type ThemeChoice = 'light' | 'dark';
export type ThemePreference = ThemeChoice | 'system';

export const THEME_STORAGE_KEY = 'ow-theme';

const PAPER_CHROME = '#15243d';
const DARK_CHROME = '#0e1a2e';

const mq = (query: string) =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query)
    : null;

export function systemPrefersDark(): boolean {
  return mq('(prefers-color-scheme: dark)')?.matches ?? false;
}

/** Read the stored preference. Anything unrecognised is treated as `system`. */
export function readThemePreference(): ThemePreference {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    return raw === 'light' || raw === 'dark' ? raw : 'system';
  } catch {
    return 'system';
  }
}

export function resolveTheme(preference: ThemePreference = readThemePreference()): ThemeChoice {
  if (preference === 'light' || preference === 'dark') return preference;
  return systemPrefersDark() ? 'dark' : 'light';
}

/** What the document is actually showing right now. */
export function currentTheme(): ThemeChoice {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme: ThemeChoice) {
  const root = document.documentElement;
  if (theme === 'dark') root.dataset.theme = 'dark';
  else root.removeAttribute('data-theme');
  root.style.colorScheme = theme;

  // Two media-scoped tags are safest: a browser with no matchMedia support at
  // runtime still gets the right chrome colour from its own media query.
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((tag) => {
      const appliesToDark = (tag.getAttribute('media') ?? '').includes('dark');
      tag.setAttribute('content', appliesToDark ? DARK_CHROME : PAPER_CHROME);
    });

  window.dispatchEvent(new CustomEvent('ow:themechange', { detail: theme }));
}

/**
 * Stop the page behind an overlay from scrolling. Ref-counted so two stacked
 * overlays cannot fight over the body class.
 */
let lockCount = 0;
export function lockScroll() {
  lockCount += 1;
  document.body.classList.add('ow-overlay-open');
}
export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) document.body.classList.remove('ow-overlay-open');
}

/** Persist a preference and apply the resolved theme immediately. */
export function setThemePreference(preference: ThemePreference) {
  try {
    if (preference === 'system') window.localStorage.removeItem(THEME_STORAGE_KEY);
    else window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    /* private mode or storage disabled: the choice still applies for the session */
  }
  applyTheme(resolveTheme(preference));
}

/** Flip light <-> dark from whatever is currently on screen. */
export function toggleTheme(): ThemeChoice {
  const next: ThemeChoice = currentTheme() === 'dark' ? 'light' : 'dark';
  setThemePreference(next);
  return next;
}

/**
 * Keep the document in step with storage changes from other tabs and with
 * OS-level scheme changes while the reader has not made an explicit choice.
 * Returns a disposer.
 */
export function watchTheme(): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY && event.key !== null) return;
    applyTheme(resolveTheme());
  };
  const scheme = mq('(prefers-color-scheme: dark)');
  const onScheme = () => {
    if (readThemePreference() === 'system') applyTheme(resolveTheme());
  };

  window.addEventListener('storage', onStorage);
  scheme?.addEventListener('change', onScheme);
  return () => {
    window.removeEventListener('storage', onStorage);
    scheme?.removeEventListener('change', onScheme);
  };
}
