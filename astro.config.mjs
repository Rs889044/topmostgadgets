// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://topmostgadgets.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    // No serialize() customization: we deliberately emit NO lastmod/priority/changefreq.
    // Real per-page lastmod (from data-level lastUpdated) may be added in Phase 4 —
    // never build-time stamps. See docs/SEO.md.
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
