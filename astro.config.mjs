// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// The end-of-life edition of hopeforamericans.net, built beside the live hub.
// Nothing here is deployed until David approves the migration (see README).
export default defineConfig({
  site: 'https://hopeforamericans.net',
  trailingSlash: 'always',
  integrations: [sitemap({ lastmod: new Date('2026-12-21'), filter: (p) => !/\/(404|river|concept|how-we-work|who-builds-these|support|share|es|tools|my-journey)(\/|$)/.test(new URL(p).pathname) })],
  build: { inlineStylesheets: 'auto' },
  // The river is the walk down to the lake now: one place to light a lantern.
  redirects: {
    '/river/': '/lake/',
    '/concept/': '/',
    // Old hopeforamericans.net hub addresses (Next.js site on main), so old links keep working.
    '/how-we-work/': '/our-sources/',
    '/who-builds-these/': '/our-sources/',
    '/support/': '/',
    '/share/': '/',
    '/es/': '/',
    '/tools/free-scripture/': 'https://freescripture.org',
    '/tools/luthers-world/': 'https://luthersworld.com',
    '/tools/digital-lutheran-church/': 'https://digitallutheranchurch.com',
    '/tools/fable-pixels/': 'https://fablepixels.com',
    '/tools/mama-shepherd/': 'https://mamashepherd.com',
    '/tools/moex/': 'https://ilovemoe.com',
    '/tools/road-trip-games/': 'https://ilovemoe.com/roadtrip',
    '/tools/shepherd-flagstaff/': 'https://shepherdflagstaff.com',
    '/tools/free-constitution/': 'https://freeconstitution.org',
    '/tools/numbers-world/': 'https://numbersworld.org',
    '/tools/sherwood-digital/': 'https://sherwooddigital.org',
  },
});
