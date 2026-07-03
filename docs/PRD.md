# PRD — topmostgadgets.com

## What it is

An SEO-first discovery site for consumer tech and home appliances in India: curated
"Best / Top 10" lists across many dimensions, honest product pages, head-to-head
comparisons, jargon-free buying guides, and free calculators. Static Astro site,
sibling of topmostmovies.com.

## Why it will win (differentiation)

1. **Long-tail combo pages** from multi-dimensional tagging (category × brand × price
   band × use case × features × year): "best phones under 15000", "best 5G phones under
   15000", "best Samsung phone under 20000", "best 1.5-ton inverter ACs".
2. **Honest research-based verdicts** — pros/cons, who should buy / who should skip,
   plain-English spec comparisons. Every page must beat "what does this add beyond the
   Amazon listing?"
3. **Explainer pillar pages** ("AC tonnage explained", "OLED vs QLED vs Mini-LED")
   anchoring topic clusters.
4. **Freshness discipline** — evergreen URLs + real refresh rota (see docs/SEO.md).
5. **Free tools** (AC tonnage, TV size calculators…) as backlink magnets.
6. **Seasonal timing** — content indexed 4–6 weeks before India's predictable spikes.

## Revenue

1. Google AdSense (post-approval; consent-gated).
2. Affiliate: Amazon Associates + Flipkart Affiliate primary; Cuelinks/EarnKaro for the
   rest. All env-gated; site launches with plain merchant links.

## Audience

Indian shoppers researching a purchase on mobile (majority), price-band driven
("best X under ₹Y"), plus global readers for explainers. Indian English, ₹ bands.

## Success metrics

- Organic sessions (Search Console impressions → clicks) — the north star.
- Indexed-page ratio per section (thin-page alarm: "crawled — not indexed" rising).
- Affiliate CTR on money pages; AdSense RPM after approval.
- Lighthouse 95+ / CLS 0 maintained.

## Scope: v1 (Phases 0–8)

- ~100–150 hand-curated products across 10 categories: mobiles, laptops, earbuds,
  smartwatches, power banks, TVs, refrigerators, washing machines, ACs, printers.
- Page types: home, category/brand hubs, /best combos (+ index), product pages,
  /compare pairs (+ index), /alternatives, /tools (2 at launch), /guides, /blog,
  legal set (about, contact, privacy, cookies, affiliate-disclosure, how-we-rank),
  ads.txt, robots.txt, rss.xml, 404.
- Monetization readiness: consent banner, gated GA4/AdSense/affiliate, AdSlot placeholders.

## Out of scope (v1)

- User accounts, comments, reviews-by-users, price tracking/alerts, deal pages,
  Web Stories, vernacular/Hindi versions, server-side anything.

## Non-negotiables

See CLAUDE.md "Non-negotiable rules" — scraping ban, no hardcoded prices, honesty
rules, env-gated IDs, disclosure, no thin pages, evergreen slugs.
