# Operations — go-live runbook & ownership

Two actors: **Rajat** (accounts, purchases, approvals — anything needing identity/payment)
and **Claude** (everything in the repo). Keep this split current.

## Rajat's action items (in order)

- [ ] Purchase **topmostgadgets.com** (registrar of choice; Cloudflare Registrar
      pairs well with Pages)
- [ ] Set up mailbox/forwarding for **hello@topmostgadgets.com** once the domain
      exists, then tell Claude to swap `CONTACT_EMAIL` in `src/lib/site.ts`
      (currently the interim address r2s889044@gmail.com, confirmed 2026-07-04)
- [x] Create GitHub repo + push access — done 2026-07-04: github.com/Rs889044/topmostgadgets
- [ ] Cloudflare Pages project → connect GitHub repo
      (build: `npm run build`, output: `dist`, Node 22 via `.nvmrc`)
- [ ] Point domain to Cloudflare Pages (apex + www redirect)
- [ ] Google Search Console: verify domain property; submit `/sitemap-index.xml`
- [ ] Bing Webmaster Tools: import from Search Console; submit sitemap
- [ ] After launch + content in place: apply Amazon Associates (amazon.in), then
      Flipkart Affiliate; Cuelinks/EarnKaro when traffic justifies (see AFFILIATE.md)
- [ ] After ~40+ quality pages indexed: apply AdSense (see ADSENSE.md checklist)
- [ ] Provide IDs as they arrive → Cloudflare Pages env vars
      (`PUBLIC_AMAZON_TAG`, `PUBLIC_FLIPKART_AFFID`, `PUBLIC_GA4_ID`,
      `PUBLIC_ADSENSE_CLIENT`, `PUBLIC_CUELINKS_ID`)

## Claude's action items (per phase — tracked in ROADMAP.md)

- Build everything per PROJECT-BRIEF.md phases; QA gate before every push.
- Wire IndexNow ping into CI at Phase 8.
- Keep docs + ROADMAP session log current every session.

## Deploy model

- `master` = production; **every push deploys**. Push once per session/feature after
  `npm run qa` is green. Preview deploys via branches if ever needed.
- Rollback = revert commit + push (static site; no state to migrate).

## Recurring operations (post-launch — details in GROWTH.md)

- Weekly: publish cadence (lists/guides/posts per GROWTH plan).
- Monthly: refresh top-traffic lists; check Search Console coverage per sitemap segment.
- Quarterly: content-decay audit; taxonomy review (new price bands/features).
- Seasonal: calendar lead times (content indexed 4–6 weeks before each peak).

## Incident basics

- Build fails on Cloudflare: reproduce with `npm run build` locally (same Node via nvm).
- Traffic drop: check Search Console coverage + manual actions FIRST; never bulk-change
  URLs in response without a plan (redirects preserve equity).
