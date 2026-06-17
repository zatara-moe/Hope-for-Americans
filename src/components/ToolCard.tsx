"use client";

import type { Tool } from "@/data/tools";

function Wordmark({ tool }: { tool: Tool }) {
  if (tool.wordmarkX) {
    return (
      <>
        {tool.name}
        <sup className="ml-[1px] align-super text-[0.6em] font-bold text-flag">x</sup>
      </>
    );
  }
  return <>{tool.name}</>;
}

export function ToolCard({
  tool,
  saved,
  onToggleSave,
  onOpenDetail,
}: {
  tool: Tool;
  saved: boolean;
  onToggleSave: (name: string) => void;
  onOpenDetail: (tool: Tool) => void;
}) {
  const live = tool.status === "live";

  return (
    <article className="group flex flex-col overflow-hidden rounded-tile border border-hairline bg-white transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[2px] hover:border-stone-2 hover:shadow-card-lift">
      {/* head */}
      <div className="flex items-start gap-[15px] px-5 pt-5">
        <span
          className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[16px] bg-stone text-[25px] text-navy"
          aria-hidden="true"
        >
          <i className={`ti ti-${tool.icon}`} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-[9px] gap-y-1">
            <h3 className="text-[20px] font-bold leading-[1.15] tracking-[-0.56px] text-ink">
              <Wordmark tool={tool} />
            </h3>
            <span
              className={`inline-flex shrink-0 items-center gap-[6px] rounded-full px-[11px] py-[4px] text-[12px] font-medium tracking-[-0.14px] ${
                live ? "bg-live-soft text-live-ink" : "bg-stone text-ink-2"
              }`}
            >
              {live ? (
                <span
                  className="relative h-[7px] w-[7px] rounded-full bg-live-dot motion-safe:animate-livepulse"
                  aria-hidden="true"
                />
              ) : (
                <i className="ti ti-progress text-[12px]" aria-hidden="true" />
              )}
              {live ? "Live" : tool.buildNote ?? "In build"}
            </span>
          </div>
          <p className="mt-[1px] text-[14px] font-medium tracking-[-0.14px] text-ink-2">
            {tool.audience}
          </p>
        </div>
      </div>

      {/* description */}
      <p className="px-5 pt-[13px] text-[15px] leading-[1.5] tracking-[-0.4px] text-ink-2">
        {tool.description}
      </p>

      {/* urgent strip (reserved red — crisis only) */}
      {tool.urgent && (
        <div className="mx-5 mt-3 flex items-center gap-[9px] rounded-[14px] border border-flag-line bg-flag-soft px-[13px] py-[11px]">
          <i
            className={`ti ti-${tool.urgent.icon} text-[18px] text-flag`}
            aria-hidden="true"
          />
          <span className="flex-1 text-[13px] font-medium tracking-[-0.14px] text-flag-ink">
            {tool.urgent.text}
          </span>
          <a
            href={`https://${tool.urgent.href ?? tool.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[32px] shrink-0 items-center gap-[5px] rounded-full bg-flag px-[14px] text-[13px] font-semibold text-white transition-colors hover:bg-flag-deep"
          >
            <i className="ti ti-phone text-[14px]" aria-hidden="true" />
            {tool.urgent.cta}
          </a>
        </div>
      )}

      {/* tags */}
      <ul className="flex flex-wrap gap-[7px] px-5 pt-[14px]" aria-label="Features">
        {tool.tags.map((tag) => (
          <li
            key={tag.label}
            className="inline-flex items-center gap-[6px] rounded-full bg-stone px-[12px] py-[6px] text-[13px] font-medium tracking-[-0.14px] text-navy"
          >
            <i
              className={`ti ti-${tag.icon} text-[14px] opacity-70`}
              aria-hidden="true"
            />
            {tag.label}
          </li>
        ))}
      </ul>

      {/* footer */}
      <div className="mt-4 flex items-center gap-[10px] border-t border-stone-2 px-5 py-[18px]">
        <span className="min-w-0 flex-1" aria-hidden="true" />

        <button
          type="button"
          onClick={() => onToggleSave(tool.name)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
          className={`flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border transition-colors ${
            saved
              ? "border-navy bg-navy text-white"
              : "border-hairline bg-white text-ink-2 hover:border-stone-2 hover:bg-stone hover:text-navy"
          }`}
        >
          {/* outline bookmark, per HfA outline-only rule; saved state is a color/fill swap */}
          <i className="ti ti-bookmark text-[18px]" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onOpenDetail(tool)}
          className="inline-flex h-[42px] items-center rounded-full border border-ink bg-white px-[18px] text-[15px] font-medium tracking-[-0.2px] text-ink transition-colors hover:bg-stone active:translate-y-[1px]"
        >
          Details
        </button>

        {live ? (
          <a
            href={`https://${tool.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[42px] items-center gap-[6px] rounded-full bg-navy px-[20px] text-[15px] font-medium tracking-[-0.2px] text-white shadow-cta transition-colors hover:bg-navy-deep active:translate-y-[1px]"
          >
            Open
            <i className="ti ti-arrow-up-right text-[16px]" aria-hidden="true" />
          </a>
        ) : (
          <span
            className="inline-flex h-[42px] items-center gap-[6px] rounded-full bg-stone px-[18px] text-[14px] font-medium tracking-[-0.2px] text-ink-3"
            aria-label="This tool is in build and not open yet"
          >
            <i className="ti ti-progress text-[15px]" aria-hidden="true" />
            In build
          </span>
        )}
      </div>
    </article>
  );
}
