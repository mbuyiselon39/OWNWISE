/**
 * Asset resolution that survives deployment to a subpath.
 *
 * The site is a single file with hash routing, so the document URL never
 * changes path. A relative asset reference therefore resolves correctly on:
 *   - a root domain           https://example.com/            -> ./images/x.jpg
 *   - a GitHub Pages project  https://user.github.io/OWNWISE/ -> ./images/x.jpg
 *
 * Absolute references such as /images/x.jpg break on a project subpath, so all
 * imagery goes through this helper instead.
 */
export const asset = (path: string): string => {
  const clean = path.replace(/^\/+/, '');
  // Resolved against the deployment root (not the current URL) so images still
  // load when a page is opened directly on a deep path such as /library/foundations/.
  return `${deploymentBase()}${clean}`;
};

/** Absolute URL of the current deployment root, used for canonicals and sharing. */
export function deploymentBase(): string {
  if (typeof window === 'undefined') return 'https://ownwise.og365capital.co.za/';
  const { origin, pathname } = window.location;

  // Root domain or custom domain deployment.
  if (!origin.includes('github.io')) {
    return pathname.startsWith('/OWNWISE') ? `${origin}/` : `${origin}/`;
  }

  // GitHub Pages project deployment: keep the repository segment.
  const segment = pathname.split('/').filter(Boolean)[0];
  return segment ? `${origin}/${segment}/` : `${origin}/`;
}

/**
 * Absolute site root without a trailing slash, used for canonical URLs,
 * Open Graph URLs and structured data.
 *
 * On a GitHub Pages project site the root includes the repository segment,
 * so canonicals point at the deployment that is actually live rather than a
 * domain that may not be configured yet.
 */
export function siteRoot(): string {
  if (typeof window === 'undefined') return 'https://ownwise.og365capital.co.za';
  const { origin, pathname } = window.location;
  if (origin.includes('github.io')) {
    const segment = pathname.split('/').filter(Boolean)[0];
    return segment ? `${origin}/${segment}` : origin;
  }
  return 'https://ownwise.og365capital.co.za';
}
