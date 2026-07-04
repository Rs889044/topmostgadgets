/**
 * All JSON-LD builders live here — pages compose these, never hand-write schema.
 * Honesty contract (CLAUDE.md rule 4): no aggregateRating, no offers, no fields we
 * can't back. The Product builder's type makes dishonest fields unrepresentable.
 */
import { absoluteUrl, canonicalUrl } from './seo';
import { AUTHOR_NAME, AUTHOR_SAME_AS, LOGO_PATH, SITE_NAME, SITE_URL } from './site';

const CONTEXT = 'https://schema.org';

export type JsonLd = Record<string, unknown>;

export function webSite(): JsonLd {
  return { '@context': CONTEXT, '@type': 'WebSite', name: SITE_NAME, url: SITE_URL + '/' };
}

export function organization(): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL + '/',
    logo: absoluteUrl(LOGO_PATH),
  };
}

export function person(): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'Person',
    name: AUTHOR_NAME,
    url: canonicalUrl('/about'),
    ...(AUTHOR_SAME_AS.length > 0 ? { sameAs: AUTHOR_SAME_AS } : {}),
  };
}

export interface Crumb {
  name: string;
  /** Site-relative path, e.g. "/best/phones-under-15000". Omit for the current page. */
  path?: string;
}

export function breadcrumbList(crumbs: Crumb[]): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(c.path ? { item: canonicalUrl(c.path) } : {}),
    })),
  };
}

export function itemList(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'ItemList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      url: canonicalUrl(it.path),
    })),
  };
}

/** Honest Product node — only fields we can always back. No ratings, no offers, ever. */
export function productNode(p: {
  name: string;
  description: string;
  brand: string;
  imagePath?: string | undefined;
}): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'Product',
    name: p.name,
    description: p.description,
    brand: { '@type': 'Brand', name: p.brand },
    ...(p.imagePath ? { image: absoluteUrl(p.imagePath) } : {}),
  };
}

export function faqPage(faqs: { q: string; a: string }[]): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function article(a: {
  headline: string;
  description: string;
  path: string;
  imagePath: string;
  datePublished: string; // ISO date — real dates only (docs/SEO.md freshness rules)
  dateModified: string;  // from the data-level lastUpdated field, never build time
}): JsonLd {
  return {
    '@context': CONTEXT,
    '@type': 'Article',
    headline: a.headline,
    description: a.description,
    mainEntityOfPage: canonicalUrl(a.path),
    image: absoluteUrl(a.imagePath),
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    author: person(),
    publisher: organization(),
  };
}
