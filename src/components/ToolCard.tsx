import type { Tool } from "@/data/tools";
import { SaveButton } from "./SaveButton";

function Wordmark({ tool }: { tool: Tool }) {
  if (tool.wordmarkX) {
    return (
      <span>
        {tool.name}
        <sup className="align-super text-[16px] font-bold leading-none text-flag">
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
      aria-label={`Open ${tool.name}`}
      className="group flex h-full flex-col rounded-[16px] border border-[#e7e1d4] bg-white p-6 shadow-[0_1px_3px_rgba(31,28,23,0.04)] transition-[transform,box-shadow,border-color] duration-150 hover:-translate-y-[2px] hover:shadow-[0_6px_22px_rgba(31,28,23,0.09)]"
      style={{ ["--accent" as string]: tool.accent }}
    >
      <div className="mb-4 flex items-center justify-between">
        <span
          className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.07em]"
          style={{ color: tool.accent }}
        >
          <span
            className="h-[7px] w-[7px] rounded-full"
            style={{ background: tool.accent }}
            aria-hidden="true"
          />
          {tool.pill}
          {almostReady && " · almost ready"}
        </span>
        <SaveButton toolName={tool.name} accent={tool.accent} />
      </div>

      <p className="mb-[10px] text-[14px] leading-[1.5] text-ink-3">
        {tool.problem}
      </p>

      <h3 className="mb-[9px] text-[27px] font-extrabold leading-[1.05] tracking-tightest text-ink">
        <Wordmark tool={tool} />
      </h3>

      <p className="text-[15px] font-medium leading-[1.5] text-[#3f3a32]">
        {tool.solution}
      </p>

      <div className="mt-[18px] flex items-center justify-between border-t border-[#f0ebe0] pt-4">
        {almostReady ? (
          <>
            <span className="font-mono text-[11px] tracking-[0.04em] text-ink-3">
              {tool.url}
            </span>
            <span className="font-mono text-[11px] tracking-[0.04em] text-[#857e72]">
              almost ready
            </span>
          </>
        ) : (
          <>
            <span
              className="inline-flex items-center gap-[6px] text-[13px] font-bold"
              style={{ color: tool.accent }}
            >
              Open
              <i
                className="ti ti-arrow-right text-[14px] transition-transform duration-150 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </span>
            <span className="font-mono text-[11px] tracking-[0.04em] text-ink-3">
              {tool.url}
            </span>
          </>
        )}
      </div>
    </a>
  );
}
