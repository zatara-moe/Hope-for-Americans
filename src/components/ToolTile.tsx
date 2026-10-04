import Link from "next/link";
import type { Tool } from "@/data/tools";
import { Icon } from "./Icon";
import { Wordmark } from "./Wordmark";
import { SiteIcon } from "./SiteIcon";

/**
 * One site, one row. Text on the left, actions on the right (stacked under the
 * text on a phone). The only button is "Open site", and it is the same label
 * and the same place on every row. "About this site" and the optional second
 * door are plain text links under it.
 */
export function ToolTile({ tool }: { tool: Tool }) {
  return (
    <li id={`site-${tool.slug}`} className="grid gap-4 p-5 transition-colors target:bg-amber-soft sm:p-6 md:grid-cols-[minmax(0,1fr)_20rem] md:items-start md:gap-8">
      <div className="min-w-0">
        <h3 className="mb-2 flex items-center gap-4 text-[1.4rem] font-bold leading-tight text-ink">
          <SiteIcon tool={tool} size={48} />
          <span className="min-w-0">
            <Wordmark tool={tool} />
          </span>
        </h3>
        <p className="mt-1 max-w-[60ch] text-base leading-relaxed text-ink-2">
          {tool.description}
        </p>
        <p className="mt-3 rounded-lg bg-brand-tint px-3 py-2 text-sm leading-snug text-ink">
          <span className="font-bold">First step:</span>{" "}
          {tool.firstStep}
        </p>
      </div>

      <div className="grid gap-1">
        <a
          href={`https://${tool.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-navy px-5 py-2 text-center text-base font-semibold text-white shadow-cta hover:bg-navy-deep"
        >
          <span>
            Open <Wordmark tool={tool} onDark />
          </span>
          <Icon name="arrow" className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <div className="flex flex-wrap gap-x-5 md:flex-col md:gap-x-0">
          <Link
            href={`/tools/${tool.slug}`}
            aria-label={`About ${tool.name}${tool.wordmarkX ? "x" : ""}`}
            className="inline-flex min-h-[44px] items-center text-base font-semibold text-navy-deep underline underline-offset-2"
          >
            About this site
          </Link>
          {tool.also && (
            <a
              href={`https://${tool.also.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center text-base font-semibold text-navy-deep underline underline-offset-2"
            >
              {tool.also.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
