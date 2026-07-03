# Architecture

Static Astro site (`output: 'static'`), TypeScript strict, Tailwind v4 via
`@tailwindcss/vite`, deployed on Cloudflare Pages from GitHub (`master` = production).
No server runtime; everything is decided at build time.

## Directory layout (target state)

```
src/
  pages/            # routes (see URL map below)
  layouts/          # BaseLayout.astro
  components/       # Seo, Breadcrumbs, ProductCard, SpecTable, ProsCons,
                    # BuyButtons, AffiliateDisclosure, AdSlot, Analytics,
                    # AdSenseLoader, ConsentBanner, FaqBlock, RelatedLists…
  lib/              # jsonld.ts (all JSON-LD builders), taxonomy.ts, ranking.ts,
                    # liveset.ts (single source of truth for generated pages),
                    # affiliate.ts (env-gated link builders), seo.ts
  content/          # content collections
    products/       # one JSON file per product (Zod-validated)
    lists/          # editorial overrides for flagship lists (intros, FAQs)
    guides/         # markdown pillar pages
    blog/           # markdown posts
  styles/global.css # @import "tailwindcss" + @theme design tokens
scripts/
  validate-seo.ts   # post-build SEO gate (npm run validate-seo)
docs/               # project docs + ROADMAP session log
public/             # favicon, self-hosted font, og-default image
```

## URL map → source

| Route | Source |
|---|---|
| `/` | pages/index.astro |
| `/category/[slug]`, `/brand/[slug]` | hubs from taxonomy + live set |
| `/best/` + `/best/[combo]` | tagging engine + live set |
| `/product/[slug]` | products collection |
| `/compare/` + `/compare/[a]-vs-[b]` | curated pair list × products |
| `/alternatives/[slug]` | products with ≥4 in-catalog alternatives |
| `/tools/[slug]` | Astro islands (vanilla TS) |
| `/guides/[slug]`, `/blog/[slug]` | markdown collections |
| legal + ads.txt + robots.txt + rss.xml | static/dynamic pages |

## Key mechanisms

- **Live set** (`lib/liveset.ts`): computes every page that exists (lists passing
  minimum-item thresholds, valid compare pairs, alternatives with ≥4 items). Used by BOTH
  `getStaticPaths` and every internal-link component — so we never link to a page that
  isn't generated.
- **Env gating**: `affiliate.ts` builds retailer URLs from `PUBLIC_*` env vars; unset ⇒
  plain merchant URLs. Same pattern gates GA4/AdSense loaders behind consent + ID.
- **JSON-LD**: single `lib/jsonld.ts` with typed builders (WebSite, Organization, Person,
  BreadcrumbList, ItemList, Product-honest, FAQPage, Article). Pages compose, never
  hand-write schema.
- **Data fetch slot**: product data is hand-curated JSON now; a future `scripts/fetch-data`
  (Amazon PA-API / Flipkart API, post-qualification) may enrich the same files —
  the schema keeps curated fields authoritative.

## Build & QA pipeline

`npm run qa` = `astro check` → `astro build` → `validate-seo` (crawls dist/, asserts
title/description/canonical/OG/h1/robots + JSON-LD parse; per-pattern schema rules added
in Phase 4). CI on Cloudflare Pages runs the same build; pushes to master only after
local QA is green.
