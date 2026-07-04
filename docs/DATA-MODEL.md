# Data model — products, tagging, ranking, slugs, lifecycle

One product = one JSON file in `src/content/products/`, validated by Zod at build
(bad data fails the build). A product appears in many lists via its tags.

## Product schema (implemented in Phase 2; authoritative sketch)

```ts
{
  name: string,                    // "Samsung Galaxy M35 5G"
  slug: string,                    // "samsung-galaxy-m35" — no year, ever
  category: CategorySlug,          // one of the taxonomy categories
  brand: BrandSlug,
  modelYear: number,               // 2025 | 2026 …
  status: 'current' | 'superseded' | 'discontinued',
  successorSlug?: string,          // required when status != 'current' if a successor exists
  lastUpdated: string,             // ISO date; bumped ONLY on substantive edits
  image: { src: string, alt: string, imageSource: string },  // local file + provenance
  specs: Record<string, string>,   // per-category ordered spec table, our own words
  keySpecChips: string[],          // ≤3, e.g. ["8GB RAM", "5000mAh", "AMOLED"]
  pros: string[], cons: string[],  // honest, specific
  whoFor: string, whoNot: string,  // "who it's for / who should skip it"
  editorialScore: number,          // 0–10, our research-based score (see Ranking)
  priceBand: PriceBandSlug,        // editorial classification, NOT a price claim
  useCases: UseCaseSlug[],         // gaming | students | office | family | travel | creators
  features: FeatureSlug[],         // per-category feature tags (5g, amoled, inverter, …)
  retailers?: { amazon?: string, flipkart?: string, croma?: string }, // plain product URLs
  faq?: { q: string, a: string }[],
}
```

### Amendments (2026-07-04, Phase 2 implementation)

- **`retailers` is optional.** Exact product URLs must be hand-verified in a browser;
  until then, buy buttons fall back to honest retailer **search URLs** built from the
  product name (affiliate tags attach to search URLs the same way). Replacing search
  URLs with verified product URLs is part of the refresh rota.
- **`image` is optional during catalog build-out.** Cards and product pages render a
  reserved-space placeholder (CLS 0) until a manufacturer press image is sourced with
  `imageSource` provenance. An image-sourcing pass is scheduled before Phase 5 content.
- **Verification pass required before lists go public** (Phase 5 gate): every product's
  spec rows and priceBand were seeded from spec-sheet research and must be re-verified
  against the manufacturer's current India page (web check); bands drift with street
  prices — re-classify where needed and bump `lastUpdated` on real changes.
- The implemented Zod schema lives in `src/content.config.ts`; taxonomy (categories,
  bands, use cases, features, brands) in `src/lib/taxonomy.ts`. File name = slug.

## Taxonomy (lib/taxonomy.ts — single source of truth)

- **Categories (10 at launch)**: mobiles, laptops, earbuds, smartwatches, power-banks,
  tvs, refrigerators, washing-machines, air-conditioners, printers.
- **Price bands are per-category** (₹, India), e.g.
  - mobiles: under-10000, under-15000, under-20000, under-30000, flagship
  - laptops: under-40000, under-60000, under-80000, premium
  - earbuds: under-2000, under-3000, under-5000, premium
  - ACs: under-30000, under-40000, premium · TVs: under-30000, under-50000, premium
  (finalized against KEYWORDS.md volumes in Phase 2)
- **Use cases**: gaming, students, office, family, travel, creators.
- **Features are per-category** (each has a display name + slug), e.g. mobiles: 5g,
  amoled, nfc, 8gb-ram; ACs: inverter, 1-ton, 1.5-ton, 5-star; washing machines:
  front-load, top-load; earbuds: anc. Feature tags exist to generate combo pages —
  only add a feature that has real query volume (KEYWORDS.md).

## Combo/list generation & thresholds (anti-thin-page)

A list page is generated only if it passes the minimum-item threshold:
- category × price band: ≥5 products
- + use case or feature or brand: ≥4 products
- /alternatives/[product]: ≥4 genuine in-catalog alternatives
- /compare/[a]-vs-[b]: only curated pairs (both products exist; comparison genuinely
  searched — seeded from KEYWORDS.md, never auto-generated for all pairs)

`lib/liveset.ts` computes the set of pages that exist; `getStaticPaths` AND all
internal-link components consume it. Products with `status != 'current'` are excluded
from all "best" lists automatically (their product pages stay live with a successor
banner).

## Ranking (implemented in `src/lib/ranking.ts` — shown on /how-we-rank)

`rankScore = editorialScore (0–10, research-based, published on product pages)
+ 0.2 × years-within-last-3 (recency bonus, max +0.6 for current-year models)`.
Ties break by editorialScore, then name (deterministic builds). We never rank by
commission. Editorial override files (pinning a hand-ordered top 3 for flagship
lists via `src/content/lists/`) are a Phase 5 addition.

**Band semantics are cumulative**: "under-20000" lists include every cheaper band's
products too (that's how buyers search); `flagship`/`premium` match only themselves.
Combos hang off a live parent band list, need ≥4 items, and are skipped if their item
set duplicates any earlier list in the category (band > feature > use case > brand
priority). Compare pairs are curated in `src/lib/compare-pairs.ts` — never exhaustive.
Alternatives = same category within ±1 band, top 6 by rank, ≥4 required.

## Slugs

- Products: brand + model, lowercase-hyphenated, **no year** ("samsung-galaxy-m35").
- Lists: natural query order ("phones-under-15000", "gaming-laptops-under-60000",
  "5g-phones-under-15000", "samsung-phones-under-20000").
- Compare: alphabetical order of product slugs, "-vs-" separator.
- **No year in any slug** — the year lives in title/h1, derived at build (see docs/SEO.md).

## Lifecycle

`current` → listed everywhere. `superseded` → off lists, page live + successor banner
(keeps backlinks, passes users forward). `discontinued` → off lists; page stays until a
quarterly audit decides: keep (still has traffic), or 301 to successor/category hub.
Never redirect to the homepage. Every substantive data edit bumps `lastUpdated`.
