# Roadmap & session log

**This file is the memory between sessions.** Read it first; update status + session log
before ending every session. Full brief: `PROJECT-BRIEF.md`. Rules: `CLAUDE.md`.

## Status: Phase 3 complete (engine + all routes live, 107 pages) — catalog tranches continue

- [x] **Phase 0 — Docs + scaffold** (2026-07-03)
  - [x] CLAUDE.md + all docs/ (PRD, ARCHITECTURE, DATA-MODEL, DATA-SOURCES, AFFILIATE,
        SEO, ADSENSE, OPERATIONS, GROWTH, CONTENT-GUIDELINES, BLOG-GUIDELINES,
        _TEMPLATE, KEYWORDS, ROADMAP)
  - [x] Astro 7 + Tailwind v4 (@tailwindcss/vite) + @astrojs/sitemap + TS strict scaffold
  - [x] `.nvmrc` (22) · `.gitignore` · `.env.example` · git init (master)
  - [x] `scripts/validate-seo.ts` v1 (site-wide invariants) wired as `npm run validate-seo`
  - [x] QA gate green: check → build → validate-seo
- [x] **Phase 1 — Foundations** (2026-07-04): BaseLayout, design tokens
      (light/airy/commerce-grade), Header/Footer (+ disclosure line), `<Seo>` component
      (max-image-preview:large baked in), Breadcrumbs (+BreadcrumbList), `lib/jsonld.ts`
      (WebSite/Organization/Person/BreadcrumbList/ItemList/Product/FAQPage/Article),
      legal placeholder pages ×6 + 404 + robots.txt + favicon + og-default.png
- [~] **Phase 2 — Data layer** (in progress):
  - [x] Zod product schema in `src/content.config.ts` (status/lastUpdated/features,
        strict, superRefine cross-checks vs taxonomy) — bad data fails the build
  - [x] `lib/taxonomy.ts`: 10 categories, per-category ₹ bands + feature tags,
        use cases, brands registry
  - [x] Catalog tranche 1 (27): mobiles ×14 (under-15000 ×5, under-20000 ×5,
        under-30000 ×4), earbuds ×13 (under-2000 ×4, under-3000 ×5, under-5000 ×4)
  - [ ] Tranche 2: smartwatches, power banks, TVs (~30 products)
  - [ ] Tranche 3: refrigerators, washing machines, ACs, printers, laptops (~40)
  - [ ] 2026-model sweep via web research (catalog is ≤2025 models so far)
  - [ ] Image-sourcing pass (manufacturer press images + imageSource provenance)
  - [ ] Pre-launch verification pass: re-verify specs + price bands against
        manufacturer India pages (REQUIRED before lists go public — see DATA-MODEL)
- [x] **Phase 3 — Engine** (2026-07-04): `lib/liveset.ts` (single live set feeding
      getStaticPaths AND internal links; cumulative bands; combo thresholds + duplicate-set
      guard), `lib/ranking.ts` (score + recency, documented), `lib/affiliate.ts` (env-gated,
      search-URL fallback), curated `compare-pairs.ts`; routes: /best (+24 lists),
      /product ×27, /category ×2, /brand ×7, /compare ×10 (+index), /alternatives ×27,
      upgraded homepage + nav. 107 pages, QA green.
- [ ] **Phase 4 — SEO**: validate-seo per-pattern JSON-LD rules, segmented sitemaps +
      real-lastmod policy, internal-linking pass, RSS, llms.txt, image-SEO pass
- [ ] **Phase 5 — Content**: flagship intros + FAQs, explainer pillars, author bio +
      bylines, first 2 tools (AC tonnage, TV size), 4–6 blog posts per KEYWORDS P1/P4,
      seasonal calendar armed (GROWTH.md)
- [ ] **Phase 6 — Monetization & legal**: consent banner, gated GA4/AdSense/affiliate,
      AdSlot, ads.txt, real legal pages, /affiliate-disclosure, /how-we-rank
- [ ] **Phase 7 — Performance & QA**: Lighthouse 95+, CLS 0, font/image optimization
- [ ] **Phase 8 — Go-live**: Cloudflare Pages, domain, Search Console + Bing, sitemaps,
      IndexNow in CI → GROWTH.md routine (Rajat's checklist: docs/OPERATIONS.md)

## Decisions log

- 2026-07-03 · Domain **topmostgadgets.com** confirmed (purchase pending — blocks
  nothing until Phase 8). Market **India-first**. Affiliates: **none yet**, apply
  post-launch. Byline: **Rajat Sharma** (real name). Seed categories: the suggested 10.
- 2026-07-03 · Upgraded brief adopted (PROJECT-BRIEF.md): adds freshness/lifecycle
  system, seasonal calendar, tools/linkable assets, feature-tag dimension, Discover/
  image SEO, AEO/llms.txt, author entity, /alternatives, snippet formatting,
  segmented sitemaps + IndexNow.

## Session log

### 2026-07-04 — Session 5: Image pipeline (Wikimedia + tiers)
- Goal reaffirmed by Rajat: maximize organic traffic → AdSense approval; feature popular
  + latest devices for current buzz. Advised AGAINST bulk-importing 1000–2000 thin pages
  (AdSense-rejection trigger) — instead curate ~150–250 quality products; the engine
  multiplies them into 600–1000+ substantive list/alt/compare pages (traffic lives on
  list pages, not product pages).
- Built 3-tier image strategy (docs/DATA-SOURCES.md "Images"): Wikimedia Commons fetcher
  now, manufacturer press by hand, placeholder default; PA-API for bulk later.
- `scripts/fetch-images.ts` (`npm run fetch-images [-- --apply] [--slug=]`): Commons API,
  license allowlist, HARD match guards (brand token + model number + variant word like
  pro/ultra/fe + ≥0.6 token match), manual approval via `.image-candidates.json`. Schema
  extended (license/attribution/licenseUrl); Zod fails build if CC-BY/BY-SA lacks
  attribution. ProductImage now uses Astro <Image> (WebP, responsive, CLS 0) via
  `lib/product-images.ts` glob resolver; renders CC credit; new /image-credits page
  (footer-linked, noindex).
- **Reality check**: Wikimedia coverage of budget Indian gadgets is poor. First dry run:
  6 "matches", 5 WRONG (CMF Phone 2 Pro for CMF 1; Note 14 Pro for Note 13/14; A40/A15
  for M15; 3a Pro for 3a) — the approval gate caught every one. Hardened matcher → only
  cmf-phone-1 verified correct (checked its Commons page); applied that one. 26/27 stay
  on placeholders. This is expected, not a failure — PA-API is the real scale answer.
- QA green: 108 pages (adds /image-credits), 0 warnings. Uncommitted for Rajat.
- **Next**: catalog tranche 2 biased to popular+latest (flagships more likely to have
  Commons images too) — or Phase 4 SEO. Run `npm run fetch-images` after each tranche.

### 2026-07-04 — Session 4: Phase 3 (engine + all routes)
- **New convention: Claude no longer commits/pushes — Rajat does both manually**
  (CLAUDE.md updated). This session's work is uncommitted in the working tree.
- Engine: liveset (cumulative band semantics, MIN_BAND=5/MIN_COMBO=4/MIN_ALTS=4,
  duplicate-item-set guard so near-identical combos are skipped), ranking
  (editorialScore + recency ≤+0.6, on /how-we-rank + DATA-MODEL), affiliate link
  builder (env-gated tags, honest search-URL fallback, rel=sponsored nofollow noopener),
  10 curated compare pairs.
- Routes shipped: 24 /best lists (incl. combos like 6000mah-battery-phones-under-15000,
  anc-earbuds-under-3000, phones-for-family-under-20000), /best + /compare indexes,
  27 products, 27 alternatives, 10 compares, 2 category hubs, 7 brand hubs, homepage
  with live category tiles (unlinked "coming soon" for empty categories). 107 pages.
- Components: ProductCard (rank badge/chips/why-line/buy CTAs), BuyButtons,
  AffiliateDisclosure, FaqBlock, ListCard, ProductImage (reserved-space placeholder).
- Lists render byline + real "Last updated" (= newest item lastUpdated), fact-composed
  intros, auto-FAQ from list data, top-3 mini table, related lists.
- Fixed during visual QA: Astro whitespace collapse around inline links ("rankand"),
  FAQ singular/plural grammar, use-case labels in mini-table.
- QA green: astro check 0/0, build 107 pages, validate-seo 107 OK / 0 warnings.
- **Next**: Rajat reviews + commits/pushes. Then Phase 2 tranches 2–3 (smartwatches,
  power banks, TVs, then appliances) — every new product auto-joins lists; or start
  Phase 4 SEO hardening (per-pattern validate-seo rules, segmented sitemaps, llms.txt).

### 2026-07-04 — Session 3: Phase 2 (part 1)
- Contact email: Rajat confirmed interim address **r2s889044@gmail.com** (deliberate
  separate inbox, NOT a typo of rs889044) → site.ts; swap to hello@ at go-live.
- Taxonomy: 10 categories with per-category ₹ bands, feature tags (combo-page fuel),
  use cases, brands registry. Product Zod schema: strict + superRefine (brand must be
  registered, band must belong to category, features validated per category).
- Schema decisions (documented in DATA-MODEL amendments): `retailers` optional →
  buy buttons fall back to retailer search URLs until hand-verified product URLs
  exist; `image` optional during build-out → reserved-space placeholder, CLS 0.
- Catalog tranche 1: 27 products (14 phones, 13 earbuds), specs limited to
  manufacturer-verifiable rows, honest pros/cons/whoFor/whoNot, editorial scores.
  All ≤2025 models (knowledge cutoff) — 2026 sweep + verification pass scheduled.
- Astro 7/Zod 4 modernization: `z` from `astro/zod`, `code: 'custom'`, `z.url()`.
- QA green (0 errors/warnings/hints). Pushed.
- **Next session: finish Phase 2 tranche 2** (smartwatches, power banks, TVs) or
  jump to Phase 3 engine with current 27 (mobiles/earbuds lists already viable —
  7 combo pages pass thresholds). Recommend: Phase 3 next for visible progress,
  tranches continue after.

### 2026-07-04 — Session 2: Phase 1
- GitHub remote live: github.com/Rs889044/topmostgadgets (Rajat pushed Phase 0).
  Domain purchase still pending (blocks nothing until Phase 8).
- Libs: `site.ts` (identity constants), `seo.ts` (canonicalUrl/absoluteUrl),
  `jsonld.ts` (all builders; Product type makes ratings/offers unrepresentable).
- Components: Seo, BaseLayout (skip link), Header (links only to existing pages —
  category nav waits for Phase 3 hubs), Footer (disclosure line + legal links),
  Breadcrumbs (visual + JSON-LD).
- Tokens in global.css: near-white canvas, indigo accent (AA link shade), card
  radius/shadow, focus-visible, reduced-motion, `.prose-basic`. System font stack for
  now — self-hosted variable font is a Phase 7 decision.
- Pages: about, contact, how-we-rank, affiliate-disclosure, privacy-policy,
  cookie-policy (honest placeholder-but-real content), 404, homepage rewrite.
  robots.txt, favicon.svg, og-default.png (qlmanage-rendered placeholder; real OG art
  in Phase 7). Contact email hello@topmostgadgets.com — Rajat must set up forwarding
  (OPERATIONS.md).
- Fixed validate-seo bug: attribute regex truncated values at apostrophes
  (privacy description measured 44 chars); now quote-aware.
- QA green (8 pages, 0 warnings). Visual check: desktop + true-390px mobile verified
  via headless Chrome (note: Chrome's --window-size clamps at 500px — use the iframe
  trick in scratchpad for real mobile-width shots).
- **Next session: Phase 2** — Zod product schema + content collections, taxonomy lib,
  seed catalog begins (target ~100–150 products / 10 categories; start with mobiles +
  earbuds for fastest credible lists). No blockers.

### 2026-07-03 — Session 1: Phase 0
- Asked + locked the 5 setup questions (see Decisions log).
- Wrote PROJECT-BRIEF.md (upgraded brief), CLAUDE.md, all 14 docs.
- Scaffolded Astro 7.0.6 / Tailwind 4.3.2 / @astrojs/sitemap 3.7.3 / TS strict /
  Node 22 (.nvmrc); placeholder homepage with full head tags; design-token stubs in
  global.css.
- validate-seo v1: h1/title/description/canonical/robots(max-image-preview:large)/OG/
  JSON-LD-parse checks over dist/, uniqueness across pages; 404.html exempt.
- git init on master; initial commit; QA gate run.
- **Next session: Phase 1** (BaseLayout, Seo component, jsonld lib, Header/Footer,
  legal placeholders). No blockers. Rajat's parallel item: purchase the domain.
