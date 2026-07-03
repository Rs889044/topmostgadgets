# Roadmap & session log

**This file is the memory between sessions.** Read it first; update status + session log
before ending every session. Full brief: `PROJECT-BRIEF.md`. Rules: `CLAUDE.md`.

## Status: Phase 0 complete → next up Phase 1

- [x] **Phase 0 — Docs + scaffold** (2026-07-03)
  - [x] CLAUDE.md + all docs/ (PRD, ARCHITECTURE, DATA-MODEL, DATA-SOURCES, AFFILIATE,
        SEO, ADSENSE, OPERATIONS, GROWTH, CONTENT-GUIDELINES, BLOG-GUIDELINES,
        _TEMPLATE, KEYWORDS, ROADMAP)
  - [x] Astro 7 + Tailwind v4 (@tailwindcss/vite) + @astrojs/sitemap + TS strict scaffold
  - [x] `.nvmrc` (22) · `.gitignore` · `.env.example` · git init (master)
  - [x] `scripts/validate-seo.ts` v1 (site-wide invariants) wired as `npm run validate-seo`
  - [x] QA gate green: check → build → validate-seo
- [ ] **Phase 1 — Foundations**: BaseLayout, design tokens (light/airy/commerce-grade),
      Header/Footer (+ disclosure line), `<Seo>` component, Breadcrumbs, `lib/jsonld.ts`
      (incl. Person), placeholder legal pages
- [ ] **Phase 2 — Data layer**: Zod product schema (status/lastUpdated/features),
      `lib/taxonomy.ts`, seed catalog ~100–150 products / 10 categories
      (mobiles, laptops, earbuds, smartwatches, power banks, TVs, refrigerators,
      washing machines, ACs, printers)
- [ ] **Phase 3 — Engine**: tagging → live set → all routes (best/hub/product/compare/
      alternatives + index hubs), honest ranking (document in DATA-MODEL + /how-we-rank)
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
