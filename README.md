# Hope for Americans

The umbrella library for the HfA tools. A mobile-first Next.js 15 app: a calm, warm shelf of free community-built resources from Flagstaff, with a section where the community votes on what gets built next.

## Stack

- Next.js 15 (App Router), TypeScript strict
- Tailwind CSS with a custom warm-tactile token system
- DM Sans via `next/font`
- Tabler Icons via CDN
- Zero client JS beyond React hydration; the page is fully static

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## How it is built

Everything that changes lives in one file: `src/data/tools.ts`.

- `TOOLS` is the live shelf. Each card is one object: name, pill (category), problem, solution, url, accent color, status. The card sells the tool in three beats: the problem the visitor recognizes, the name as the answer, and the solution. The accent color drives the kicker, dot, hover border, and save button.
- `NEXT_PROJECTS` is the vote section.
- `TOWN` and `STATE` drive the copy. Change `TOWN` to fork the library to a new community.

To add a tool, add one object to `TOOLS`. To rebrand a card, change its `accent`. No component edits needed.

## Saved tools

The bookmark on each card saves it to the browser via `localStorage` (key `hfa-saved`), so saves persist across visits with no account.

- On mobile, the Saved tab in the bottom bar shows a live count and opens a slide-up panel listing saved tools, each with an Open button and a remove (x) button, plus an empty state.
- On desktop, a Saved item in the top nav (with count) opens the same panel.
- `SaveButton`, `SavedShell`, and `SavedNavButton` are the only client components; everything else is static. They stay in sync through the `hfa-saved-changed` and `hfa-open-saved` window events, so no global state library is needed.

Components:

- `src/components/ToolCard.tsx` — the live-shelf card (accent stripe, icon chip, hover lift, the MOE superscript-x mark)
- `src/components/VoteCard.tsx` — the next-project card with the vote bar
- `src/app/page.tsx` — assembles nav, hero, shelf, vote, trust, footer
- `src/app/globals.css` — base layer, global tracking, focus rings, reduced-motion
- `tailwind.config.ts` — the full token system (colors, radii, shadows)

## Responsive layout

The app is a real web app across all sizes, not a phone view stretched out:

- Mobile (`< 640px`): single-column cards, full width, with a fixed bottom tab bar (Home, Saved, Vote, Support).
- Tablet and desktop (`>= 640px`): two-column card grid in a centered `max-w-5xl` container, larger hero type, and the bottom bar is hidden.
- Desktop (`>= 768px`): the top nav shows section links (Tools, What's next, About) plus the Support pill.

Cards stretch to equal height within a grid row, so uneven hook lengths still line up. The bottom tab bar respects `env(safe-area-inset-bottom)` for notched phones, and mobile content has extra bottom padding so the bar never covers it.

## Design

Warm editorial system with per-tool accent color, grafted with the strongest experiential moves from the earlier v12.1 system:

- A trust bar under the nav (`No ads · No tracking · No subscriptions · Community-governed`) states the promise up front.
- Mono labels (DM Mono) for section headers, URLs, and the live count signal precision without adding color.
- The Support CTA inverts the hierarchy: every other action is solid, but Support is pale with a gold trim that asks rather than demands. Gold (`#b8924a`) appears only on Support, nowhere else.
- Cards stretch to equal height in the grid so rows stay aligned regardless of copy length.

## Search and AI engines (SEO and GEO)

All discovery metadata lives in `src/data/site.ts`, the forkable single source. Update `SITE_URL` and the copy there when forking.

- Rich metadata in `layout.tsx`: title template, description, keywords, Open Graph, Twitter card, canonical, robots directives.
- JSON-LD structured data renders in the page head: an `Organization` schema and an `ItemList` of every tool. This is what lets Google show rich results and lets AI engines (ChatGPT, Claude, Perplexity, Google AI Overviews) summarize the site accurately. The tool list is generated from `TOOLS`, so adding a tool updates the structured data automatically.
- `sitemap.ts` and `robots.ts` are Next 15 native files; the build emits `/sitemap.xml` and `/robots.txt`. Crawlers, including AI crawlers, are allowed.
- A plain-language `SITE_SUMMARY` is included as crawlable text so engines have readable prose, not only interactive cards.
- All copy follows the voice: humanized, no em dashes, and stated as what each thing is rather than what it removes.

## Share image and Support

- `opengraph-image.tsx` generates the 1200×630 link-preview card from code at build time, pulling the name, tagline, and promises from `site.ts`. It serves both Open Graph and Twitter previews, so forking a town updates the share card automatically. No image file to maintain.
- `/support` is a real page explaining how the community-funded model works. The Support button (nav, mobile, and the dark block) points here. When a Stripe or Ko-fi link is ready, paste it into `SUPPORT_URL` in `site.ts` and the donation button activates everywhere; until then the page shows a calm "on the way" state rather than a dead link.

## Accessibility floor

- Visible keyboard focus on every interactive element (`:focus-visible` ring)
- `prefers-reduced-motion` disables all lifts and transitions
- Color never carries meaning alone: every accent pairs with a text label and an icon
- Large tap targets (40px minimum on the nav action)
- Semantic landmarks: `nav`, `header`, `section` with `aria-labelledby`, `footer`
- Warm palette avoids harsh pure-black-on-white glare

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in Vercel. Framework preset: Next.js. No env vars needed.
3. Vercel builds and deploys automatically.

`next/font` fetches DM Sans at build time on Vercel, which has network access, so no extra config is required.

## Notes

- The Bless Americans vote card shows "Coming soon" until its `hook` is filled in `src/data/tools.ts` (set `pending: false` and add the line).
- The "Support" button currently anchors to the trust section. Wire it to a real support page or payment link when ready.
- Vote bars are illustrative (`share` values in the data file). Wire to a real vote backend when ready.

Made with love in Flagstaff.
