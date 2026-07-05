/**
 * Curated comparison pairs — NEVER auto-generate all pairs (docs/DATA-MODEL.md).
 * Add a pair only when the comparison is genuinely searched (seed from KEYWORDS.md,
 * later from Search Console). Both slugs must exist in the catalog; the live set
 * validates and orders each pair alphabetically for the URL.
 */
export const COMPARE_PAIRS: [string, string][] = [
  // phones
  ['moto-g85-5g', 'samsung-galaxy-m35-5g'],
  ['redmi-note-14-5g', 'samsung-galaxy-m35-5g'],
  ['cmf-phone-1', 'redmi-note-14-5g'],
  ['iqoo-z10-5g', 'poco-x7-pro'],
  ['nothing-phone-3a', 'poco-x7-pro'],
  ['iqoo-z9-5g', 'moto-g85-5g'],
  ['nothing-phone-3a', 'oneplus-nord-ce4'],
  // flagships — the head-to-heads people actually search
  ['apple-iphone-16', 'samsung-galaxy-s24'],
  ['apple-iphone-16-pro', 'samsung-galaxy-s24-ultra'],
  ['apple-iphone-16', 'google-pixel-9'],
  ['google-pixel-9', 'samsung-galaxy-s24'],
  ['apple-iphone-15', 'apple-iphone-16'],
  ['oneplus-12', 'samsung-galaxy-s24'],
  ['oneplus-12', 'oneplus-12r'],
  ['nothing-phone-2a', 'nothing-phone-3a'],
  // earbuds
  ['cmf-buds-pro-2', 'oneplus-nord-buds-3-pro'],
  ['realme-buds-air-5', 'redmi-buds-5'],
  ['samsung-galaxy-buds-fe', 'sony-wf-c510'],
];
