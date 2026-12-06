// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL de production : à renseigner en P6 (voie A : domaine Hostinger ; voie B : domaine Wix).
const SITE_URL = process.env.SITE_URL ?? 'https://www.exemple.fr';

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
