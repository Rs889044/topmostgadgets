# SEO conventions & per-page checklist

Lessons already paid for on topmostmovies.com — bake in, don't retrofit.

## Site-wide invariants (enforced by `npm run validate-seo`)

- Exactly one `<h1>` per page; semantic heading order.
- Unique `<title>` (≤65 chars target) and meta description (50–170 chars) per page.
- Canonical on every page, absolute, on https://topmostgadgets.com.
- `robots` meta includes **`max-image-preview:large`** (Google Discover prerequisite).
- OG (`og:title/description/image/url`, ≥1200px og:image) + `twitter:card`.
- All JSON-LD parses; per-pattern requirements below (validator enforces from Phase 4).
- RSS `rel=alternate` on blog pages; `rel=sitemap` link.

## JSON-LD matrix (builders in `lib/jsonld.ts` only)

| Page | Required types |
|---|---|
| all interior pages | BreadcrumbList |
| home | WebSite + Organization (with logo) |
| /best/* lists, /alternatives/* | ItemList (+ FAQPage when FAQ present) |
| /product/* | Product — honest fields only: name, image, brand, description. **No aggregateRating, no offers, ever** |
| /compare/* | ItemList of the two + FAQPage |
| /guides/*, /blog/* | Article with Person author (Rajat Sharma, `sameAs`) + Organization publisher |
| /tools/* | WebPage (+ FAQPage) |

Note: FAQPage rich results no longer render for regular sites — keep the schema for
structure/AI answers; don't count on SERP real estate from it.

## Freshness rules (as load-bearing as tagging)

- **No year in any slug.** Year lives in title/h1 ("Best Phones Under ₹15,000 in India
  (2026)"), derived at build from the current year — titles refresh automatically,
  URLs keep their authority.
- **"Last updated" is real**: rendered from the data-level `lastUpdated` field, bumped
  only on substantive edits (rank change, product swap, rewritten intro). Never
  auto-stamp at build. JSON-LD `dateModified` uses the same field.
- **Sitemap: NO build-time lastmod, no priority/changefreq** (the movie-site bug —
  Google detects fake lastmod and ignores it). Phase 4 may emit real
  `lastUpdated`-backed lastmod only. Segmented sitemap index (products / lists /
  guides+tools / blog) so Search Console diagnostics are per-section.
- Refresh rota lives in GROWTH.md; refreshes logged in ROADMAP session log.

## Anti-thin-page rules

- Minimum-item thresholds before a list/combo/alternatives page exists (DATA-MODEL.md).
- Fact-composed fallback intros + auto-FAQ (from the list's real data) where no
  hand-written editorial exists — a generated page must still be genuinely useful.
- One **live set** (lib/liveset.ts) feeds getStaticPaths AND internal links — never
  link to a page that doesn't exist.
- Watch "Crawled — currently not indexed" per sitemap segment: it is the thin-page alarm.

## Snippet / PAA / AI-answer formatting (details in CONTENT-GUIDELINES.md)

- Explainers/guides open with a 40–55-word direct answer immediately under the h1.
- Question-phrased h2/h3s matching real "People Also Ask" queries.
- Comparison data in real `<table>` markup; definitions in definition-style sentences.
- `llms.txt` at root lists pillar guides, hubs, how-we-rank (Phase 4).

## Internal linking (every page pulls its weight)

Related lists (sibling + cross-dimension) · "Featured in" on products · combo chips on
parent lists · category/brand hubs + /best and /compare index hubs · blog link blocks
(linkedLists/linkedProducts) · explainer↔product cluster links · tools↔lists↔explainers.

## E-E-A-T

- Byline "By Rajat Sharma" on lists/guides/posts; bio + photo on /about; one consistent
  Person entity with `sameAs` links.
- /how-we-rank: methodology, research-based (not hands-on) framing, honesty policy.
- Affiliate disclosure everywhere it applies.

## Performance targets

Lighthouse 95+ everywhere · CLS 0 (reserve space for images AND ad slots) · self-hosted
variable font, preloaded · WebP with explicit dimensions · minimal JS (islands only
where interactive).

## Indexing ops

- Search Console + Bing Webmaster Tools at launch; sitemap submitted to both.
- **IndexNow** ping on deploy (curl in CI) — Bing/Copilot pick up refreshes free.
- Quarterly content-decay audit (GROWTH.md).
