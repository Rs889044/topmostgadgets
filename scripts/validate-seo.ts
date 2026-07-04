/*
 * Post-build SEO validator — crawls dist/ and asserts baseline SEO invariants on
 * every generated HTML page. Any violation fails the run (exit 1).
 *
 * Run via: npm run validate-seo   (after npm run build)
 *
 * Phase 0 scope (site-wide invariants):
 *   - exactly one <h1>
 *   - <title>: present, unique across pages
 *   - meta description: present, unique across pages
 *   - canonical: present, absolute, on the production origin
 *   - robots meta: contains max-image-preview:large (Google Discover prerequisite)
 *   - og:title / og:description / og:image / og:url present
 *   - every JSON-LD block parses as valid JSON
 *
 * Phase 4 will extend this with per-page-pattern rules (required JSON-LD types per
 * route family, e.g. ItemList on /best/*, BreadcrumbList on every interior page).
 * Deliberately dependency-free: regex checks against Astro's static output, which is
 * predictable enough for these assertions. See docs/SEO.md.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const ORIGIN = 'https://topmostgadgets.com';

/** Pages exempt from canonical/OG/uniqueness rules (never indexed). */
const EXEMPT = new Set(['/404.html']);

function htmlFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** Find a <meta|link> tag by attribute (order-insensitive), return another attribute's value. */
function tagAttr(html: string, tag: string, matchAttr: string, matchVal: string, getAttr: string): string | undefined {
  const tagRe = new RegExp(`<${tag}\\b[^>]*${matchAttr}=["']${matchVal}["'][^>]*>`, 'i');
  const found = html.match(tagRe)?.[0];
  if (!found) return undefined;
  // Quote-aware: a double-quoted value may contain apostrophes and vice versa.
  const m = found.match(new RegExp(`${getAttr}=(?:"([^"]*)"|'([^']*)')`, 'i'));
  return (m?.[1] ?? m?.[2])?.trim();
}

const errors: string[] = [];
const warnings: string[] = [];
const seenTitles = new Map<string, string>();
const seenDescriptions = new Map<string, string>();

let files: string[];
try {
  files = htmlFiles(DIST);
} catch {
  console.error('validate-seo: dist/ not found — run `npm run build` first.');
  process.exit(1);
}
if (files.length === 0) {
  console.error('validate-seo: no HTML files in dist/.');
  process.exit(1);
}

for (const file of files) {
  const page = '/' + relative(DIST, file).split('\\').join('/');
  const html = readFileSync(file, 'utf8');
  const exempt = EXEMPT.has(page);
  const err = (msg: string) => errors.push(`${page}: ${msg}`);
  const warn = (msg: string) => warnings.push(`${page}: ${msg}`);

  // exactly one h1
  const h1Count = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) err(`expected exactly one <h1>, found ${h1Count}`);

  // title
  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim();
  if (!title) err('missing <title>');
  else if (!exempt) {
    const dup = seenTitles.get(title);
    if (dup) err(`duplicate <title> (same as ${dup})`);
    else seenTitles.set(title, page);
    if (title.length > 65) warn(`title is ${title.length} chars (target ≤65)`);
  }

  // meta description
  const desc = tagAttr(html, 'meta', 'name', 'description', 'content');
  if (!desc) err('missing meta description');
  else if (!exempt) {
    const dup = seenDescriptions.get(desc);
    if (dup) err(`duplicate meta description (same as ${dup})`);
    else seenDescriptions.set(desc, page);
    if (desc.length < 50 || desc.length > 170) warn(`description is ${desc.length} chars (target 50–170)`);
  }

  if (!exempt) {
    // canonical
    const canonical = tagAttr(html, 'link', 'rel', 'canonical', 'href');
    if (!canonical) err('missing canonical');
    else if (!canonical.startsWith(ORIGIN)) err(`canonical not on ${ORIGIN}: ${canonical}`);

    // robots — Discover prerequisite, site-wide
    const robots = tagAttr(html, 'meta', 'name', 'robots', 'content') ?? '';
    if (!robots.includes('max-image-preview:large')) err('robots meta missing max-image-preview:large');

    // Open Graph
    for (const prop of ['og:title', 'og:description', 'og:image', 'og:url']) {
      if (!tagAttr(html, 'meta', 'property', prop, 'content')) err(`missing ${prop}`);
    }
  }

  // JSON-LD must parse
  for (const block of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(block[1]!);
    } catch {
      err('JSON-LD block does not parse as JSON');
    }
  }
}

for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length > 0) {
  for (const e of errors) console.error(`✗ ${e}`);
  console.error(`\nvalidate-seo: ${errors.length} error(s) across ${files.length} page(s).`);
  process.exit(1);
}
console.log(`validate-seo: ${files.length} page(s) OK (${warnings.length} warning(s)).`);
