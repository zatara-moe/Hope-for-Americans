"use client";

import { useEffect, useState } from "react";
import type { Shelf } from "@/data/tools";
import { Icon } from "./Icon";

/**
 * Desktop-only list of shelves that stays beside the page and marks the one
 * you are reading. Phones do not get it: five shelves are short enough to
 * scroll, and one navigation system per screen is easier to hold in mind.
 */
export function ShelfIndex({ shelves }: { shelves: Shelf[] }) {
  const [current, setCurrent] = useState<string>(shelves[0]?.id ?? "");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id.replace("shelf-", ""));
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    shelves.forEach((s) => {
      const el = document.getElementById(`shelf-${s.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [shelves]);

  return (
    <nav aria-label="Shelves" className="sticky top-4 hidden flex-col gap-[2px] lg:flex">
      <p className="px-3 pb-2 font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-3">
        Shelves
      </p>
      {shelves.map((s) => {
        const on = current === s.id;
        return (
          <a
            key={s.id}
            href={`#shelf-${s.id}`}
            aria-current={on ? "true" : undefined}
            className={`flex min-h-[44px] items-center gap-[10px] rounded-chip border-l-[3px] px-3 text-base ${
              on
                ? "border-navy bg-stone font-bold text-ink"
                : "border-transparent font-medium text-ink-2 hover:bg-stone"
            }`}
          >
            <Icon name={s.icon} className="h-[18px] w-[18px] shrink-0 text-navy" />
            {s.title}
          </a>
        );
      })}
    </nav>
  );
}
