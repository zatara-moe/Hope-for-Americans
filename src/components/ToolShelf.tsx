"use client";

import { useEffect, useState, useCallback } from "react";
import type { Tool } from "@/data/tools";
import { SaveButton } from "./SaveButton";

function Wordmark({ tool, big }: { tool: Tool; big?: boolean }) {
  if (tool.wordmarkX) {
    return (
      <span>
        {tool.name}
        <sup
          className={`align-super font-bold leading-none ${big ? "text-[18px]" : "text-[14px]"}`}
          style={{ color: big ? "#ff5c69" : "#e0354a" }}
        >
          x
        </sup>
      </span>
    );
  }
  return <>{tool.name}</>;
}

export function ToolShelf({ tools }: { tools: Tool[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const active = activeIndex === null ? null : tools[activeIndex];

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (dir: number) => {
      setActiveIndex((i) =>
        i === null ? i : (i + dir + tools.length) % tools.length,
      );
    },
    [tools.length],
  );

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  return (
    <>
      <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 sm:gap-5">
        {tools.map((tool) => (
          <button
            key={tool.url}
            type="button"
            onClick={() => setActiveIndex(tools.indexOf(tool))}
            aria-label={`${tool.name}, ${tool.pill}. Open details.`}
            className="group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#e7e1d4] bg-white p-[18px] text-left shadow-[0_1px_3px_rgba(31,28,23,0.04)] transition-[transform,box-shadow] duration-150 hover:-translate-y-[3px] hover:shadow-[0_8px_22px_rgba(31,28,23,0.1)] active:-translate-y-[1px]"
          >
            <span
              className="absolute inset-x-0 top-0 h-[5px]"
              style={{ background: tool.accent }}
              aria-hidden="true"
            />
            <span className="mt-1 flex items-center justify-between">
              <span
                className="flex items-center gap-[7px] text-[10px] font-bold uppercase tracking-[0.07em]"
                style={{ color: tool.accent }}
              >
                <span
                  className="h-[7px] w-[7px] rounded-full"
                  style={{ background: tool.accent }}
                  aria-hidden="true"
                />
                {tool.pill}
              </span>
              <span
                onClick={(e) => e.stopPropagation()}
                className="-mr-1"
                role="presentation"
              >
                <SaveButton toolName={tool.name} accent={tool.accent} />
              </span>
            </span>
            <span>
              <span className="mb-[6px] block text-[23px] font-extrabold leading-[1.02] tracking-tightest text-ink">
                <Wordmark tool={tool} />
              </span>
              <span className="block max-w-[30ch] text-[13px] leading-[1.4] text-[#857e72]">
                {tool.tagline}
              </span>
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name} details`}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute inset-0 bg-black/45 motion-safe:animate-[hfafade_0.2s_ease]"
          />
          <div
            className="relative max-h-[86vh] w-full overflow-y-auto rounded-t-[22px] bg-sand shadow-[0_-8px_40px_rgba(0,0,0,0.2)] motion-safe:animate-[hfaslideup_0.3s_cubic-bezier(0.25,1,0.4,1)] sm:max-w-[440px] sm:rounded-[22px] sm:shadow-[0_20px_60px_rgba(0,0,0,0.28)] sm:motion-safe:animate-[hfapopin_0.22s_ease]"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div
              className="rounded-t-[22px] p-[24px_22px] text-white sm:rounded-t-[22px]"
              style={{ background: active.accent }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-white/80">
                    {active.pill}
                  </p>
                  <h2 className="text-[32px] font-extrabold leading-none tracking-tightest">
                    <Wordmark tool={active} big />
                  </h2>
                </div>
                <div className="flex shrink-0 gap-[8px]">
                  <button
                    type="button"
                    aria-label="Previous tool"
                    onClick={() => step(-1)}
                    className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] bg-white/20 text-white transition-colors hover:bg-white/35"
                  >
                    <i className="ti ti-chevron-left text-[18px]" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next tool"
                    onClick={() => step(1)}
                    className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] bg-white/20 text-white transition-colors hover:bg-white/35"
                  >
                    <i className="ti ti-chevron-right text-[18px]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="p-[22px]">
              <p className="mb-[7px] text-[11px] font-bold uppercase tracking-[0.06em] text-ink-3">
                The situation
              </p>
              <p className="mb-[18px] text-[15px] leading-[1.55] text-[#574f44]">
                {active.problem}
              </p>

              <p className="mb-[7px] text-[11px] font-bold uppercase tracking-[0.06em] text-ink-3">
                What it does
              </p>
              <p className="mb-[22px] text-[16px] font-medium leading-[1.55] text-ink">
                {active.solution}
              </p>

              <div className="flex items-center gap-[10px]">
                <a
                  href={`https://${active.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-[48px] flex-1 items-center justify-center gap-[7px] rounded-full text-[15px] font-bold text-white"
                  style={{ background: active.accent }}
                >
                  Open {active.name}
                  <i className="ti ti-arrow-right text-[16px]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={close}
                  className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] border border-line bg-white text-ink-2 transition-colors hover:text-ink"
                >
                  <i className="ti ti-x text-[18px]" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-[14px] text-center font-mono text-[11px] tracking-[0.04em] text-ink-3">
                {active.url}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
