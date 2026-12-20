// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// The end-of-life edition of hopeforamericans.net, built beside the live hub.
// Nothing here is deployed until David approves the migration (see README).
export default defineConfig({
  site: 'https://hopeforamericans.net',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (p) => !p.includes('/404') && !p.includes('/preview-notes/') })],
  build: { inlineStylesheets: 'auto' },
});
