import Link from "next/link";
import type { Tool } from "@/data/tools";
import { Icon } from "./Icon";
import { Wordmark } from "./Wordmark";

/**
 * One site, one row. Text on the left, actions on the right (stacked under the
 * text on a phone). The only button is "Open site", and it is the same label
 * and the same place on every row. "About this site" and the optional second
 * door are plain text links under it.
 */
export function ToolTile({ tool }: { tool: Tool }) {
  return (
    <li className="grid gap-4 p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
      <div className="min-w-0">
        <h3 className="mb-1 text-xl font-bold leading-tight text-ink">
          <Wordmark tool={tool} />
        </h3>
        <p className="max-w-[60ch] text-base leading-relaxed text-ink-2">
          {tool.description}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center rounded-chip bg-stone px-2 py-[2px] text-xs font-semibold text-ink-3">
            {tool.kind}
          </span>
          <p className="text-base text-ink-3">{tool.audience}</p>
        </div>
        <p className="mt-2 text-sm text-ink-2">
          <span className="font-semibold text-ink">First step:</span> {tool.firstStep}
        </p>
      </div>

      <div className="grid gap-1">
        <a
          href={`https://${tool.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-navy px-5 text-base font-semibold text-white hover:bg-navy-deep"
        >
          Open <Wordmark tool={tool} />
          <Icon name="arrow" className="h-4 w-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <div className="flex flex-wrap gap-x-4 md:flex-col md:gap-x-0">
          <Link
            href={`/tools/${tool.slug}`}
            aria-label={`About ${tool.name}${tool.wordmarkX ? "x" : ""}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-hairline px-4 text-base font-semibold text-navy-deep md:border-0 md:px-0 md:underline md:underline-offset-2"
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
