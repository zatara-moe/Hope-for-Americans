"use client";

import Link from "next/link";

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-[22px] py-[14px]">
        <Link href="/" className="flex items-center gap-[9px]">
          <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy text-[15px] text-white">
            <i className="ti ti-focus-2" aria-hidden="true" />
          </span>
          <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink">
            Hope for Americans
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            href="/tools"
            className="rounded-full px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-stone hover:text-ink"
          >
            Tools
          </Link>
          <Link
            href="/how-we-work"
            className="rounded-full px-3 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-stone hover:text-ink"
          >
            How we work
          </Link>
          <Link
            href="/support"
            className="inline-flex h-[38px] items-center gap-[6px] rounded-full border-[1.5px] border-navy px-4 text-[14px] font-bold text-navy hover:bg-stone"
          >
            Support
          </Link>
        </div>
      </div>
    </nav>
  );
}
