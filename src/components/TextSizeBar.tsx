"use client";

import { useEffect, useState } from "react";

const KEY = "hfa-size";
type Size = "t1" | "t2" | "t3";

const OPTIONS: { id: Size; label: string; sample: string }[] = [
  { id: "t1", label: "Standard text", sample: "text-sm" },
  { id: "t2", label: "Larger text", sample: "text-lg" },
  { id: "t3", label: "Largest text", sample: "text-2xl" },
];

/**
 * A banner under the menu with the text size control on its own row, so the
 * three "A" buttons never sit next to the menu links. The choice is saved in
 * the browser and applied to <html> before first paint (see layout.tsx).
 */
export function TextSizeBar() {
  const [size, setSize] = useState<Size>("t1");

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v === "t2" || v === "t3") setSize(v);
    } catch {
      /* no-op */
    }
  }, []);

  function choose(next: Size) {
    setSize(next);
    const root = document.documentElement;
    root.classList.remove("t2", "t3");
    if (next !== "t1") root.classList.add(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* no-op */
    }
  }

  return (
    <div className="border-b border-hairline bg-stone">
      <div
        role="group"
        aria-label="Text size"
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-[22px] py-2"
      >
        <span className="text-base font-semibold text-ink-2">Text size</span>
        <div className="flex gap-2">
          {OPTIONS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => choose(o.id)}
              aria-pressed={size === o.id}
              aria-label={o.label}
              className={`flex h-11 w-11 items-center justify-center rounded-chip border-[1.5px] font-bold ${o.sample} ${
                size === o.id
                  ? "border-navy bg-brand-tint text-navy-deep"
                  : "border-hairline bg-white text-ink hover:border-navy"
              }`}
            >
              A
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
