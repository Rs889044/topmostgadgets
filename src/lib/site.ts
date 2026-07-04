/** Site-wide constants — the single place identity facts live. */

export const SITE_URL = 'https://topmostgadgets.com';
export const SITE_NAME = 'Topmost Gadgets';
export const TAGLINE =
  'Honest, research-based best-of lists for gadgets, electronics and home appliances in India.';

export const AUTHOR_NAME = 'Rajat Sharma';
/** Public profile URLs for the author entity (Person sameAs). Fill as they exist. */
export const AUTHOR_SAME_AS: string[] = [];

/**
 * Contact address — temporary Gmail until the domain mailbox exists; swap to
 * hello@topmostgadgets.com at go-live (see docs/OPERATIONS.md).
 */
export const CONTACT_EMAIL = 'r2s889044@gmail.com';

/** Raster/vector logo used in Organization JSON-LD; real logo art lands in Phase 7. */
export const LOGO_PATH = '/favicon.svg';
export const DEFAULT_OG_IMAGE = '/og-default.png';
