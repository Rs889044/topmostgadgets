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

## Images: the tiered strategy (implemented 2026-07-04)

Product images come from free/licensed sources ONLY — never retailer scraping/hotlinking.
Three tiers, best-available wins:

1. **Wikimedia Commons** (`scripts/fetch-images.ts`, `npm run fetch-images`) — genuinely
   free-licensed (CC0/PD/CC-BY/CC-BY-SA) images with a real API. **Coverage of budget
   Indian gadgets is poor** (~1 in 9 of the first catalog got a confident, correct match);
   good for iconic flagships, thin for mid-range phones/earbuds/appliances. The script is
   guarded HARD because Commons search returns false matches (a highway, the "Pro" variant,
   a different phone entirely): brand-token + model-number + variant-word (`pro/ultra/plus/
   lite/fe…`) checks, license allowlist, ≥0.6 name-token match, and a **manual approval
   step** — dry run writes `scripts/.image-candidates.json`, a human verifies each against
   its Commons page, only `approved:true` rows download. Nothing auto-applies. CC-BY/BY-SA
   attribution is stored, rendered as an image credit, and listed on `/image-credits`
   (Zod fails the build if attribution is missing).
2. **Manufacturer press images** — added by hand, license `"press"`, no attribution line.
   Highest quality + fully clean; realistic for the top ~150 traffic products.
3. **Branded-initials placeholder** — the default. CLS-safe, looks intentional. A page
   with a placeholder is NOT a broken page.

**Amazon PA-API** (best source — licensed images + structured specs in one call) unlocks
only after the Associates account earns 3 qualifying sales; a fetch-script slots into the
same `image` schema then (see below). This is the real long-term answer at 1000+ products.

**Key point for scale:** don't block launch or list quality on images. Traffic comes from
list pages ("best phone under 15000"), which rank fine with placeholders; images improve
CTR/polish but are not a ranking factor. Source images opportunistically, PA-API in bulk later.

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
