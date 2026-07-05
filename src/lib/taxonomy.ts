/**
 * Taxonomy — the single source of truth for categories, price bands, use cases,
 * feature tags, and brands. The product Zod schema validates every product against
 * this file, so a typo'd tag fails the build. See docs/DATA-MODEL.md.
 *
 * Price bands are EDITORIAL classification (typical street-price band), never a
 * displayed price claim. Feature tags exist to generate combo pages — only add a
 * feature with real query volume (docs/KEYWORDS.md).
 */

export const CATEGORIES = {
  mobiles: { name: 'Mobiles', singular: 'phone', plural: 'phones' },
  laptops: { name: 'Laptops', singular: 'laptop', plural: 'laptops' },
  earbuds: { name: 'Earbuds', singular: 'earbuds', plural: 'earbuds' },
  smartwatches: { name: 'Smartwatches', singular: 'smartwatch', plural: 'smartwatches' },
  'power-banks': { name: 'Power Banks', singular: 'power bank', plural: 'power banks' },
  tvs: { name: 'TVs', singular: 'TV', plural: 'TVs' },
  refrigerators: { name: 'Refrigerators', singular: 'refrigerator', plural: 'refrigerators' },
  'washing-machines': { name: 'Washing Machines', singular: 'washing machine', plural: 'washing machines' },
  'air-conditioners': { name: 'Air Conditioners', singular: 'AC', plural: 'ACs' },
  printers: { name: 'Printers', singular: 'printer', plural: 'printers' },
} as const;

export type CategorySlug = keyof typeof CATEGORIES;
export const CATEGORY_SLUGS = Object.keys(CATEGORIES) as CategorySlug[];

/** ₹ price bands per category, cheapest first. `label` renders in titles/chips. */
export const PRICE_BANDS: Record<CategorySlug, { slug: string; label: string }[]> = {
  mobiles: [
    { slug: 'under-10000', label: 'under ₹10,000' },
    { slug: 'under-15000', label: 'under ₹15,000' },
    { slug: 'under-20000', label: 'under ₹20,000' },
    { slug: 'under-30000', label: 'under ₹30,000' },
    { slug: 'flagship', label: 'flagship' },
  ],
  laptops: [
    { slug: 'under-40000', label: 'under ₹40,000' },
    { slug: 'under-60000', label: 'under ₹60,000' },
    { slug: 'under-80000', label: 'under ₹80,000' },
    { slug: 'premium', label: 'premium' },
  ],
  earbuds: [
    { slug: 'under-2000', label: 'under ₹2,000' },
    { slug: 'under-3000', label: 'under ₹3,000' },
    { slug: 'under-5000', label: 'under ₹5,000' },
    { slug: 'premium', label: 'premium' },
  ],
  smartwatches: [
    { slug: 'under-3000', label: 'under ₹3,000' },
    { slug: 'under-5000', label: 'under ₹5,000' },
    { slug: 'under-10000', label: 'under ₹10,000' },
    { slug: 'premium', label: 'premium' },
  ],
  'power-banks': [
    { slug: 'under-1500', label: 'under ₹1,500' },
    { slug: 'under-2500', label: 'under ₹2,500' },
    { slug: 'premium', label: 'premium' },
  ],
  tvs: [
    { slug: 'under-30000', label: 'under ₹30,000' },
    { slug: 'under-50000', label: 'under ₹50,000' },
    { slug: 'premium', label: 'premium' },
  ],
  refrigerators: [
    { slug: 'under-20000', label: 'under ₹20,000' },
    { slug: 'under-30000', label: 'under ₹30,000' },
    { slug: 'premium', label: 'premium' },
  ],
  'washing-machines': [
    { slug: 'under-15000', label: 'under ₹15,000' },
    { slug: 'under-20000', label: 'under ₹20,000' },
    { slug: 'under-30000', label: 'under ₹30,000' },
    { slug: 'premium', label: 'premium' },
  ],
  'air-conditioners': [
    { slug: 'under-30000', label: 'under ₹30,000' },
    { slug: 'under-40000', label: 'under ₹40,000' },
    { slug: 'premium', label: 'premium' },
  ],
  printers: [
    { slug: 'under-10000', label: 'under ₹10,000' },
    { slug: 'under-15000', label: 'under ₹15,000' },
    { slug: 'premium', label: 'premium' },
  ],
};

export const USE_CASES = {
  gaming: 'Gaming',
  students: 'Students',
  office: 'Office & Work-from-Home',
  family: 'Family',
  travel: 'Travel',
  creators: 'Creators',
} as const;
export type UseCaseSlug = keyof typeof USE_CASES;

/** Per-category feature tags (slug → display label). Tag only what is true. */
export const FEATURES: Record<CategorySlug, Record<string, string>> = {
  mobiles: {
    '5g': '5G',
    amoled: 'AMOLED/OLED display',
    '120hz': '120Hz display',
    ois: 'OIS camera',
    telephoto: 'Telephoto zoom camera',
    '6000mah': '6000mAh+ battery',
    'wireless-charging': 'Wireless charging',
    ip68: 'IP68 water resistance',
    nfc: 'NFC',
  },
  laptops: {
    'dedicated-gpu': 'Dedicated GPU',
    oled: 'OLED display',
    '16gb-ram': '16GB+ RAM',
    'backlit-keyboard': 'Backlit keyboard',
  },
  earbuds: {
    anc: 'Active Noise Cancellation',
    'enc-mic': 'ENC call mics',
    ldac: 'LDAC hi-res codec',
    multipoint: 'Multipoint connection',
    'low-latency': 'Low-latency mode',
  },
  smartwatches: {
    amoled: 'AMOLED display',
    'bt-calling': 'Bluetooth calling',
    gps: 'Built-in GPS',
    spo2: 'SpO₂ tracking',
  },
  'power-banks': {
    '20000mah': '20000mAh capacity',
    'pd-fast-charge': 'USB-PD fast charging',
    'built-in-cable': 'Built-in cable',
  },
  tvs: {
    '4k': '4K',
    qled: 'QLED',
    oled: 'OLED',
    '120hz': '120Hz panel',
    'dolby-vision': 'Dolby Vision',
  },
  refrigerators: {
    'frost-free': 'Frost-free',
    'double-door': 'Double door',
    inverter: 'Inverter compressor',
    convertible: 'Convertible modes',
  },
  'washing-machines': {
    'front-load': 'Front load',
    'top-load': 'Top load',
    inverter: 'Inverter motor',
    'in-built-heater': 'In-built heater',
  },
  'air-conditioners': {
    inverter: 'Inverter',
    '1-ton': '1 ton',
    '1-5-ton': '1.5 ton',
    '5-star': '5-star rated',
    'copper-condenser': 'Copper condenser',
  },
  printers: {
    'ink-tank': 'Ink tank',
    laser: 'Laser',
    wireless: 'Wi-Fi printing',
    'all-in-one': 'Print-scan-copy',
    duplex: 'Auto duplex',
  },
};

/** Brands used in the catalog (slug → display name). Add here before tagging. */
export const BRANDS: Record<string, string> = {
  samsung: 'Samsung',
  xiaomi: 'Xiaomi',
  redmi: 'Redmi',
  poco: 'POCO',
  vivo: 'vivo',
  iqoo: 'iQOO',
  oneplus: 'OnePlus',
  motorola: 'Motorola',
  nothing: 'Nothing',
  cmf: 'CMF by Nothing',
  realme: 'realme',
  apple: 'Apple',
  google: 'Google',
  boat: 'boAt',
  noise: 'Noise',
  sony: 'Sony',
  jbl: 'JBL',
  lg: 'LG',
  hp: 'HP',
  lenovo: 'Lenovo',
  asus: 'ASUS',
  dell: 'Dell',
  acer: 'Acer',
  whirlpool: 'Whirlpool',
  haier: 'Haier',
  godrej: 'Godrej',
  voltas: 'Voltas',
  'blue-star': 'Blue Star',
  daikin: 'Daikin',
  epson: 'Epson',
  canon: 'Canon',
  brother: 'Brother',
  tcl: 'TCL',
  hisense: 'Hisense',
  ambrane: 'Ambrane',
  anker: 'Anker',
  mi: 'Mi',
};

export function priceBandSlugs(category: CategorySlug): string[] {
  return PRICE_BANDS[category].map((b) => b.slug);
}

export function featureSlugs(category: CategorySlug): string[] {
  return Object.keys(FEATURES[category]);
}
