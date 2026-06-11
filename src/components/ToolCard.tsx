import type { Tool } from "@/data/tools";

function Wordmark({ tool }: { tool: Tool }) {
  if (tool.wordmarkX) {
    return (
      <span>
        {tool.name}
        <sup className="align-super text-[13px] font-bold leading-none text-moe-red">
          x
        </sup>
      </span>
    );
  }
  return <>{tool.name}</>;
}

export function ToolCard({ tool }: { tool: Tool }) {
  const almostReady = tool.status === "almost-ready";

  return (
    <a
      href={`https://${tool.url}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${tool.name}, ${tool.pill}`}
      className="group relative block overflow-hidden rounded-tile bg-paper pl-[26px] pr-[22px] pb-5 pt-[22px] shadow-card transition-[transform,box-shadow] duration-150 ease-out hover:-translate-y-[3px] hover:shadow-card-lift active:-translate-y-[1px]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[5px]"
        style={{ background: tool.accent }}
      />

      <span
        aria-hidden="true"
        className="mb-[14px] flex h-[50px] w-[50px] items-center justify-center rounded-chip"
        style={{ background: tool.tint }}
      >
        <i
          className={`ti ti-${tool.icon} text-[25px]`}
          style={{ color: tool.accent }}
        />
      </span>

      <span className="mb-[10px] inline-block rounded-full bg-[#f3efe7] px-[11px] py-[3px] text-[11px] font-semibold text-ink-2">
        {tool.pill}
        {almostReady && " · almost ready"}
      </span>

      <h3 className="text-[21px] font-extrabold leading-[1.1] tracking-tightest text-ink">
        <Wordmark tool={tool} />
      </h3>

      <p className="mt-[7px] text-[14px] leading-[1.5] text-ink-2">{tool.hook}</p>

      <span
        className="mt-[14px] inline-flex items-center gap-[6px] text-[14px] font-semibold"
        style={{ color: almostReady ? "#9a958e" : tool.accent }}
      >
        {almostReady ? tool.url : `Open ${tool.url}`}
        {!almostReady && (
          <i
            className="ti ti-arrow-right text-[15px] transition-transform duration-150 group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        )}
      </span>
    </a>
  );
}
