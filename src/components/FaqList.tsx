"use client";

import { useState } from "react";
import { FAQ } from "@/data/tools";

export function FaqList() {
  const [open, setOpen] = useState<number>(0);

  return (
    <div>
      {FAQ.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-hairline">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-[14px] py-[18px] text-left text-[16px] font-medium text-ink transition-colors hover:text-navy"
            >
              <span>{item.q}</span>
              <i
                className={`ti ti-chevron-down shrink-0 text-[20px] text-ink-3 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <p className="pb-[18px] text-[15px] leading-[1.6] text-ink-2">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
