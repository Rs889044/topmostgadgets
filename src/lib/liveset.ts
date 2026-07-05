/**
 * THE LIVE SET — single source of truth for every generated page.
 * getStaticPaths AND all internal-link components consume this module, so we never
 * link to a page that isn't generated (CLAUDE.md rule 6).
 *
 * Anti-thin-page thresholds (docs/DATA-MODEL.md):
 *   - category × band list: ≥5 items   (MIN_BAND)
 *   - feature/use-case/brand combo: ≥4 items (MIN_COMBO), and the item set must
 *     differ from every already-generated list in the category (no duplicates)
 *   - alternatives page: ≥4 genuine in-catalog alternatives
 *   - compare: curated pairs only, both products present
 *   - brand hub: ≥2 products; category hub: ≥1 product
 *
 * Band semantics are CUMULATIVE: "under-20000" includes every cheaper band too —
 * that's how buyers search. "flagship"/"premium" match only their own band.
 */
import { getCollection } from 'astro:content';
import {
  BRANDS,
  CATEGORIES,
  PRICE_BANDS,
  USE_CASES,
  type CategorySlug,
  type UseCaseSlug,
} from './taxonomy';
import { rankProducts, type Product } from './ranking';
import { COMPARE_PAIRS } from './compare-pairs';

export const MIN_BAND = 5;
export const MIN_COMBO = 4;
export const MIN_ALTERNATIVES = 4;
export const MIN_BRAND_HUB = 2;

/** Query noun per category for combo slugs/labels ("best PHONES under 15000"). */
const NOUN: Record<CategorySlug, { slug: string; label: string; singular: string }> = {
  mobiles: { slug: 'phones', label: 'Phones', singular: 'phone' },
  laptops: { slug: 'laptops', label: 'Laptops', singular: 'laptop' },
  earbuds: { slug: 'earbuds', label: 'Earbuds', singular: 'pair of earbuds' },
  smartwatches: { slug: 'smartwatches', label: 'Smartwatches', singular: 'smartwatch' },
  'power-banks': { slug: 'power-banks', label: 'Power Banks', singular: 'power bank' },
  tvs: { slug: 'tvs', label: 'TVs', singular: 'TV' },
  refrigerators: { slug: 'refrigerators', label: 'Refrigerators', singular: 'refrigerator' },
  'washing-machines': { slug: 'washing-machines', label: 'Washing Machines', singular: 'washing machine' },
  'air-conditioners': { slug: 'acs', label: 'ACs', singular: 'AC' },
  printers: { slug: 'printers', label: 'Printers', singular: 'printer' },
};

/** Features that earn combo pages (real query volume only — KEYWORDS.md). */
const FEATURE_COMBOS: Partial<Record<CategorySlug, Record<string, { prefix: string; label: string }>>> = {
  mobiles: {
    '5g': { prefix: '5g', label: '5G' },
    amoled: { prefix: 'amoled', label: 'AMOLED' },
    '120hz': { prefix: '120hz', label: '120Hz' },
    '6000mah': { prefix: '6000mah-battery', label: '6000mAh Battery' },
    telephoto: { prefix: 'telephoto-camera', label: 'Telephoto Camera' },
  },
  earbuds: {
    anc: { prefix: 'anc', label: 'ANC' },
    ldac: { prefix: 'ldac', label: 'LDAC' },
  },
};

const USECASE_COMBOS: Record<UseCaseSlug, { mode: 'prefix' | 'suffix'; word: string; label: string }> = {
  gaming: { mode: 'prefix', word: 'gaming', label: 'Gaming' },
  students: { mode: 'suffix', word: 'for-students', label: 'for Students' },
  family: { mode: 'suffix', word: 'for-family', label: 'for Family' },
  office: { mode: 'suffix', word: 'for-work', label: 'for Work' },
  travel: { mode: 'suffix', word: 'for-travel', label: 'for Travel' },
  creators: { mode: 'suffix', word: 'for-creators', label: 'for Creators' },
};

export interface ListDef {
  slug: string;
  category: CategorySlug;
  kind: 'band' | 'feature' | 'usecase' | 'brand';
  bandSlug: string;
  /** Core label, e.g. "5G Phones Under ₹15,000" — titles prepend "Best". */
  label: string;
  items: Product[]; // ranked
  parentSlug?: string;
}

interface Engine {
  all: Product[];
  current: Product[];
  byId: Map<string, Product>;
  lists: ListDef[];
  listBySlug: Map<string, ListDef>;
  categoriesLive: { slug: CategorySlug; count: number }[];
  brandHubs: { slug: string; name: string; products: Product[] }[];
  comparePairs: { slug: string; a: Product; b: Product }[];
  alternatives: { anchor: Product; alts: Product[] }[];
}

let cache: Promise<Engine> | null = null;

export function engine(): Promise<Engine> {
  cache ??= build();
  return cache;
}

function titleCaseBand(bandLabel: string): string {
  // "under ₹15,000" → "Under ₹15,000"
  return bandLabel.charAt(0).toUpperCase() + bandLabel.slice(1);
}

async function build(): Promise<Engine> {
  const all = await getCollection('products');
  const current = all.filter((p) => p.data.status === 'current');
  const byId = new Map(all.map((p) => [p.id, p]));

  const lists: ListDef[] = [];
  const seenSets = new Map<CategorySlug, Set<string>>();
  const setKey = (items: Product[]) => items.map((p) => p.id).sort().join('|');

  const tryAdd = (def: Omit<ListDef, 'items'> & { items: Product[] }, min: number): void => {
    if (def.items.length < min) return;
    const seen = seenSets.get(def.category) ?? new Set<string>();
    const key = setKey(def.items);
    if (seen.has(key)) return; // identical item set already has a page — skip duplicate
    seen.add(key);
    seenSets.set(def.category, seen);
    lists.push({ ...def, items: rankProducts(def.items) });
  };

  for (const category of Object.keys(CATEGORIES) as CategorySlug[]) {
    const catProducts = current.filter((p) => p.data.category === category);
    if (catProducts.length === 0) continue;
    const bands = PRICE_BANDS[category];
    const noun = NOUN[category];
    const bandIndex = new Map(bands.map((b, i) => [b.slug, i]));

    for (const [i, band] of bands.entries()) {
      const cumulative = band.slug.startsWith('under-');
      const inBand = catProducts.filter((p) => {
        const idx = bandIndex.get(p.data.priceBand) ?? -1;
        return cumulative ? idx <= i : p.data.priceBand === band.slug;
      });
      const bandCore = cumulative ? `${noun.label} ${titleCaseBand(band.label)}` : `${titleCaseBand(band.label)} ${noun.label}`;
      const bandSlugFull = cumulative ? `${noun.slug}-${band.slug}` : `${band.slug}-${noun.slug}`;

      const parentSizeBefore = lists.length;
      tryAdd({ slug: bandSlugFull, category, kind: 'band', bandSlug: band.slug, label: bandCore, items: inBand }, MIN_BAND);
      const bandGenerated = lists.length > parentSizeBefore;
      if (!bandGenerated) continue; // combos only hang off a live parent band list

      const featureDefs = FEATURE_COMBOS[category] ?? {};
      for (const [feature, fc] of Object.entries(featureDefs)) {
        const items = inBand.filter((p) => p.data.features.includes(feature));
        tryAdd(
          {
            slug: `${fc.prefix}-${bandSlugFull}`,
            category,
            kind: 'feature',
            bandSlug: band.slug,
            label: `${fc.label} ${bandCore}`,
            items,
            parentSlug: bandSlugFull,
          },
          MIN_COMBO,
        );
      }

      for (const useCase of Object.keys(USE_CASES) as UseCaseSlug[]) {
        const uc = USECASE_COMBOS[useCase];
        const items = inBand.filter((p) => (p.data.useCases as string[]).includes(useCase));
        const slug =
          uc.mode === 'prefix'
            ? `${uc.word}-${bandSlugFull}`
            : `${noun.slug}-${uc.word}-${band.slug}`;
        const label =
          uc.mode === 'prefix'
            ? `${uc.label} ${bandCore}`
            : `${noun.label} ${uc.label} ${titleCaseBand(band.label)}`;
        tryAdd(
          { slug, category, kind: 'usecase', bandSlug: band.slug, label, items, parentSlug: bandSlugFull },
          MIN_COMBO,
        );
      }

      for (const brand of Object.keys(BRANDS)) {
        const items = inBand.filter((p) => p.data.brand === brand);
        tryAdd(
          {
            slug: `${brand}-${bandSlugFull}`,
            category,
            kind: 'brand',
            bandSlug: band.slug,
            label: `${BRANDS[brand]} ${bandCore}`,
            items,
            parentSlug: bandSlugFull,
          },
          MIN_COMBO,
        );
      }
    }
  }

  const listBySlug = new Map(lists.map((l) => [l.slug, l]));

  const categoriesLive = (Object.keys(CATEGORIES) as CategorySlug[])
    .map((slug) => ({ slug, count: current.filter((p) => p.data.category === slug).length }))
    .filter((c) => c.count > 0);

  const brandCounts = new Map<string, Product[]>();
  for (const p of current) {
    brandCounts.set(p.data.brand, [...(brandCounts.get(p.data.brand) ?? []), p]);
  }
  const brandHubs = [...brandCounts.entries()]
    .filter(([, products]) => products.length >= MIN_BRAND_HUB)
    .map(([slug, products]) => ({ slug, name: BRANDS[slug] ?? slug, products: rankProducts(products) }))
    .sort((a, b) => b.products.length - a.products.length);

  const comparePairs = COMPARE_PAIRS.flatMap((pair) => {
    const [x, y] = [...pair].sort();
    const a = x ? byId.get(x) : undefined;
    const b = y ? byId.get(y) : undefined;
    if (!a || !b || a.id === b.id) return [];
    return [{ slug: `${a.id}-vs-${b.id}`, a, b }];
  });

  const alternatives = current.flatMap((anchor) => {
    const bands = PRICE_BANDS[anchor.data.category];
    const bandIndex = new Map(bands.map((b, i) => [b.slug, i]));
    const anchorIdx = bandIndex.get(anchor.data.priceBand) ?? 0;
    const alts = rankProducts(
      current.filter((p) => {
        if (p.id === anchor.id || p.data.category !== anchor.data.category) return false;
        const idx = bandIndex.get(p.data.priceBand) ?? 0;
        return Math.abs(idx - anchorIdx) <= 1;
      }),
    ).slice(0, 6);
    return alts.length >= MIN_ALTERNATIVES ? [{ anchor, alts }] : [];
  });

  return { all, current, byId, lists, listBySlug, categoriesLive, brandHubs, comparePairs, alternatives };
}

/* ── Helpers consumed by pages ─────────────────────────────────────────────── */

export function noun(category: CategorySlug) {
  return NOUN[category];
}

export async function listsForProduct(id: string): Promise<ListDef[]> {
  const { lists } = await engine();
  return lists.filter((l) => l.items.some((p) => p.id === id));
}

export async function listsForCategory(category: CategorySlug): Promise<ListDef[]> {
  const { lists } = await engine();
  return lists.filter((l) => l.category === category);
}

/** Real freshness: a list's displayed date = newest lastUpdated among its items. */
export function listLastUpdated(l: ListDef): string {
  return l.items.reduce((max, p) => (p.data.lastUpdated > max ? p.data.lastUpdated : max), '');
}

export function listTitle(l: ListDef): string {
  const year = new Date().getFullYear();
  const full = `Best ${l.label} in India (${year})`;
  return full.length <= 65 ? full : `Best ${l.label} (${year})`;
}

export function listDescription(l: ListDef): string {
  return `The ${l.items.length} best ${l.label.toLowerCase()} in India, ranked on real specs and value — with pros, cons and who each pick suits.`;
}

/** Fact-composed fallback intro — honest, from the list's real data (no thin pages). */
export function listIntro(l: ListDef): string {
  const brandNames = [...new Set(l.items.map((p) => BRANDS[p.data.brand] ?? p.data.brand))];
  const named = brandNames.slice(0, 3).join(', ');
  const more = brandNames.length > 3 ? ` and ${brandNames.length - 3} more` : '';
  return (
    `We compared ${l.items.length} ${l.label.toLowerCase()} from ${named}${more} for this list. ` +
    `Rankings are research-based — official specs, value for money in this budget and service reputation — never commissions or sponsorships.`
  );
}

/** Auto-FAQ from the list's real data (used when no hand-written FAQ exists). */
export function listAutoFaq(l: ListDef): { q: string; a: string }[] {
  const top = l.items[0];
  const n = NOUN[l.category];
  const faqs: { q: string; a: string }[] = [];
  if (top) {
    faqs.push({
      q: `Which is the best ${n.singular} on this list right now?`,
      a: `Based on our research-based ranking, the ${top.data.name} currently leads the best ${l.label.toLowerCase()} list. ${top.data.pros[0]}.`,
    });
    const newestYear = Math.max(...l.items.map((p) => p.data.modelYear));
    const newest = l.items.filter((p) => p.data.modelYear === newestYear).slice(0, 2);
    faqs.push({
      q: `Which ${n.singular} on this list is the newest?`,
      a: `${newest.map((p) => p.data.name).join(' and ')} ${newest.length > 1 ? 'are' : 'is'} the most recent here (${newestYear} ${newest.length > 1 ? 'models' : 'model'}).`,
    });
  }
  faqs.push({
    q: `How do we pick and rank these ${n.label.toLowerCase()}?`,
    a: `Rankings are research-based: we compare official manufacturer specs, value for money in this price band and brand service reputation in India. Commissions never affect positions — the full methodology is on our How We Rank page.`,
  });
  return faqs;
}
