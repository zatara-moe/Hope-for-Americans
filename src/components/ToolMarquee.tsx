"use client";

import { LIVE_TOOLS } from "@/data/tools";

export function ToolMarquee() {
  // Double the list so the loop is seamless
  const items = [...LIVE_TOOLS, ...LIVE_TOOLS];

  return (
    <div
      className="relative w-screen overflow-hidden"
      aria-hidden="true"
    >
      {/* fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-sand to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-sand to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-8 py-4 hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:w-auto motion-reduce:gap-4 motion-reduce:px-6">
        {items.map((tool, i) => (
          <span
            key={`${tool.slug}-${i}`}
            className="inline-flex flex-none items-center gap-2 rounded-full border border-hairline bg-canvas px-4 py-2 text-[13px] font-medium text-ink-3"
          >
            <i className={`ti ti-${tool.icon} text-[16px] text-navy/50`} />
            {tool.name}
            {tool.wordmarkX && (
              <sup className="text-[0.6em] text-[#ff4757]">x</sup>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
