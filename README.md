# Hope for Americans

**What it is:** A calm, mobile-first library of free websites for faith, family and local help.

**Who it's for:** Anyone looking for trustworthy help online without ads, accounts, subscriptions or tracking.

**Live:** [hopeforamericans.net](https://hopeforamericans.net)

Built by [David Zatara](https://davidzatara.com).

---

*The notes below are for maintaining the project.*

The umbrella library for the HfA tools. A mobile-first Next.js 15 app: a calm set of shelves of free websites, one page per website, no ads and no accounts.

## Stack

- Next.js 15 (App Router), TypeScript strict
- Tailwind CSS with a custom warm-tactile token system
- DM Sans via `next/font`
- Inline SVG icons
- Static pages; the only client code is the text size control and the shelf index

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## How it is built

Everything that changes lives in one file: `src/data/tools.ts`.

- `SHELVES` are the four groups on the home page (Faith, Family, Help nearby, Read and explore). Each has a plain one-sentence description.
- `TOOLS` are the websites. Each is one object: name, `shelf`, a short `kind` label, a plain `description`, an `audience` line, the address, and the copy for its own page (`moment`, `solution`, `why`, optional `fieldNote`, and `faqs`). `also` adds a second link, such as the Spanish edition.
- `PROJECTS` are the "What we're building next" list. They have no links until there is something to open.
- `FAQ` is the home page question list.
- `TOWN` and `STATE` drive some copy. Change them to fork the library.

To add a website, add one object to `TOOLS`. The tile, its page at `/tools/<slug>`, the sitemap, the structured data and the FAQ schema all update.

## Layout

- The home page opens with two doors: "Our websites" (every site as an icon, one tap to its row) and "Help me choose" (plain sentences a visitor can recognize themselves in). Then "Faith that grows with you", a three-step ladder: Fable Pixels (ages 4 to 12), Luther's World (12 and up), Digital Lutheran Church (grown-ups).
- Below are the shelves. Each shelf is a heading, one sentence and a group of tiles. Each tile has one main action: the whole tile opens the site in a new tab, and says so. Two small links sit above it: the page about the site on this hub, and an optional second door.
- One shelf bar for every screen size ("Jump to:" plus the four shelves). It sits under "Start here", pins to the top of the screen while you read the shelves, fills in the shelf you are on, and lets go after the last shelf. Phones scroll the row sideways with a fade on the edge. There is no sidebar, so the websites get the full width and phones and computers work the same way.
- Anchor jumps and keyboard focus stop below the pinned bar (`scroll-padding-top` in `globals.css`, fed by the bar's measured height).
- The menu is four plain links on a second row. Nothing hides behind a menu button.
- A banner under the menu holds the text size control (three steps, saved in the browser).
- There is no Save feature.

## Accessibility and neurodivergent-friendly choices

- All sizes are in `rem`, so the text size control scales the whole site. Standard is 17px.
- Slight positive letter spacing, no negative tracking, no text under 12px.
- One accent color. Shelves are told apart by icon and label, never by color alone.
- Targets are at least 44px. Links that open a new tab say so in text.
- No timers, no pulsing, no animation beyond a smooth scroll that reduced-motion turns off.
- Icons are inline SVG, so nothing depends on an outside icon font.
- FAQ answers use native `details`, so they work without script and every answer is in the page HTML.

## Faith voice

- The hub speaks to everyone: "wherever you are with faith, you are welcome here." No one is assumed to believe anything.
- Each faith site names its roots plainly on its own tile (for example, "from the Lutheran tradition"). Welcoming never means hiding where something comes from.
- Gentle over instructive: "no question is too basic", "there is no wrong way to begin".

## Search and AI engines (SEO and GEO)

All discovery metadata lives in `src/data/site.ts`.

- Every page sets its own canonical, Open Graph and Twitter tags through `pageMeta`. No page inherits another page's address.
- Every website has a page at `/tools/<slug>` with its own title, description, plain answer, FAQ and breadcrumb.
- JSON-LD: `Organization`, `WebSite` (with Sherwood Digital as its `creator`), an `ItemList` of every site, `FAQPage` on the home page and each tool page, and `BreadcrumbList` on tool pages.
- `sitemap.ts` lists the home page, every tool page, the prose pages, `/es`, `/share` and `/privacy`. `robots.ts` allows all crawlers, including AI crawlers.
- `public/llms.txt` lists every website with a one-line description.
- Hub and sites should link to each other. Each site can carry a footer line "A Hope for Americans website" that links here.

## Other pages

- `/es` is the Spanish front door: the four websites with a full Spanish edition, in Spanish. Add a site there when its Spanish edition is complete, not before. The home page and `/es` carry hreflang tags for each other.
- `/share` is a one-page printable handout of every website (print rules in `globals.css` under `@media print`). It reads from `TOOLS`, so it never goes stale.
- `/privacy` says what the hub stores (two settings in the browser) and what it does not (everything else).
- "Anywhere in the U.S." under the Help nearby shelf lists 211, 988, the Maternal Mental Health Hotline and Poison Control. Check the numbers once a year; the date is in `NationalHelp.tsx`.

## Share image and Support

- `opengraph-image.tsx` generates the 1200x630 link-preview card from code at build time.
- `/support` explains how the community-funded model works. Paste a Stripe or Ko-fi link into `SUPPORT_URL` in `site.ts` and the button activates.

## Deploy to Cloudflare

Hosted on Cloudflare Workers since November 2026, using OpenNext (`@opennextjs/cloudflare`) to run Next.js there.

1. Cloudflare is connected to this GitHub repo. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
2. Pushing to `main` builds and deploys automatically. No env vars needed. `npm run build` ends with `opennextjs-cloudflare build --skipNextBuild`, which packages the site into `.open-next/` for the deploy step; keep it there.
3. Keep `wrangler.jsonc` and `open-next.config.ts` in the repo. Without `wrangler.jsonc`, Wrangler runs its own auto-config and the deploy fails.
4. The share images (`opengraph-image.tsx`) must not set `runtime = "edge"`; OpenNext cannot bundle edge routes.

## Notes

- The "Support" button on the home page leads to How we work. Wire it to a payment link when ready.

Fable Pixels has no icon yet in `public/sites/`, so its tile shows a plain F badge. Drop its favicon in at `public/sites/fable-pixels/icon.png` and set `icon` on its entry in `tools.ts`.

Made with love in Flagstaff.
