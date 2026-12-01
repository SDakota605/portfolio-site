// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` once the domain is live (used for the sitemap and canonical URLs).
export default defineConfig({
  site: 'https://blakereimnitz.com',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
