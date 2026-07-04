/**
 * Retailer link builder — the ONLY place buy links are constructed.
 * - IDs come from env vars; unset ⇒ plain merchant URLs (site works pre-affiliate).
 * - Exact product URLs (data `retailers`) are used when present; otherwise an honest
 *   retailer SEARCH URL is built from the product name (see DATA-MODEL amendments).
 * - Every retailer link: rel="sponsored nofollow noopener" + target="_blank".
 */

const AMAZON_TAG = (import.meta.env.PUBLIC_AMAZON_TAG as string | undefined) || undefined;
const FLIPKART_AFFID = (import.meta.env.PUBLIC_FLIPKART_AFFID as string | undefined) || undefined;

export const RETAIL_REL = 'sponsored nofollow noopener';

export interface RetailLink {
  retailer: 'amazon' | 'flipkart';
  label: string;
  href: string;
}

interface RetailerFields {
  name: string;
  retailers?: { amazon?: string; flipkart?: string; croma?: string };
}

export function retailLinks(p: RetailerFields): RetailLink[] {
  const amazon = new URL(
    p.retailers?.amazon ?? `https://www.amazon.in/s?k=${encodeURIComponent(p.name)}`,
  );
  if (AMAZON_TAG) amazon.searchParams.set('tag', AMAZON_TAG);

  const flipkart = new URL(
    p.retailers?.flipkart ?? `https://www.flipkart.com/search?q=${encodeURIComponent(p.name)}`,
  );
  if (FLIPKART_AFFID) flipkart.searchParams.set('affid', FLIPKART_AFFID);

  return [
    { retailer: 'amazon', label: 'Check price on Amazon', href: amazon.href },
    { retailer: 'flipkart', label: 'Check price on Flipkart', href: flipkart.href },
  ];
}
