/**
 * Resolves a product's `image.src` (e.g. "~/assets/products/foo.jpg") to an imported
 * Astro image asset so <Image> can optimize it (WebP + explicit dimensions, CLS 0).
 *
 * Astro requires local images to be import()ed to be processed; product data only has
 * a string path, so we eagerly glob the assets dir once and look up by filename.
 * A path with no matching file (e.g. removed asset) resolves to undefined → the
 * component falls back to the placeholder rather than breaking the build.
 */
import type { ImageMetadata } from 'astro';

const assets = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/products/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

const byFilename = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(assets)) {
  const filename = path.split('/').pop();
  if (filename) byFilename.set(filename, mod.default);
}

export function resolveProductImage(src: string | undefined): ImageMetadata | undefined {
  if (!src) return undefined;
  const filename = src.split('/').pop();
  return filename ? byFilename.get(filename) : undefined;
}
