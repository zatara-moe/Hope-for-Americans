"use client";

import { LIVE_TOOLS } from "@/data/tools";

export function ToolMarquee() {
  const items = [...LIVE_TOOLS, ...LIVE_TOOLS];

  return (
    <div
      className="relative w-screen overflow-hidden"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-sand to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-sand to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-0 py-3 hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-4 motion-reduce:gap-y-1 motion-reduce:px-6">
        {items.map((tool, i) => (
          <span key={`${tool.slug}-${i}`} className="inline-flex flex-none items-center">
            <span className="mx-4 h-[3px] w-[3px] rounded-full bg-ink-3/30" />
            <i className={`ti ti-${tool.icon} mr-1.5 text-[14px] text-ink-3/40`} />
            <span className="font-mono text-[12px] font-medium tracking-[0.02em] text-ink-3/70">
              {tool.name}
              {tool.wordmarkX && (
                <sup className="text-[0.6em] text-[#ff4757]/50">x</sup>
              )}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
