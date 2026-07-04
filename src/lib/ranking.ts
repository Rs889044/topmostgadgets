/**
 * Honest default ranking (documented in docs/DATA-MODEL.md and on /how-we-rank):
 *   rank score = editorialScore (0–10, research-based)
 *              + recency bonus: 0.2 × years within the last 3 (max +0.6)
 * Never commission-driven. Deterministic: ties break by editorialScore, then name.
 */
import type { CollectionEntry } from 'astro:content';

export type Product = CollectionEntry<'products'>;

export function recencyBonus(modelYear: number): number {
  const current = new Date().getFullYear();
  return 0.2 * Math.min(3, Math.max(0, modelYear - (current - 3)));
}

export function rankScore(p: Product): number {
  return p.data.editorialScore + recencyBonus(p.data.modelYear);
}

export function rankProducts(items: Product[]): Product[] {
  return [...items].sort(
    (a, b) =>
      rankScore(b) - rankScore(a) ||
      b.data.editorialScore - a.data.editorialScore ||
      a.data.name.localeCompare(b.data.name),
  );
}
