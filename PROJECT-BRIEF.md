You are starting a brand-new project in this empty folder. Read this entire brief before
writing anything, then begin with Phase 0 (docs + scaffold). Ask me the "Questions for the
user" at the end of this brief before building pages.

# Project: topmostgadgets.com

An **SEO-first gadget, electronics & home-appliance discovery site** that publishes curated
**"Best / Top 10" product lists** and honest product pages across many dimensions.
It is the sibling of my existing, working site **topmostmovies.com** (Astro static,
~750 pages, multi-dimensional tagging → long-tail list pages, docs-driven continuity
between sessions). Copy that project's engineering discipline and SEO playbook exactly —
but this is a **completely fresh codebase and a different domain**: products, not movies.

**Revenue model (both matter):**
1. **Google AdSense** (after approval).
2. **Affiliate links** — Amazon (Associates) and Flipkart (Affiliate Program) as primary;
   plus quick-commerce/e-commerce (Blinkit, Zepto, Instamart, Croma etc.) via affiliate
   aggregators (Cuelinks / EarnKaro / INRDeals) where direct programs don't exist.

**Goal:** maximum organic search traffic → ad impressions + affiliate clicks. **SEO, page
speed, honest original content, and a product-forward UI ARE the product.**

## Catalog scope

All consumer tech + home machines: mobiles, laptops, tablets, TVs, refrigerators, washing
machines, air conditioners, printers, monitors, earbuds/headphones, smartwatches, power
banks, routers, keyboards/mice, cameras, speakers, kitchen appliances (microwave, mixer
grinder, air fryer), water purifiers, vacuum cleaners — extensible. **One product = one
record** that can appear in many lists via tagging.

## Differentiation strategy (this is the whole game)

1. **Multi-dimensional tagging → long-tail combos competitors under-serve.** Dimensions:
   - **category** (mobiles, laptops, refrigerators…)
   - **brand** (Samsung, Apple, Xiaomi, LG, HP, boAt…)
   - **price band** (per-category bands, e.g. phones: under-10000 / under-15000 /
     under-20000 / under-30000 / flagship; laptops: under-40000 / under-60000 …)
   - **use case** (gaming, students, office/work-from-home, family, travel, creators)
   - **key features/specs** (per-category feature tags: 5G, AMOLED, NFC, RAM/battery
     tiers; inverter, tonnage, star rating; front-load/top-load; ANC; screen size…) —
     this dimension multiplies the long tail: "best 5G phones under 15000", "best
     1.5-ton inverter ACs", "best ANC earbuds under 3000".
   - **year** (2025, 2026 models)
   - Combos are the crown jewel: "best phone under 15000", "best gaming laptop under
     60000", "best washing machine for family of 4" — plus **brand × price**
     ("best Samsung phone under 20000") and **feature × price** combos. Price-band ×
     category queries have massive volume (especially India) and are natively generated
     by our tagging. Minimum-item thresholds (see SEO requirements) keep the combinatorics
     from ever producing thin pages.
2. **Honest, research-based verdicts** — clear pros/cons, "who should buy this / who
   shouldn't", spec comparisons in plain English. We never pretend to have lab-tested a
   device we haven't touched (see Honesty rules). Google's product-review guidance rewards
   genuine comparative value and punishes thin affiliate pages — our content must always
   answer "what does this page add beyond the Amazon listing?"
3. **Jargon-free explainers** as pillar pages (the equivalent of the movie site's
   age-ratings page): "AC tonnage explained", "OLED vs QLED vs Mini-LED", "inverter vs
   non-inverter", "front load vs top load". Every product page links to its category's
   explainer. These win "what is X" queries and anchor the internal-link topic clusters.
4. **Freshness discipline** — "best X" SERPs churn constantly; an accurately refreshed
   evergreen URL beats a competitor's stale 2024 post. See the Freshness &
   content-lifecycle section — it is as load-bearing as the tagging engine.
5. **Free interactive tools** (calculators) — our linkable assets and featured-snippet
   winners. A new affiliate site earns backlinks with tools, not listicles. See the
   Interactive tools section.
6. **Seasonal coverage timed to India's shopping calendar** — festive sales, summer AC
   season, back-to-school. Predictable spikes, planned in advance. See the Seasonal &
   event traffic calendar section.

## Freshness & content-lifecycle system (the SEO gap most affiliate sites ignore)

- **Evergreen URLs — never put the year in a list/comparison/guide slug**
  (`/best/phones-under-15000`, NOT `/best/phones-under-15000-2026`). The year lives in
  the `<title>`/h1 ("Best Phones Under ₹15,000 in India (2026)") and is derived at build
  time, so titles refresh automatically while URLs keep their accumulated authority and
  backlinks. New-URL-per-year is how competitors reset their own rankings every January.
- **Honest `dateModified` / "Last updated"**: lists, products, and guides display a
  "Last updated: <date>" line backed by a real `lastUpdated` field in the data, bumped
  only on substantive edits (rank change, product swap, rewritten intro) — never
  auto-stamped at build time (same class of bug as sitemap lastmod; Google detects and
  ignores fake freshness). `dateModified` in JSON-LD comes from the same field.
- **Refresh rota**: a documented cadence — top-traffic money lists re-verified monthly,
  the rest quarterly: swap discontinued items, admit worthy new launches, re-check ranks.
  Each refresh is logged in the ROADMAP session log.
- **Product lifecycle**: every product carries `status: current | superseded |
  discontinued`. Non-current products drop out of "best" lists automatically at build;
  the product page itself stays live with a "successor" banner linking to the replacement
  (it keeps its backlinks and passes users forward). Only 301 a product URL when the page
  is truly retired, and only to its closest successor or category hub — never to the
  homepage.
- **Quarterly content-decay audit** (documented in GROWTH.md): using Search Console data,
  prune or merge pages that never earned impressions, and refresh decaying former winners
  first. Content decay is where affiliate sites die; this audit is the countermeasure.

## Seasonal & event traffic calendar (India-specific — plan content around it)

- The Indian shopping year is spiky and predictable: **Republic Day sales (Jan)** →
  **summer (Mar–Jun: ACs, coolers, refrigerators)** → **back-to-school/college (Jun–Jul:
  laptops, tablets)** → **monsoon (water purifiers, dehumidifiers)** → **festive season
  (Sep–Nov: Amazon Great Indian Festival, Flipkart Big Billion Days, Diwali — the
  single biggest traffic + conversion spike of the year)** → **winter (geysers, room
  heaters)**. Plan lists, guides, and blog posts to be published and indexed **4–6 weeks
  before each peak** — a page published during the peak is too late.
- **Evergreen seasonal URLs**: sale/season guides live at year-free URLs
  (`/guides/great-indian-festival-buying-guide`) and are refreshed annually — same
  no-year-in-slug rule as everything else.
- **Launch coverage**: for major confirmed launches (new iPhone / Galaxy S series etc.),
  publish a blog post targeting "X price in India, specs, launch date" using ONLY
  officially announced information (honesty rules apply — no rumor aggregation), then
  update the relevant lists and comparisons the day the product is orderable. Pre-launch
  query volume is enormous and briefly low-competition.
- The calendar itself (events, target pages, lead times) lives in GROWTH.md and is
  reviewed at the start of every month's sessions.

## Interactive tools & calculators (linkable assets — our realistic backlink engine)

Listicles don't attract links; free tools do — and they win featured snippets and
tool-intent queries outright. Build each as a tiny Astro island (vanilla TypeScript, no
framework, no server, works without ads/consent):

- **AC tonnage calculator** — room size (+ floor/sun exposure) → recommended tonnage →
  links to the matching AC lists and the tonnage explainer.
- **TV size & viewing-distance calculator** → links to TV lists by size band.
- **Power bank capacity calculator** — phone battery + charges wanted → real mAh needed
  (with honest efficiency-loss explanation) → power bank lists.
- **Appliance electricity-cost calculator** — wattage × hours × local tariff → monthly
  cost; feeds AC/refrigerator/geyser content.

Each tool gets its own URL under `/tools/[slug]`, a written explanation of the answer
beneath the widget (snippet bait + the "what does this add" value), and internal links
into the relevant lists and explainers. Tools are the pages other sites actually cite.
Start with two (AC tonnage, TV size) in Phase 5; add the rest as their categories fill in.

## Stack (same as topmostmovies — proven)

- **Astro (latest, `output: 'static'`)** — minimal JS, great Core Web Vitals, content
  collections, `@astrojs/sitemap`. Use current Astro docs, not old v3/v4 patterns.
- **TypeScript** throughout. **Tailwind CSS v4 via `@tailwindcss/vite`** (NOT the
  deprecated `@astrojs/tailwind`); global CSS uses `@import "tailwindcss";`.
- Node **22 LTS** pinned via `.nvmrc` (Astro needs 22.12+; odd versions unsupported).
- Content collections + **Zod** schema: every product is one JSON/YAML file, validated at
  build; bad data fails the build.
- **Deploy: Cloudflare Pages** (CI/CD from GitHub). Keep the build host-agnostic.

## Data, affiliate & honesty rules (NON-NEGOTIABLE — never change without asking me)

- **NEVER scrape Amazon, Flipkart, or any retailer** (ToS violation + legal + AdSense
  risk). No scraping, period.
- **Product data is hand-curated at build time**: specs summarized in our own words from
  manufacturers' public spec sheets. Later, once affiliate accounts qualify, official APIs
  (Amazon PA-API, Flipkart Affiliate API) may supplement — build the data layer so a
  fetch-script can slot in, like topmostmovies' `fetch-data`.
- **NO hardcoded prices.** Prices go stale in days and Amazon's ToS requires displayed
  prices to be ≤24h fresh (impossible for a static site). Instead: **"Check price on
  Amazon / Flipkart" buttons**. Optional per-product `priceBand` tag (for list slicing)
  is fine — a band is editorial classification, not a price claim.
- **Affiliate links**: every affiliate link gets `rel="sponsored nofollow noopener"` and
  `target="_blank"`. Links are BUILT at render from env-var store IDs
  (`PUBLIC_AMAZON_TAG`, `PUBLIC_FLIPKART_AFFID`, …) — never hardcode IDs in content.
  Until I supply real IDs, buttons render with plain non-affiliate merchant URLs.
- **Disclosure**: an affiliate-disclosure component on every page that renders affiliate
  links (FTC + Amazon-required wording, e.g. "As an Amazon Associate we earn from
  qualifying purchases"), plus a full `/affiliate-disclosure` page linked in the footer.
- **Honesty rules** (the site's trust currency, like the movie site's parental-info rule):
  - Never fabricate specs, battery-life numbers, ratings, review counts, or availability.
  - Never claim "we tested / hands-on" unless true. Our honest framing: research-based
    comparison and curation. Say so on `/how-we-rank`.
  - JSON-LD `Product` nodes carry only honest fields — **no fake `aggregateRating`, no
    `offers` with prices we can't keep fresh**. When in doubt, use `ItemList` + `FAQPage`
    + `BreadcrumbList` and skip `Product` fields we can't back.
  - If data is unknown, show "not specified" — never guess.
  - Launch/upcoming coverage uses only officially announced information — no rumors,
    no leaks presented as fact.
- **Images**: manufacturer press images / official product renders only, stored locally
  and optimized by Astro `<Image>`; never hotlink retailer images. Keep an
  `imageSource` field per product for provenance.
- Keys/IDs live in `.env` (git-ignored), documented in `.env.example`.

## URL scheme (clean, keyword-friendly, mirrors the movie site)

- `/category/[slug]` — hub per category (all its lists + explainers)
- `/brand/[slug]` — brand hubs
- `/best/[combo]` — the long-tail money pages: `/best/phones-under-15000`,
  `/best/gaming-laptops-under-60000`, `/best/refrigerators-for-family`
- `/best/` — browseable, crawlable index hub of every live list (grouped by category)
- `/product/[slug]` — product detail (e.g. `/product/samsung-galaxy-m35`)
- `/compare/[a]-vs-[b]` — head-to-head comparisons (huge SERP category; generate only
  for pairs where both products exist and the comparison is genuinely common)
- `/compare/` — index hub of all live comparisons
- `/alternatives/[slug]` — "best alternatives to X" pages ("iPhone 15 alternatives" is
  a distinct high-volume query class); generate only where ≥4 genuine, in-catalog
  alternatives exist — same anti-thin-page discipline as combos
- `/tools/[slug]` — interactive calculators (see Interactive tools section)
- `/guides/[slug]` — buying guides + jargon explainers (pillar pages)
- `/blog/[slug]` — editorial blog (same system as topmostmovies)
- Legal: `/about`, `/contact`, `/privacy-policy`, `/cookie-policy`,
  `/affiliate-disclosure`, `/how-we-rank`, plus `ads.txt`, `robots.txt`, `/rss.xml`, 404.
- **No year in any content slug, ever** (see Freshness section).

## Page types & what's on them

- **Product page**: h1 (name + year), gallery/press image, spec table (honest, scannable),
  **pros/cons**, "who it's for / who should skip it", per-retailer **Check price** buttons
  (Amazon, Flipkart, others when relevant), "Featured in" (every list it belongs to),
  alternatives ("You might also consider" + link to its `/alternatives` page when one
  exists), FAQ, category-explainer link, disclosure, "Last updated" line; superseded
  products show the successor banner.
- **List page ("Best …")**: intro (hand-written for flagships, fact-composed fallback for
  the rest — no thin pages ever), ranked product cards with a one-line "why it made the
  list", comparison mini-table of the top picks, FAQ (auto-generated from the list's real
  data when no hand-written one), related lists + combo chips, "Last updated" line,
  ad slots.
- **Comparison page**: verdict-first summary, side-by-side spec table, "get X if / get Y
  if", both products' buy buttons, FAQ.
- **Alternatives page**: the anchor product's one-paragraph honest framing ("why you might
  skip it"), then ranked alternatives with "pick this instead if…" one-liners, mini
  comparison table, links back to the anchor product and its lists.
- **Tool page**: the calculator island above the fold, a plain-English explanation of the
  answer and formula below it, links into matching lists + explainers, FAQ.
- **Guide/explainer**: the topic-cluster pillars; link out to relevant lists + products.
- **Hubs**: every category/brand hub lists its populated lists with counts + thumbnails;
  plus the `/best/` and `/compare/` index hubs.
- **Blog**: Markdown collection with `linkedLists` / `linkedProducts` frontmatter that
  auto-renders internal-link blocks ("Explore these lists", "Products mentioned", FAQ,
  related posts) — exactly like topmostmovies' blog system.

## SEO requirements (bake in from day 1 — these are lessons already paid for)

- Shared `<Seo>` component: unique title/description per page, canonical, OG/Twitter,
  `og:image`, robots meta, RSS `rel=alternate`. One `<h1>` per page, semantic headings.
- JSON-LD builders in one lib: `WebSite`, `Organization` (with `logo`), `BreadcrumbList`
  (every interior page), `ItemList` (lists), honest `Product`, `FAQPage`, `Article`
  (blog, with `author`).
- **E-E-A-T author entity**: every list, guide, and blog post carries a real byline; a
  short editor bio with photo on `/about`; `Person` JSON-LD (with `sameAs` profile links)
  wired into `Article` and referenced site-wide as one consistent entity. Google's
  product-review system explicitly rewards demonstrable "who is behind this" — an
  org-only identity is not enough.
- **Google Discover & image SEO**: `max-image-preview:large` in the robots meta
  site-wide (a Discover prerequisite); hero/OG images ≥1200px wide; descriptive image
  filenames (`samsung-galaxy-m35-front.webp`, never `img_01.webp`); honest, descriptive
  alt text (conventions documented in CONTENT-GUIDELINES); product images present in the
  HTML so Google Images can index them — Images is a real free channel for product queries.
- **Featured-snippet & PAA formatting** (encode in CONTENT-GUIDELINES): every explainer
  and guide opens with a 40–55-word direct answer immediately under the h1;
  question-phrased h2/h3s matching real "People Also Ask" queries; comparison data in
  real `<table>` markup, definitions in definition-style first sentences. Note: FAQPage
  rich results no longer render for regular sites — keep the FAQPage JSON-LD for
  structure and AI answers, but don't count on it for SERP real estate.
- **AI-search readiness (AEO)**: a growing share of "best X under Y" queries is answered
  by AI Overviews and chat assistants that cite sources. The same things that win
  snippets make us citable: answer-first structure, clean fact tables, consistent entity
  naming, honest structured data. Additionally ship an `llms.txt` at the root listing the
  pillar guides, hubs, and how-we-rank page. Cheap now, compounding later.
- **Sitemap: do NOT stamp build-time `lastmod` on every URL** (Google detects inaccurate
  lastmod and ignores it — the movie site shipped this bug; don't repeat it). No
  priority/changefreq either. Where a real `lastUpdated` exists in the data (see
  Freshness section), that value MAY be emitted as lastmod — real dates only.
- **Segmented sitemaps** (sitemap index → products / lists / guides+tools / blog) so
  Search Console indexing diagnostics are per-section; "Crawled — currently not indexed"
  rising in one segment is the thin-page alarm.
- `robots.txt` → sitemap; hand-rolled `/rss.xml` for the blog (no extra dependency).
- **IndexNow**: ping on deploy (a curl in CI is enough) so Bing picks up new/refreshed
  URLs immediately; Google ignores it but Bing/Copilot traffic is free.
- **`scripts/validate-seo.ts` from day 1**: post-build crawler over `dist/` asserting
  title/description/canonical/OG/h1 count + required JSON-LD types per page pattern +
  `max-image-preview:large` presence. Wire as `npm run validate-seo`; it gates every
  session's work alongside `astro check` and `npm run build`.
- **No thin pages**: fact-composed fallback intros + auto-FAQ (from each list's real
  data) for any list without hand-written editorial; minimum-item thresholds before a
  list/combo/alternatives page is generated at all; never link to a page that isn't
  generated (single "live set" source of truth used by getStaticPaths AND internal links).
- Internal linking: related lists (sibling + cross-dimension), "Featured in" on products,
  combo chips on parent lists, hubs + index hubs, blog link blocks, explainer↔product
  cluster links, tools↔lists↔explainers.
- E-E-A-T: `/how-we-rank` (methodology: how we pick, that we're research-based, honesty
  policy) + `/about` + explainer pillars; affiliate disclosure everywhere it applies.
- Target: Lighthouse 95+ across the board, CLS 0 (reserve space for images AND ad slots),
  self-hosted variable font with preload, optimized WebP images with explicit dimensions.

## Monetization readiness (all gated, nothing live until I provide IDs)

Same playbook as topmostmovies: cookie-consent banner (GDPR/CCPA) gating non-essential
scripts; `Analytics.astro` (GA4) + `AdSenseLoader.astro` load only after consent AND only
if their env IDs are set; `AdSlot.astro` reserved-space placeholders (list-top,
list-bottom, product-inline); dynamic `/ads.txt` from `PUBLIC_ADSENSE_CLIENT`; AdSense
verification meta when the ID is set. Affiliate buttons work the same way: env-gated IDs,
plain merchant links until then.

## UI / UX direction (make products look great — this site must feel premium)

- **Light, airy, commerce-grade design** (unlike the movie site's dark cinematic look):
  products are photographed on white — use a clean near-white canvas, one strong accent
  color, generous whitespace, crisp cards with soft shadows and rounded corners.
- Product cards: image, name, key-spec chips (e.g. "8GB RAM · 5000mAh · AMOLED"),
  pros-at-a-glance, prominent CTA. Comparison tables with a sticky first column and
  horizontal scroll on mobile.
- **Mobile-first** (the majority of Indian shopping traffic is mobile): thumb-reachable
  CTAs, fast taps, no layout shift, category mega-nav that collapses well.
- Accessibility: AA contrast, focus-visible, reduced-motion, skip link, logical headings.
- Design tokens in `global.css`; verify visually with screenshots before calling done.

## Docs & continuity system (create in Phase 0, keep current — this is non-negotiable)

`CLAUDE.md` (project brief, stack, rules, commands, conventions) + `docs/`:
`PRD.md`, `ARCHITECTURE.md`, `DATA-MODEL.md` (product schema, tagging, ranking, slugs,
lifecycle statuses), `DATA-SOURCES.md` (data provenance + affiliate/API compliance rules),
`AFFILIATE.md` (programs, link formats, disclosure requirements, payout tracking),
`SEO.md` (conventions + per-page checklist + freshness/lastUpdated rules), `ADSENSE.md`,
`OPERATIONS.md` (go-live runbook with user-vs-Claude action items),
`GROWTH.md` (traffic playbook incl. the seasonal/event calendar, refresh rota,
linkable-asset/backlink plan, quarterly content-decay audit),
`CONTENT-GUIDELINES.md` (voice + honesty/originality rules + snippet-first formatting +
image alt/filename conventions), `BLOG-GUIDELINES.md` (+ `_TEMPLATE.md`),
`KEYWORDS.md` (seed with India price-band + comparison + "best X for Y" + feature-combo
+ seasonal queries; refine with Search Console data later),
`ROADMAP.md` (phased plan + live status checklist + **session log — update every
session; it is the memory between sessions**).

## Conventions

- Small, reviewable commits — but **batch pushes**: every push to `master` triggers a
  Cloudflare Pages production deploy. Push once per session / completed feature, after QA
  is green — never per commit.
- QA gate for every session: `npm run check` (astro check) → `npm run build` →
  `npm run validate-seo`. All green before pushing.
- Ask before any new dependency, major architectural change, or any deviation from the
  data/affiliate/honesty rules.
- `.env` for all IDs/keys, never committed; keep `.env.example` current.

## Phases (mirror the proven roadmap)

- **Phase 0** — Write CLAUDE.md + all docs; scaffold Astro + Tailwind v4 + sitemap +
  TypeScript; git init; `.nvmrc`; verify build.
- **Phase 1** — Foundations: BaseLayout, design tokens, Header/Footer (with affiliate
  disclosure line), Seo component (incl. `max-image-preview:large`), Breadcrumbs,
  JSON-LD lib (incl. `Person` author entity), placeholder legal pages.
- **Phase 2** — Data layer: Zod product schema (incl. `status` lifecycle field,
  `lastUpdated`, per-category feature tags), taxonomy lib (categories/brands/price
  bands/use cases/features), **seed catalog of ~100–150 hand-curated products across
  8–10 categories** (enough for credible Top 10s; scale later).
- **Phase 3** — Tagging engine + all list/hub/combo/product/compare/alternatives routes
  + `/best/` and `/compare/` index hubs; ranking logic (define an honest default
  ranking — e.g. editorial score + recency + spec value; document it in DATA-MODEL and
  on /how-we-rank).
- **Phase 4** — SEO: validate-seo script, segmented sitemaps + lastmod hygiene,
  internal-linking pass, RSS, `llms.txt`, image-SEO pass (filenames/alt/dimensions).
- **Phase 5** — Content: flagship list intros + FAQs, explainer pillars for the top
  categories, author bio + bylines wired in, first two tools (AC tonnage, TV size),
  seasonal calendar seeded in GROWTH.md, first 4–6 blog posts targeting KEYWORDS.md
  priorities (timed to the next seasonal peak).
- **Phase 6** — Monetization & legal: consent banner, gated GA4/AdSense/affiliate IDs,
  AdSlot components, ads.txt, all legal pages real, /affiliate-disclosure, /how-we-rank.
- **Phase 7** — Performance & QA: Lighthouse pass, CLS 0, font/image optimization.
- **Phase 8** — Deploy & go-live: Cloudflare Pages, domain, Search Console + Bing
  Webmaster Tools, sitemap submission, IndexNow ping wired into CI; then the GROWTH.md
  routine (post cadence + refresh rota + seasonal calendar + affiliate applications once
  traffic justifies).

## Questions for the user (ask these FIRST, before building)

1. **Domain**: topmostgadgets.com — confirmed and purchased? (Recommendation:
   `topmostgadgets.com` for brand-family consistency with topmostmovies.com;
   "topbestgadgets" reads redundant/spammy in English.)
2. **Market**: India-first (₹ price bands, Amazon.in + Flipkart primary, Indian English)
   with global-readable content — confirm? This decides price-band taxonomy and retailers.
3. **Affiliate accounts**: do you already have Amazon Associates / Flipkart Affiliate /
   Cuelinks-EarnKaro accounts, or apply after launch? (Site can launch with gated,
   non-affiliate merchant links — Amazon requires an active site to approve you anyway.)
4. **First categories**: which 8–10 categories do you want in the seed catalog?
   (Suggested start: mobiles, laptops, earbuds, smartwatches, power banks, TVs,
   refrigerators, washing machines, ACs, printers.)
5. **Byline identity**: publish under your real name, a pen name, or "Topmost Gadgets
   Editorial Team"? A named human with a short bio is measurably stronger for E-E-A-T;
   I need the answer before wiring the author entity and /about.

Begin with Phase 0 once you have my answers. At the end of every working session, update
`docs/ROADMAP.md` (status + session log) so the next session has full continuity.
