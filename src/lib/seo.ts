import { SITE_URL } from './site';

/**
 * Canonical URL for a pathname on the production origin.
 * Directory-format pages get a trailing slash; file routes (.xml, .txt, …) don't.
 */
export function canonicalUrl(pathname: string): string {
  let p = pathname;
  if (!/\.[a-z0-9]+$/i.test(p) && !p.endsWith('/')) p += '/';
  if (!p.startsWith('/')) p = '/' + p;
  return SITE_URL + p;
}

/** Absolute URL for a site-relative path (og:image, JSON-LD image/logo, …). */
export function absoluteUrl(path: string): string {
  return path.startsWith('http') ? path : SITE_URL + (path.startsWith('/') ? path : '/' + path);
}
