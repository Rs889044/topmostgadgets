# Content guidelines — voice, honesty, formatting

## Voice

- Plain English (Indian English spellings ok), jargon-free — every technical term either
  explained inline or linked to its explainer.
- Confident but honest: "the best under ₹15,000 for gaming" — never "the best phone ever".
- Second person, practical: what the reader gains/loses, not spec worship.
- Short paragraphs (≤3 sentences), scannable structure, no filler intros
  ("In today's fast-paced world…" is banned).

## Honesty (the trust currency — non-negotiable, see CLAUDE.md)

- Research-based framing ALWAYS: "based on our research/spec analysis" — never
  "we tested / hands-on" (we haven't). /how-we-rank says this openly.
- Never fabricate: specs, battery life, ratings, review counts, availability.
  Unknown ⇒ "not specified".
- Pros/cons must be real and specific ("no charger in the box"), including cons on
  products we link. "Who should skip it" is mandatory on product pages.
- Every page must answer: **what does this add beyond the Amazon listing?**
  If nothing, the page doesn't ship.
- Launch content: officially announced info only; no rumors/leaks as fact.

## Snippet-first formatting (wins featured snippets + AI citations)

- Guides/explainers open with a **40–55-word direct answer** immediately under the h1;
  detail follows.
- h2/h3s phrased as the real questions people ask ("How many tons of AC do I need for
  a 12x12 room?") — mine PAA + KEYWORDS.md.
- Comparisons in real `<table>` markup (never image tables, never div grids).
- Definitions in definition form: "AC tonnage is …" as the first sentence.
- Lists that target "best X": the ranked order visible in text (ItemList mirrors it).

## Image conventions

- Filenames descriptive: `samsung-galaxy-m35-front.webp`, never `img_01.webp`.
- Alt text honest + descriptive: "Samsung Galaxy M35 in blue, front and back view" —
  not keyword-stuffed, never empty on content images.
- Manufacturer press images only, stored locally, `imageSource` recorded, explicit
  width/height (CLS 0), WebP, hero/OG ≥1200px wide.

## Titles & descriptions

- Title ≤65 chars, front-load the query: "Best Phones Under ₹15,000 in India (2026)".
- Year in title/h1 only — **never in slugs**.
- Meta description 50–170 chars, states the concrete value ("ranked picks with pros,
  cons and who each is for"), no clickbait.

## By-line & E-E-A-T

- Every list/guide/post: "By Rajat Sharma" + real `lastUpdated` date.
- First-person-plural "we" for the site's editorial voice is fine; claims about
  methodology always match /how-we-rank.
