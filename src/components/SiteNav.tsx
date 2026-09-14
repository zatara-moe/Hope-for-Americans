"use client";

import { useState } from "react";
import Link from "next/link";
import { SavedNavButton } from "./SavedNavButton";

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-hairline bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between px-[22px] py-[14px]">
        <Link href="/" className="flex items-center gap-[9px]">
          <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy">
            <svg width="14" height="16" viewBox="0 0 20 22" aria-hidden="true">
              <path d="M10 1L1 8h3l-3 5h4l-3 5h6v3h4v-3h6l-3-5h4l-3-5h3L10 1z" fill="#ffffff" />
            </svg>
          </span>
          <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink">
            Hope for Americans
          </span>
        </Link>

        {/* hamburger, shown under 768px via the md: breakpoint */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
          className="rounded-[8px] p-2 text-ink-2 hover:bg-stone md:hidden"
        >
          <i className={`ti ${open ? "ti-x" : "ti-menu-2"} text-[22px]`} aria-hidden="true" />
        </button>

        {/* links: inline row on desktop, stacked panel on mobile */}
        <ul
          className={`${
            open ? "flex" : "hidden"
          } mt-3 w-full flex-col items-stretch gap-[2px] rounded-[10px] border border-hairline bg-sand p-[10px] md:mt-0 md:flex md:w-auto md:flex-row md:items-center md:gap-[6px] md:rounded-none md:border-0 md:bg-transparent md:p-0`}
        >
          <li>
            <a href="#open-now" onClick={() => setOpen(false)} className="block rounded-[6px] px-3 py-2 text-[14px] font-medium text-ink-2 hover:bg-stone hover:text-ink">
              Tools
            </a>
          </li>
          <li>
            <a href="#build-next" onClick={() => setOpen(false)} className="block rounded-[6px] px-3 py-2 text-[14px] font-medium text-ink-2 hover:bg-stone hover:text-ink">
              What&apos;s next
            </a>
          </li>
          <li>
            <a href="#questions" onClick={() => setOpen(false)} className="block rounded-[6px] px-3 py-2 text-[14px] font-medium text-ink-2 hover:bg-stone hover:text-ink">
              Questions
            </a>
          </li>
          <li className="md:ml-1">
            <SavedNavButton />
          </li>
          <li>
            <Link
              href="/how-we-work"
              onClick={() => setOpen(false)}
              className="mt-1 flex h-[38px] items-center justify-center gap-[6px] rounded-full border-[1.5px] border-navy bg-white px-[16px] text-[14px] font-bold text-navy hover:bg-stone md:mt-0"
            >
              <i className="ti ti-focus-2 text-[15px]" aria-hidden="true" />
              Support
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
