import Link from "next/link";
import { SITE_NAME } from "@/data/site";
import { TextSizeBar } from "./TextSizeBar";

const LINKS = [
  { href: "/#sites", label: "Websites" },
  { href: "/#start", label: "Help me choose" },
  { href: "/#questions", label: "Questions" },
  { href: "/support", label: "Support" },
];

/**
 * Two rows: the name on top, four plain links below. Nothing hides behind a
 * menu button and nothing sticks to the screen. The text size control sits in
 * its own banner underneath.
 */
export function SiteNav() {
  return (
    <header>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-chip focus:bg-navy focus:px-4 focus:py-3 focus:text-base focus:font-semibold focus:text-white"
      >
        Skip to the websites
      </a>
      <nav aria-label="Main" className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-5xl px-[22px]">
          <div className="pt-4">
            <Link href="/" className="inline-flex items-center gap-[10px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="" width={34} height={34} />
              <span className="text-sm font-bold uppercase tracking-[0.08em] text-ink">
                {SITE_NAME}
              </span>
            </Link>
          </div>
          <ul className="-mx-2 grid grid-cols-2 pb-1 pt-1 sm:flex sm:flex-wrap">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center rounded-chip px-2 text-base font-medium text-ink-2 hover:bg-stone hover:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <TextSizeBar />
    </header>
  );
}
