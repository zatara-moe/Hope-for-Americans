"use client";

import { useEffect, useRef, useState } from "react";
import type { Shelf } from "@/data/tools";
import { Icon } from "./Icon";

/**
 * One shelf menu for every screen size.
 *
 * It sits in the page under "Start here", then stays pinned to the top of the
 * screen while the visitor is reading the shelves, and lets go after the last
 * one. The shelf being read is filled in navy and marked aria-current.
 *
 * Why one bar instead of a sidebar plus chips: five choices fit in one row on
 * a computer, the websites get the full width, and phones and computers work
 * the same way, so nobody has to learn two menus.
 *
 * On a phone the row scrolls sideways; a fade on the edge shows there is more,
 * and the current shelf slides into view on its own.
 */
export function ShelfBar({ shelves }: { shelves: Shelf[] }) {
  const [current, setCurrent] = useState<string>("");
  const [stuck, setStuck] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Track the shelf in view, and whether the bar is pinned.
  useEffect(() => {
    // The current shelf is the last one whose top has passed the line just
    // under the bar. Short shelves (one website) are never skipped this way.
    let frame = 0;
    function update() {
      frame = 0;
      const line = (barRef.current?.offsetHeight ?? 60) + window.innerHeight * 0.2;
      let found = "";
      for (const s of shelves) {
        const el = document.getElementById(`shelf-${s.id}`);
        if (el && el.getBoundingClientRect().top <= line) found = s.id;
      }
      setCurrent(found);
      // Pinned = the spot where the bar started has scrolled off the top.
      setStuck((sentinelRef.current?.getBoundingClientRect().top ?? 1) < 0);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [shelves]);

  // Tell the page how tall the bar is, so jumps and keyboard focus
  // never land underneath it (see scroll-padding-top in globals.css).
  useEffect(() => {
    const el = barRef.current;
    if (!el || !("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(() => {
      document.documentElement.style.setProperty("--shelfbar-h", `${el.offsetHeight}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On a phone, slide the current chip into view without moving the page.
  useEffect(() => {
    const row = rowRef.current;
    const chip = current ? document.getElementById(`sb-${current}`) : null;
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    const target = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
  }, [current]);

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="h-px" />
      <div
        ref={barRef}
        className={`sticky top-0 z-30 -mx-[22px] px-[22px] transition-shadow ${
          stuck
            ? "border-b border-hairline bg-sand/95 shadow-card backdrop-blur-sm"
            : "bg-sand"
        }`}
      >
        <nav aria-label="Shelves" className="relative mx-auto max-w-5xl">
          <div
            ref={rowRef}
            className="no-scrollbar flex items-center gap-2 overflow-x-auto py-2 md:flex-wrap md:overflow-visible"
          >
            <span className="hidden shrink-0 pr-1 text-base font-semibold text-ink-3 md:inline">
              Jump to:
            </span>
            {shelves.map((s) => {
              const on = current === s.id;
              return (
                <a
                  id={`sb-${s.id}`}
                  key={s.id}
                  href={`#shelf-${s.id}`}
                  aria-current={on ? "location" : undefined}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border-[1.5px] px-4 text-base font-semibold ${
                    on
                      ? "border-navy bg-navy text-white"
                      : "border-edge bg-white text-navy-deep hover:border-navy hover:bg-brand-tint"
                  }`}
                >
                  <Icon name={s.icon} className="h-[18px] w-[18px] shrink-0" />
                  {s.title}
                </a>
              );
            })}
          </div>
          {/* Fade on the right edge: a quiet sign that the row scrolls on a phone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-sand to-transparent md:hidden"
          />
        </nav>
      </div>
    </>
  );
}
