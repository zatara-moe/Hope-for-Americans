import { type Tool, getCategoryMeta } from "@/data/tools";

export function ToolDetail({ tool }: { tool: Tool }) {
  const cat = getCategoryMeta(tool.category);

  return (
    <div className="mx-auto max-w-[580px] px-6 py-10 sm:px-9 sm:py-10">
      {/* header */}
      <div className="mb-6 flex items-start gap-4">
        <span
          className="flex h-16 w-16 flex-none items-center justify-center rounded-[18px] text-[32px]"
          style={{ background: cat.soft, color: cat.color }}
          aria-hidden="true"
        >
          <i className={`ti ti-${tool.icon}`} />
        </span>
        <div>
          <h1 className="text-[28px] font-bold leading-[1.1] tracking-[-0.03em]">
            {tool.name}
            {tool.wordmarkX && <sup className="text-[0.5em] text-[#ff4757]">x</sup>}
          </h1>
          <p className="mt-1 text-[15px] font-medium text-ink-2">{tool.audience}</p>
          <span
            className="mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium"
            style={{ background: cat.soft, color: cat.ink }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: cat.color }} aria-hidden="true" />
            {cat.label}
          </span>
        </div>
      </div>

      <div className="mb-6 h-px bg-hairline" />

      {/* moment */}
      <section className="mb-5">
        <h2 className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
          The moment
        </h2>
        <p className="text-[16px] leading-[1.65] text-ink-2">{tool.moment}</p>
      </section>

      {/* solution */}
      <section className="mb-5">
        <h2 className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
          What it does
        </h2>
        <p className="text-[16px] font-medium leading-[1.65] text-ink">{tool.solution}</p>
      </section>

      {/* why */}
      {tool.why && (
        <div className="mb-5 rounded-r-[14px] border-l-[3px] border-l-navy bg-stone px-4 py-3.5">
          <h2 className="mb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-navy">
            Why no one else does this
          </h2>
          <p className="text-[16px] leading-[1.65] text-ink-2">{tool.why}</p>
        </div>
      )}

      {/* urgent */}
      {tool.urgent && (
        <div className="mb-5 flex items-center gap-2.5 rounded-[14px] border border-flag-line bg-flag-soft px-4 py-3">
          <i className="ti ti-alert-triangle flex-none text-[20px] text-flag" aria-hidden="true" />
          <span className="flex-1 text-[14px] font-medium text-flag-ink">{tool.urgent.text}</span>
          <a
            href={`https://${tool.urgent.href ?? tool.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-flag px-4 text-[13px] font-semibold text-white"
          >
            <i className="ti ti-phone text-[14px]" aria-hidden="true" />
            {tool.urgent.cta}
          </a>
        </div>
      )}

      {/* field note */}
      {tool.fieldNote && (
        <div className="mb-5 rounded-[14px] border border-hairline bg-canvas px-4 py-3.5">
          <h2 className="mb-2 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
            <i className="ti ti-notes text-[13px]" aria-hidden="true" />
            Why we built this
          </h2>
          <p className="text-[15px] leading-[1.65] text-ink-2">{tool.fieldNote}</p>
          {tool.evidence && (
            <div className="mt-2.5 rounded-[10px] border border-hairline bg-stone px-3.5 py-2.5">
              <p className="text-[14px] font-medium text-ink">{tool.evidence.stat}</p>
              {tool.evidence.sourceUrl ? (
                <a
                  href={tool.evidence.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-navy hover:underline"
                >
                  {tool.evidence.source}
                  <i className="ti ti-external-link text-[12px]" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-0.5 text-[12px] text-ink-3">{tool.evidence.source}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* tags */}
      <div className="mb-6 flex flex-wrap gap-[7px]">
        {tool.tags.map((tag) => (
          <span
            key={tag.label}
            className="inline-flex items-center gap-1.5 rounded-full bg-stone px-3 py-1.5 text-[13px] font-medium text-navy"
          >
            <i className={`ti ti-${tag.icon} text-[14px] opacity-70`} aria-hidden="true" />
            {tag.label}
          </span>
        ))}
      </div>

      {/* actions */}
      <div className="flex flex-wrap items-center gap-3">
        {tool.status === "live" ? (
          <a
            href={`https://${tool.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[50px] items-center gap-2 rounded-full bg-navy px-7 text-[16px] font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Open {tool.name}
            <i className="ti ti-arrow-up-right text-[17px]" aria-hidden="true" />
          </a>
        ) : (
          <span className="inline-flex h-[50px] items-center gap-2 rounded-full bg-stone px-7 text-[16px] font-semibold text-ink-3">
            <i className="ti ti-progress text-[17px]" aria-hidden="true" />
            {tool.buildNote ?? "In build"}
          </span>
        )}
      </div>
      <p className="mt-2 text-[13px] text-ink-3">{tool.url}</p>
    </div>
  );
}
