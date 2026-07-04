# topmostgadgets.com

SEO-first gadget, electronics & home-appliance discovery site: curated **"Best / Top 10"
lists**, honest product pages, comparisons, buying guides, and free calculators. Sibling
of topmostmovies.com — same engineering discipline and SEO playbook, fresh codebase.
Full brief: `PROJECT-BRIEF.md`. Continuity lives in `docs/ROADMAP.md` (read it first
every session; update its session log before ending every session).

## Locked decisions (2026-07-03)

- **Domain**: topmostgadgets.com (confirmed; purchase pending — nothing blocks until deploy).
- **Market**: India-first. ₹ price bands, Amazon.in + Flipkart primary retailers,
  Indian English, India seasonal calendar. Content stays globally readable.
- **Affiliates**: none yet — apply after launch (Amazon requires a live site anyway).
  All affiliate/analytics/ads IDs are env-gated; unset ⇒ plain merchant links / no scripts.
- **Byline**: Rajat Sharma (real name; wired into bylines, /about bio, Person JSON-LD).
- **Seed categories (10)**: mobiles, laptops, earbuds, smartwatches, power banks, TVs,
  refrigerators, washing machines, air conditioners, printers.

## Stack

- **Astro** (latest, `output: 'static'`), content collections + Zod (via `astro:content`).
- **TypeScript** strict. **Tailwind CSS v4 via `@tailwindcss/vite`** (NOT the deprecated
  `@astrojs/tailwind`); `src/styles/global.css` starts with `@import "tailwindcss";`
  and holds design tokens in `@theme`.
- Node **22 LTS** (`.nvmrc`). Deploy: **Cloudflare Pages** from GitHub; build stays host-agnostic.

## Commands

- `npm run dev` / `npm run build` / `npm run preview`
- `npm run check` — astro check (types)
- `npm run validate-seo` — post-build SEO assertions over `dist/` (`scripts/validate-seo.ts`)
- `npm run qa` — check → build → validate-seo. **All green before any push.**

## Non-negotiable rules (never deviate without asking Rajat)

1. **NEVER scrape any retailer.** Product data is hand-curated from manufacturers'
   public spec sheets, in our own words. See `docs/DATA-SOURCES.md`.
2. **NO hardcoded prices anywhere.** "Check price on Amazon/Flipkart" buttons only.
   `priceBand` tags are editorial classification, not price claims.
3. **Affiliate links**: `rel="sponsored nofollow noopener"` + `target="_blank"`, built at
   render from env vars (`PUBLIC_AMAZON_TAG`, `PUBLIC_FLIPKART_AFFID`, …). Never hardcode
   IDs in content. Disclosure component on every page with affiliate links.
4. **Honesty**: never fabricate specs/ratings/availability; never claim hands-on testing;
   research-based framing stated on /how-we-rank; JSON-LD carries only honest fields
   (no fake `aggregateRating`, no `offers`); unknown data ⇒ "not specified";
   launch coverage uses officially announced info only.
5. **Images**: manufacturer press images only, stored locally, Astro `<Image>`,
   `imageSource` provenance field. Never hotlink retailer images.
6. **No thin pages**: minimum-item thresholds; fact-composed fallback intros + auto-FAQ;
   one "live set" source of truth for getStaticPaths AND internal links.
7. **No year in any content slug** (evergreen URLs; year lives in title/h1 only).
8. **Sitemap**: no build-time lastmod, no priority/changefreq. Real `lastUpdated`-backed
   lastmod only (Phase 4).
9. Keys/IDs in `.env` (git-ignored), documented in `.env.example`.
10. Ask before new dependencies or architectural changes.

## Conventions

- **Claude never commits or pushes** (Rajat's rule, 2026-07-04): finish work, get
  `npm run qa` green, leave the working tree for Rajat to review, commit and push
  manually. Every push to `master` = production deploy once Cloudflare is connected.
- Every session ends by updating `docs/ROADMAP.md` (status + session log).
- Substantive content edits bump the item's `lastUpdated` field; builds never auto-stamp dates.

## Docs index

`docs/`: PRD · ARCHITECTURE · DATA-MODEL (schema/tagging/ranking/slugs/lifecycle) ·
DATA-SOURCES · AFFILIATE · SEO (conventions + per-page checklist + freshness rules) ·
ADSENSE · OPERATIONS (go-live runbook) · GROWTH (seasonal calendar, refresh rota,
backlink plan, decay audit) · CONTENT-GUIDELINES · BLOG-GUIDELINES (+ _TEMPLATE) ·
KEYWORDS · ROADMAP (phases + session log — **the memory between sessions**).
