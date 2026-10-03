"use client";

import { useEffect, useState } from "react";
import type { Shelf } from "@/data/tools";
import { Icon } from "./Icon";

/**
 * A thin horizontal strip of shelf names that sticks to the top of the screen
 * on mobile (< lg). Uses IntersectionObserver to highlight the shelf currently
 * in view, matching the desktop ShelfIndex behaviour. Only renders after
 * scrolling past the #shelves anchor so it does not cover the hero/doors.
 */
export function MobileShelfBar({ shelves }: { shelves: Shelf[] }) {
  const [current, setCurrent] = useState<string>(shelves[0]?.id ?? "");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    /* Track which shelf is in view */
    const shelfIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id.replace("shelf-", ""));
        });
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    shelves.forEach((s) => {
      const el = document.getElementById(`shelf-${s.id}`);
      if (el) shelfIO.observe(el);
    });

    /* Show the bar once #shelves leaves the viewport top */
    const gateEl = document.getElementById("shelves");
    let gateIO: IntersectionObserver | undefined;
    if (gateEl) {
      gateIO = new IntersectionObserver(
        ([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0),
        { threshold: 0 },
      );
      gateIO.observe(gateEl);
    }

    return () => {
      shelfIO.disconnect();
      gateIO?.disconnect();
    };
  }, [shelves]);

  /* Auto-scroll the active chip into view */
  useEffect(() => {
    const el = document.getElementById(`msb-${current}`);
    el?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [current]);

  return (
    <nav
      aria-label="Jump to shelf"
      style={{ maxHeight: visible ? "60px" : "0px" }}
      className="sticky top-0 z-30 overflow-hidden border-b border-hairline bg-canvas/95 backdrop-blur-sm transition-[max-height] duration-200 lg:hidden"
    >
      <div className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-2">
        {shelves.map((s) => {
          const on = current === s.id;
          return (
            <a
              id={`msb-${s.id}`}
              key={s.id}
              href={`#shelf-${s.id}`}
              aria-current={on ? "true" : undefined}
              className={`flex shrink-0 items-center gap-[6px] rounded-full px-3 py-[6px] text-sm font-semibold ${
                on
                  ? "bg-navy text-white"
                  : "bg-stone text-ink-2 active:bg-brand-tint"
              }`}
            >
              <Icon name={s.icon} className="h-4 w-4" />
              {s.title}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
