# AdSense — readiness & rules

Status: **not applied**. Apply only after the site is live with substantial content
(all legal pages, ~40+ quality pages, custom domain email ideally). Everything below is
built gated so approval day is a config change, not a code change.

## Gating model (mirrors topmostmovies)

- `ConsentBanner.astro` (GDPR/CCPA): non-essential scripts load only after consent.
- `AdSenseLoader.astro`: loads only when consent given AND `PUBLIC_ADSENSE_CLIENT` set.
- `Analytics.astro` (GA4): same double gate with `PUBLIC_GA4_ID`.
- `/ads.txt`: generated from `PUBLIC_ADSENSE_CLIENT`
  (`google.com, pub-XXXX, DIRECT, f08c47fec0942fa0`); absent/empty when unset.
- AdSense site-verification meta renders only when the ID is set.

## Ad slots (CLS 0 is non-negotiable)

`AdSlot.astro` reserves explicit space (fixed min-height per slot type) whether or not
an ad fills it:
- `list-top` — below the intro on /best pages
- `list-bottom` — after the last ranked card
- `product-inline` — between spec table and FAQ on product pages
No ads on legal pages or inside tools' interactive area.

## Approval checklist (pre-application)

- [ ] All legal pages real: /about, /contact, /privacy-policy, /cookie-policy,
      /affiliate-disclosure, /how-we-rank
- [ ] 40+ substantive pages indexed; no thin/placeholder pages anywhere
- [ ] Original images/content only; affiliate disclosure present
- [ ] Site loads fast on mobile; no broken links (validate-seo green)
- [ ] Privacy policy mentions AdSense/cookies/consent explicitly

## Policy red lines

- Never click own ads; no "click here" prompts near ads.
- Keep ad density sane — content-first pages (AdSense "valuable inventory" policy).
- Ads clearly distinguishable from buy buttons (no confusing placements near CTAs).
