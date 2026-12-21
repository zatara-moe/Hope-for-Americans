# Hope for Americans

**What it is:** A free, nonpartisan companion for life, death and remembrance: short lessons about death for every age, a caregiver path, plain first steps after a death, and a checked directory of free national services.

**Who it's for:** A curious teenager, a caregiver, someone facing serious illness, a family after a loss. Every generation, every belief.

**Status:** Live at https://hopeforamericans.net. An Astro static site served by a Cloudflare Worker (`worker/index.js`), which also runs the shared lake of lights. The earlier Next.js hub of sister sites is in the git history; its old addresses redirect (see `astro.config.mjs`).

---

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npx wrangler dev   # the site plus the shared lake, as Cloudflare runs it
node scripts/make-preview.mjs   # copy with relative links, for a static preview host
```

## Where to change things

| What | File |
|---|---|
| Site name, menu, "What brings you here today?" doors | `src/data/site.ts` |
| Resources (one record each, used everywhere) | `src/data/resources.ts` |
| House of Life lessons (Simply / Explore / In depth) and the myth check | `src/data/lessons.ts` |
| The eight world places, guides and their fallbacks | `src/data/places.ts` |
| Placeholder watercolor paintings | `src/components/Painting.astro` |
| Header, Comfort settings, footer | `src/layouts/Base.astro` |
| Colors, type, Comfort setting styles | `src/styles/global.css` |

## Carried over from DavidZatara.com

Astro, centralized content files, the persistent display settings (expanded into Comfort settings: reading size, warm paper / white / night, simplified reading, reduce animation), path-picker doors that are plain links, guide-style lessons, a filterable collection, transparent sources, and the storybook type and ink (Fraunces, Source Sans 3, indigo #203052). Not carried over: portfolio messaging, pricing, briefs.

## Rules this build keeps

- Two equal ways in: the illustrated world and direct help. Both read the same data.
- No essential information behind an activity, account or progress. Lessons show all three depths without script; the activity shows every answer without script.
- No scores, streaks or completion. Stars and journal entries stay in the visitor's browser (`hfa-*` keys in localStorage).
- Every substantive page has its own address. The urgent bar (Help now, 988) is on every page.
- Never presents a belief about the afterlife as fact. Guides are illustrated companions.
- Checked with axe-core (WCAG 2.2 AA rules) at 375px and 1280px, in warm paper and night: no violations, no sideways scrolling.

## Still open after launch

- Make sure the corrections mailbox (`hello@hopeforamericans.net`) receives mail.
- Add the new sitemap (`/sitemap-index.xml`) in Google Search Console.
- Pages are checked against official sources (see `/our-sources/`); no clinician has reviewed them, and the site must never say one has.
