# Affiliate programs, links & disclosure

Status (2026-07-03): **no accounts yet** — applications happen after launch (Amazon
Associates requires a live content site to approve). Until IDs exist, every buy button
renders a plain, non-affiliate merchant URL. Nothing on the site may depend on an ID
being present.

## Programs (in application order)

| Program | Covers | Notes |
|---|---|---|
| Amazon Associates (amazon.in) | everything | Apply post-launch; 3 qualifying sales in 180 days to stay approved. PA-API access needs qualifying sales. |
| Flipkart Affiliate | everything India | Direct program; API available. |
| Cuelinks / EarnKaro | Croma, Blinkit, Zepto, brand stores | Aggregators for retailers without direct programs; apply when traffic justifies. |

## Link construction (lib/affiliate.ts — the only place links are built)

- Amazon: product URL + `?tag=${PUBLIC_AMAZON_TAG}` (only when the env var is set).
- Flipkart: product URL + `?affid=${PUBLIC_FLIPKART_AFFID}` (only when set).
- Cuelinks: wrap merchant URL per their deep-link format (only when set).
- **Every affiliate link**: `rel="sponsored nofollow noopener"` + `target="_blank"`.
  Plain merchant links (no ID) still get `rel="nofollow noopener"`.
- IDs live ONLY in env vars (`.env` local, Cloudflare Pages env in production) —
  never in content files, never in components.

## Disclosure (legally required — FTC + Amazon operating agreement)

- `AffiliateDisclosure.astro` renders on **every page containing affiliate links**,
  above the fold of the first buy button, with the Amazon-required wording:
  *"As an Amazon Associate we earn from qualifying purchases."* plus a link to
  `/affiliate-disclosure`.
- `/affiliate-disclosure` (footer-linked on every page): full plain-English policy —
  we earn commissions, it never affects rankings (link to /how-we-rank), prices are
  the retailer's.
- Site identity (name + domain) must be listed in each affiliate account profile.

## Tracking & payouts (once live)

- Use per-placement sub-tags when programs allow (Amazon tracking IDs per site section)
  to learn which page types convert — never per-user tracking.
- Payout thresholds/status tracked here once accounts exist.

## Compliance red lines

- No price display (see DATA-SOURCES.md). No "deals/discount" claims.
- No affiliate links in RSS or email (Amazon prohibits off-site links).
- No link cloaking/redirect domains; links go straight to the merchant.
- Buttons say where they go: "Check price on Amazon" / "Check price on Flipkart".
