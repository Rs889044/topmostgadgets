# Blog guidelines

The blog (`/blog/[slug]`, markdown collection) targets editorial/news-adjacent queries
the structural pages can't: launch coverage, seasonal buying advice, "X vs Y which
should you buy" narratives, myth-busting. Same system as topmostmovies: frontmatter
link blocks auto-render internal links.

## Frontmatter contract (Zod-validated; template: `_TEMPLATE.md`)

```yaml
title: ""            # ≤65 chars, query front-loaded
description: ""      # 50–170 chars
pubDate: 2026-07-03
lastUpdated: 2026-07-03   # bump only on substantive edits
author: rajat-sharma
tags: []             # editorial tags
linkedLists: []      # /best slugs → renders "Explore these lists" block
linkedProducts: []   # product slugs → renders "Products mentioned" block
faq:                 # optional → FAQPage JSON-LD
  - q: ""
    a: ""
draft: true
```

## Rules

- Every post links to ≥2 lists or products via `linkedLists`/`linkedProducts` —
  posts exist to feed the money pages.
- CONTENT-GUIDELINES.md applies in full (honesty, snippet-first, no filler).
- Launch posts: officially announced info only; update the post (bump `lastUpdated`)
  when availability/details change — don't publish a second post for the same launch.
- Evergreen titles preferred; seasonal posts get evergreen slugs
  (`/blog/great-indian-festival-tv-buying-guide`, refreshed yearly).
- Posts render: Article JSON-LD (Person author + Organization publisher), byline,
  lastUpdated, related posts, RSS inclusion (`/rss.xml`).
- No affiliate links inside RSS output (Amazon prohibits off-site affiliate links).

## Post types that work (priority order)

1. Seasonal buying advice (timed per GROWTH.md calendar).
2. Confirmed launch coverage ("Galaxy S27: India price, specs, availability").
3. Decision narratives ("Gaming laptop vs console in 2026").
4. Myth-busting/explainer-adjacent ("Do 5-star ACs really save money?").
