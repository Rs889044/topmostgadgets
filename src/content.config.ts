import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  BRANDS,
  CATEGORY_SLUGS,
  USE_CASES,
  featureSlugs,
  priceBandSlugs,
  type CategorySlug,
} from './lib/taxonomy';

/**
 * Product schema — one JSON file per product in src/content/products/.
 * Bad data fails the build. Honesty rules (CLAUDE.md): specs in our own words from
 * manufacturer spec sheets; omit anything unverified — never guess.
 */
const productSchema = z
  .object({
    name: z.string().min(3),
    category: z.enum(CATEGORY_SLUGS as [CategorySlug, ...CategorySlug[]]),
    brand: z.string(),
    modelYear: z.number().int().min(2018).max(2027),
    status: z.enum(['current', 'superseded', 'discontinued']).default('current'),
    successorSlug: z.string().optional(),
    /** ISO date; bump ONLY on substantive edits (docs/SEO.md freshness rules). */
    lastUpdated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    /**
     * Product image with provenance. Optional during catalog build-out: cards/pages
     * render a reserved-space placeholder until sourced — never a hotlink, never a
     * retailer image. Two license paths (see docs/DATA-SOURCES.md):
     *  - manufacturer press image → license "press", no attribution rendered
     *  - Wikimedia Commons (CC/PD) → license + attribution REQUIRED and rendered as an
     *    image credit + listed on /image-credits. Populated by scripts/fetch-images.ts.
     */
    image: z
      .object({
        src: z.string(),
        alt: z.string().min(10),
        /** Canonical page the image came from (manufacturer page or Commons file page). */
        imageSource: z.url(),
        license: z.enum(['press', 'cc-by', 'cc-by-sa', 'cc0', 'public-domain']).default('press'),
        /** Author/uploader — required for cc-by / cc-by-sa (enforced below). */
        attribution: z.string().optional(),
        licenseUrl: z.url().optional(),
      })
      .optional(),
    /** Ordered spec table — include only manufacturer-verifiable rows. */
    specs: z.record(z.string(), z.string()),
    /** ≤3 card chips, e.g. "8GB RAM", "5000mAh", "AMOLED". */
    keySpecChips: z.array(z.string()).min(1).max(3),
    pros: z.array(z.string()).min(2).max(6),
    cons: z.array(z.string()).min(1).max(5),
    whoFor: z.string().min(20),
    whoNot: z.string().min(20),
    /** Research-based editorial score 0–10 (one decimal). Never commission-driven. */
    editorialScore: z.number().min(0).max(10),
    priceBand: z.string(),
    useCases: z.array(z.enum(Object.keys(USE_CASES) as [string, ...string[]])).max(3),
    features: z.array(z.string()),
    /**
     * Exact retailer product URLs (plain, no affiliate params — those are env-built).
     * Optional: when absent, buy buttons fall back to honest retailer search URLs.
     */
    retailers: z
      .object({
        amazon: z.url().optional(),
        flipkart: z.url().optional(),
        croma: z.url().optional(),
      })
      .optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  })
  .strict()
  .superRefine((p, ctx) => {
    if (!(p.brand in BRANDS)) {
      ctx.addIssue({
        code: 'custom',
        message: `Unknown brand "${p.brand}" — add it to BRANDS in src/lib/taxonomy.ts first.`,
      });
    }
    if (!priceBandSlugs(p.category).includes(p.priceBand)) {
      ctx.addIssue({
        code: 'custom',
        message: `priceBand "${p.priceBand}" is not a ${p.category} band (see PRICE_BANDS).`,
      });
    }
    const valid = featureSlugs(p.category);
    for (const f of p.features) {
      if (!valid.includes(f)) {
        ctx.addIssue({
          code: 'custom',
          message: `feature "${f}" is not defined for ${p.category} (see FEATURES).`,
        });
      }
    }
    if (p.status !== 'current' && !p.successorSlug) {
      // Allowed (a product can die without a successor), but the successor banner
      // then falls back to the category hub — flag nothing.
    }
    // CC BY / BY-SA legally require attribution — fail the build if it's missing.
    if (p.image && (p.image.license === 'cc-by' || p.image.license === 'cc-by-sa')) {
      if (!p.image.attribution || !p.image.licenseUrl) {
        ctx.addIssue({
          code: 'custom',
          message: `image license "${p.image.license}" requires both attribution and licenseUrl (CC attribution is mandatory).`,
        });
      }
    }
  });

const products = defineCollection({
  // File id (filename sans .json) is the product slug — no year in slugs, ever.
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: productSchema,
});

export const collections = { products };
