import Link from "next/link";
import { SITE_NAME } from "@/data/site";
import { TextSizeBar } from "./TextSizeBar";
import { LutherSeal } from "./LutherSeal";

const LINKS = [
  { href: "/#start", label: "Start here" },
  { href: "/#shelves", label: "Browse" },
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
      <nav aria-label="Main" className="border-b border-hairline bg-canvas">
        <div className="mx-auto max-w-5xl px-[22px]">
          <div className="pt-4">
            <Link href="/" className="inline-flex items-center gap-[10px]">
              <LutherSeal size={34} />
              <span className="text-sm font-bold uppercase tracking-[0.08em] text-ink">
                {SITE_NAME}
              </span>
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-1 pb-1 pt-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-[44px] items-center rounded-chip px-3 text-base font-medium text-ink-2 hover:bg-stone hover:text-ink"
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
