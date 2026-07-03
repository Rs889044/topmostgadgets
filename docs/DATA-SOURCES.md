# Data sources & compliance

## The rule that overrides everything

**NEVER scrape Amazon, Flipkart, or any retailer.** Not for specs, not for prices, not
for images, not for review counts. It violates their ToS, risks legal action, and
endangers AdSense approval. No exceptions, no "just this once" — ask Rajat before any
change to this policy.

## Where product data comes from

1. **Manufacturer public spec sheets / press pages** — specs summarized in our own
   words (never copy-pasted marketing text). This is the primary source.
2. **Manufacturer press images / official renders** — downloaded, stored locally in the
   repo, optimized by Astro `<Image>`. Every product records `imageSource` (URL of the
   official page it came from). Never hotlink; never use retailer images.
3. **Official retailer product URLs** (for buy buttons) — the URL only, hand-picked;
   nothing else is taken from retailer pages.

## What we never publish

- Prices (stale in days; Amazon requires ≤24h freshness we cannot honor statically).
- Ratings/review counts from any retailer.
- Availability claims.
- Specs we could not verify on a manufacturer source → show "not specified".

## Future: official APIs (post-qualification)

Once affiliate accounts are approved and meet API thresholds (Amazon PA-API requires
qualifying sales; Flipkart has its own affiliate API), a `scripts/fetch-data` may
enrich product records (e.g. canonical retailer URLs). Design rules:
- API data lands in the same product JSON files, clearly separated; hand-curated
  editorial fields stay authoritative.
- Still no displayed prices unless we move to a rendering model that can honor
  freshness requirements — a decision for Rajat, not a default.

## Provenance checklist for adding a product

1. Spec sheet URL found on manufacturer's site → summarize specs in our own words.
2. Press image downloaded → `image.imageSource` set → alt text written.
3. Retailer URLs hand-picked (plain, no affiliate params — those are env-built).
4. `lastUpdated` set to today. Zod validates on build.
