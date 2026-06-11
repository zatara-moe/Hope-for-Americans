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

- `TOOLS` is the live shelf. Each entry is one card: name, pill, hook, url, icon, accent color, tint, status.
- `NEXT_PROJECTS` is the vote section.
- `TOWN` and `STATE` drive the copy. Change `TOWN` to fork the library to a new community.

To add a tool, add one object to `TOOLS`. To rebrand a card, change its `accent` and `tint`. No component edits needed. This is the zero-designer branding system: one color value brands a card.

Components:

- `src/components/ToolCard.tsx` — the live-shelf card (accent stripe, icon chip, hover lift, the MOE superscript-x mark)
- `src/components/VoteCard.tsx` — the next-project card with the vote bar
- `src/app/page.tsx` — assembles nav, hero, shelf, vote, trust, footer
- `src/app/globals.css` — base layer, global tracking, focus rings, reduced-motion
- `tailwind.config.ts` — the full token system (colors, radii, shadows)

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
