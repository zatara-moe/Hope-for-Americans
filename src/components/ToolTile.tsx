import Link from "next/link";
import type { Tool } from "@/data/tools";
import { Icon } from "./Icon";
import { Wordmark } from "./Wordmark";

/**
 * One site, one tile. The whole tile opens the site (the title link is
 * stretched over it). Two small text links sit above it: the page on this
 * hub, and an optional second door such as the Spanish edition.
 */
export function ToolTile({ tool }: { tool: Tool }) {
  return (
    <li className="relative flex flex-col gap-[6px] rounded-tile border border-hairline bg-white p-4 hover:border-navy focus-within:border-navy focus-within:ring-2 focus-within:ring-navy">
      <span className="w-max rounded-chip bg-brand-tint px-2 py-[3px] font-mono text-xs font-medium uppercase tracking-[0.05em] text-brand-deep">
        {tool.kind}
      </span>
      <h3 className="text-lg font-bold leading-tight text-ink">
        <a
          href={`https://${tool.url}`}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 after:rounded-tile focus-visible:outline-none"
        >
          <Wordmark tool={tool} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </h3>
      <p className="text-base leading-relaxed text-ink-2">{tool.description}</p>
      <p className="text-sm leading-snug text-ink-3">{tool.audience}</p>
      <p className="mt-auto flex flex-wrap items-center gap-x-2 pt-1 font-semibold text-navy">
        Open
        <Icon name="arrow" className="h-4 w-4" />
        <span className="font-mono text-xs font-medium text-ink-3">{tool.url}</span>
      </p>
      <p className="text-sm text-ink-3">Opens in a new tab</p>
      <div className="relative z-10 flex flex-wrap gap-x-4">
        <Link
          href={`/tools/${tool.slug}`}
          className="inline-flex min-h-[44px] items-center text-base font-semibold text-navy-deep underline underline-offset-2"
        >
          About <span className="sr-only">{tool.name}</span>
          <span aria-hidden="true">&nbsp;this site</span>
        </Link>
        {tool.also && (
          <a
            href={`https://${tool.also.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-base font-semibold text-navy-deep underline underline-offset-2"
          >
            {tool.also.label}
          </a>
        )}
      </div>
    </li>
  );
}
