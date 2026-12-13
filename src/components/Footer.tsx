import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, MAKER } from "@/data/site";
import { TOWN, STATE, SHELVES, toolsOnShelf } from "@/data/tools";
import { SiteIcon } from "./SiteIcon";

export function Footer() {
  return (
    <footer className="bg-ink">
      <div className="mx-auto max-w-5xl px-[22px] py-10">

        {/* Site map: every tool grouped by shelf so a lost visitor has a second pass */}
        <nav aria-label="All websites">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#9FB0B4]">
            All websites
          </p>
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SHELVES.map((shelf) => (
              <div key={shelf.id}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#9FB0B4]">
                  {shelf.title}
                </p>
                <ul className="grid gap-[6px]">
                  {toolsOnShelf(shelf.id).map((tool) => (
                    <li key={tool.slug}>
                      <a
                        href={`https://${tool.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-2 text-sm text-[#DCE6E8] underline-offset-2 hover:text-white hover:underline"
                      >
                        <SiteIcon tool={tool} size={22} />
                        {tool.name}{tool.wordmarkX ? "x" : ""}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        <div className="mb-6 h-px bg-[#2A3E44]" />

        {/* Bottom bar */}
        <div className="mb-1 flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.svg" alt="" width={30} height={30} />
          <p className="text-base font-semibold text-white">Neighbor love. That&apos;s the whole thing.</p>
        </div>
        <p className="mb-4 text-sm text-[#B9C6C9]">
          Made with <span className="text-moe-red" aria-label="love">&#9829;</span> in {TOWN}, {STATE} · Built for Americans everywhere
        </p>
        <p className="mb-4 flex flex-wrap items-center gap-x-2 text-sm text-[#B9C6C9]">
          Built by
          <a
            href={MAKER.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Built by ${MAKER.name} (opens in a new tab)`}
            title={MAKER.name}
            className="inline-flex min-h-[44px] items-center text-[#DCE6E8] hover:text-white"
          >
            <span
              aria-hidden="true"
              style={{
                display: "inline-block",
                width: "8.1em",
                height: "1.4em",
                background: "currentColor",
                forcedColorAdjust: "none",
                WebkitMask: `url(${MAKER.signature}) center/contain no-repeat`,
                mask: `url(${MAKER.signature}) center/contain no-repeat`,
              }}
            />
          </a>
        </p>
        <div className="mb-4 grid gap-y-1">
          <div className="flex flex-wrap items-center gap-x-4">
            <Link href="/how-we-work" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              How we work
            </Link>
            <Link href="/who-builds-these" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              Who builds these
            </Link>
            <Link href="/support" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              Support
            </Link>
            <Link href="/share" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              Print a handout
            </Link>
            <Link href="/privacy" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              Privacy
            </Link>
            <Link href="/es" lang="es" className="inline-flex min-h-[44px] items-center text-sm text-[#DCE6E8] underline-offset-2 hover:underline">
              En español
            </Link>
          </div>
        </div>

        <div className="mb-4 h-px bg-[#2A3E44]" />
        <p className="text-sm text-[#B9C6C9]">
          {SITE_NAME} · {SITE_TAGLINE}
        </p>
      </div>
    </footer>
  );
}
