/*
 * fetch-images.ts — source product images from Wikimedia Commons (CC/public-domain
 * only), with guardrails so a mislabeled image can NEVER land on a product.
 *
 * Compliance (docs/DATA-SOURCES.md): NO retailer scraping. Commons images are
 * genuinely free-licensed; we store the file, its source page, license, and (for
 * CC BY / BY-SA) the required attribution — rendered as an image credit + on
 * /image-credits. Manufacturer press images are added by hand with license "press".
 *
 * Usage:
 *   npm run fetch-images            # dry run: propose candidates for products w/o images
 *   npm run fetch-images -- --apply # download approved matches + patch product JSON
 *   npm run fetch-images -- --slug=samsung-galaxy-m35-5g   # target one product
 *
 * The dry run writes scripts/.image-candidates.json. Review it, delete any bad rows
 * (or set "approved": false), then run --apply. Only approved, still-matching rows
 * are downloaded. Nothing is auto-committed (Rajat commits manually).
 */
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const PRODUCTS_DIR = join(ROOT, 'src/content/products');
const ASSETS_DIR = join(ROOT, 'src/assets/products');
const CANDIDATES_FILE = join(ROOT, 'scripts/.image-candidates.json');
const UA = 'topmostgadgets-imagebot/1.0 (https://topmostgadgets.com; r2s889044@gmail.com)';

const LICENSE_MAP: Record<string, 'cc-by' | 'cc-by-sa' | 'cc0' | 'public-domain' | null> = {
  'cc by 4.0': 'cc-by',
  'cc by 3.0': 'cc-by',
  'cc by 2.0': 'cc-by',
  'cc by-sa 4.0': 'cc-by-sa',
  'cc by-sa 3.0': 'cc-by-sa',
  'cc by-sa 2.0': 'cc-by-sa',
  cc0: 'cc0',
  'public domain': 'public-domain',
};

interface Candidate {
  slug: string;
  productName: string;
  approved: boolean;
  matchScore: number;
  fileTitle: string;
  descriptionUrl: string;
  imageUrl: string;
  width: number;
  height: number;
  license: string;
  licenseUrl: string;
  attribution: string;
}

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const slugArg = args.find((a) => a.startsWith('--slug='))?.split('=')[1];

function stripHtml(s: string): string {
  return (s ?? '').replace(/<[^>]+>/g, '').trim();
}

/** Name tokens that must appear in a file title for it to be a plausible match. */
function nameTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[()]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !['5g', 'the', 'by'].includes(t));
}

/** Reject titles that clearly aren't the product (places, people, generic scenes). */
const BLOCK_WORDS = ['road', 'nh', 'village', 'district', 'temple', 'station', 'river', 'street', 'building', 'map'];

/**
 * Variant words that change WHICH product this is. If the file title contains one of
 * these and the product name does not (or vice-versa), it's a different model — reject.
 * This is what stops "CMF Phone 1" from matching "CMF Phone 2 Pro", or a base model
 * from matching its "Pro"/"Ultra"/"Plus" sibling.
 */
const VARIANT_WORDS = ['pro', 'ultra', 'plus', 'max', 'lite', 'neo', 'mini', 'fe', 'prime', 'ace'];
const MODEL_NUMS = /\b(\d{1,4})\b/g;

function tokenSet(s: string): Set<string> {
  return new Set(
    s.toLowerCase().replace(/[()]/g, ' ').split(/\s+/).filter(Boolean),
  );
}

function scoreMatch(name: string, fileTitle: string): number {
  const title = fileTitle.toLowerCase();
  if (BLOCK_WORDS.some((w) => new RegExp(`\\b${w}\\b`).test(title))) return 0;

  const nameSet = tokenSet(name);
  const titleSet = tokenSet(fileTitle);

  // Variant-word mismatch → different model, reject outright.
  for (const v of VARIANT_WORDS) {
    if (nameSet.has(v) !== titleSet.has(v)) return 0;
  }
  // Model numbers present in the name must appear in the title (e.g. "13" vs "14",
  // "M15" tokenizes to "m15" so also compare bare digits).
  const nameNums = (name.toLowerCase().match(MODEL_NUMS) ?? []).filter((n) => n.length <= 3);
  const titleNums = new Set(fileTitle.toLowerCase().match(MODEL_NUMS) ?? []);
  for (const n of nameNums) {
    if (!titleNums.has(n)) return 0;
  }

  const tokens = nameTokens(name);
  const hit = tokens.filter((t) => title.includes(t)).length;
  const ratio = hit / tokens.length;
  // Require the brand token AND at least 60% of name tokens present.
  const brandToken = tokens[0];
  if (brandToken && !title.includes(brandToken)) return 0;
  return ratio;
}

async function commonsSearch(name: string): Promise<Candidate | null> {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&generator=search' +
    `&gsrsearch=${encodeURIComponent(name)}&gsrnamespace=6&gsrlimit=8` +
    '&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=800&format=json';
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) return null;
  const data: any = await res.json();
  const pages: any[] = Object.values(data?.query?.pages ?? {});

  const scored = pages
    .map((p) => {
      const ii = (p.imageinfo ?? [])[0];
      if (!ii || !/^image\/(jpeg|png)$/.test(ii.mime ?? '')) return null;
      const em = ii.extmetadata ?? {};
      const licRaw = stripHtml(em.LicenseShortName?.value ?? '').toLowerCase();
      const license = LICENSE_MAP[licRaw] ?? null;
      if (!license) return null; // license not on the free allowlist → skip
      const score = scoreMatch(name, p.title ?? '');
      if (score < 0.6) return null;
      if ((ii.width ?? 0) < 400) return null; // too small to be useful
      return {
        score,
        title: p.title as string,
        ii,
        em,
        license,
      };
    })
    .filter(Boolean)
    .sort((a: any, b: any) => b.score - a.score) as any[];

  const best = scored[0];
  if (!best) return null;
  const { ii, em, license } = best;
  return {
    slug: '',
    productName: name,
    approved: true,
    matchScore: Number(best.score.toFixed(2)),
    fileTitle: best.title,
    descriptionUrl: ii.descriptionurl,
    imageUrl: ii.thumburl ?? ii.url,
    width: ii.thumbwidth ?? ii.width,
    height: ii.thumbheight ?? ii.height,
    license,
    licenseUrl: stripHtml(em.LicenseUrl?.value ?? ''),
    attribution: stripHtml(em.Artist?.value ?? '') || 'Wikimedia Commons contributor',
  };
}

function productFiles(): string[] {
  return readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .filter((f) => !slugArg || f === `${slugArg}.json`);
}

async function dryRun(): Promise<void> {
  const out: Candidate[] = [];
  for (const file of productFiles()) {
    const slug = file.replace(/\.json$/, '');
    const data = JSON.parse(readFileSync(join(PRODUCTS_DIR, file), 'utf8'));
    if (data.image) continue; // already has one
    process.stdout.write(`  searching: ${data.name} … `);
    const cand = await commonsSearch(data.name);
    if (cand) {
      cand.slug = slug;
      out.push(cand);
      console.log(`found "${cand.fileTitle}" (${cand.license}, match ${cand.matchScore})`);
    } else {
      console.log('no confident match → placeholder stays');
    }
    await new Promise((r) => setTimeout(r, 300)); // be polite to the API
  }
  writeFileSync(CANDIDATES_FILE, JSON.stringify(out, null, 2));
  console.log(
    `\n${out.length} candidate(s) written to scripts/.image-candidates.json.\n` +
      `REVIEW each row (open descriptionUrl, confirm it's the right product), set\n` +
      `"approved": false on any that are wrong, then run:  npm run fetch-images -- --apply`,
  );
}

async function download(url: string, dest: string): Promise<void> {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`download failed ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
}

async function applyRun(): Promise<void> {
  if (!existsSync(CANDIDATES_FILE)) {
    console.error('No candidates file. Run the dry run first.');
    process.exit(1);
  }
  if (!existsSync(ASSETS_DIR)) mkdirSync(ASSETS_DIR, { recursive: true });
  const cands: Candidate[] = JSON.parse(readFileSync(CANDIDATES_FILE, 'utf8'));
  let done = 0;
  for (const c of cands.filter((c) => c.approved && (!slugArg || c.slug === slugArg))) {
    // Re-verify the match still passes (in case the name/file changed).
    if (scoreMatch(c.productName, c.fileTitle) < 0.6) {
      console.log(`  skip ${c.slug}: match no longer confident`);
      continue;
    }
    const ext = c.imageUrl.toLowerCase().includes('.png') ? 'png' : 'jpg';
    const filename = `${c.slug}.${ext}`;
    await download(c.imageUrl, join(ASSETS_DIR, filename));
    const productPath = join(PRODUCTS_DIR, `${c.slug}.json`);
    const data = JSON.parse(readFileSync(productPath, 'utf8'));
    data.image = {
      src: `~/assets/products/${filename}`,
      alt: `${data.name} product image`,
      imageSource: c.descriptionUrl,
      license: c.license,
      ...(c.license.startsWith('cc-by')
        ? { attribution: c.attribution, licenseUrl: c.licenseUrl }
        : {}),
    };
    writeFileSync(productPath, JSON.stringify(data, null, 2) + '\n');
    console.log(`  ✓ ${c.slug} ← ${c.fileTitle} (${c.license})`);
    done++;
    await new Promise((r) => setTimeout(r, 300));
  }
  console.log(`\nApplied ${done} image(s). Review with 'git diff', then commit when happy.`);
}

console.log(apply ? 'fetch-images: APPLY mode\n' : 'fetch-images: dry run (no files changed)\n');
await (apply ? applyRun() : dryRun());
