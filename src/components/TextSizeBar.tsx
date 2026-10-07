"use client";

import { useEffect, useState } from "react";

const SIZE_KEY = "hfa-size";
const EASY_KEY = "hfa-easy";
type Size = "t1" | "t2" | "t3";

const OPTIONS: { id: Size; label: string; sample: string }[] = [
  { id: "t1", label: "Standard text", sample: "text-sm" },
  { id: "t2", label: "Larger text", sample: "text-lg" },
  { id: "t3", label: "Largest text", sample: "text-2xl" },
];

/**
 * A banner under the menu with two controls on one row:
 *   - Three "A" buttons for text size (small / large / largest).
 *   - An "Aa+" toggle for easy reading: extra letter spacing, wider lines,
 *     and no italics: helpful for dyslexic readers and ADHD focus.
 *
 * Both choices are saved in localStorage and applied to <html> before first
 * paint so the page never jumps (see the inline script in layout.tsx).
 */
export function TextSizeBar() {
  const [size, setSize] = useState<Size>("t1");
  const [easy, setEasy] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(SIZE_KEY);
      if (v === "t2" || v === "t3") setSize(v);
      setEasy(localStorage.getItem(EASY_KEY) === "1");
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
      localStorage.setItem(SIZE_KEY, next);
    } catch {
      /* no-op */
    }
  }

  function toggleEasy() {
    const next = !easy;
    setEasy(next);
    const root = document.documentElement;
    if (next) {
      root.classList.add("easy");
    } else {
      root.classList.remove("easy");
    }
    try {
      localStorage.setItem(EASY_KEY, next ? "1" : "0");
    } catch {
      /* no-op */
    }
  }

  return (
    <div className="border-b border-hairline bg-stone">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-[22px] py-2">
        {/* Size buttons */}
        <div
          role="group"
          aria-label="Text size"
          className="flex items-center gap-2"
        >
          <span className="text-base font-semibold text-ink-2">Size</span>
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

        {/* Divider */}
        <div aria-hidden="true" className="hidden h-6 w-px bg-hairline sm:block" />

        {/* Easy reading toggle */}
        <button
          type="button"
          onClick={toggleEasy}
          aria-pressed={easy}
          aria-label={easy ? "Easy reading is on. Tap to turn it off" : "Easy reading is off. Tap to turn it on"}
          className={`inline-flex h-11 items-center gap-[6px] rounded-chip border-[1.5px] px-3 text-sm font-bold transition-colors ${
            easy
              ? "border-navy bg-brand-tint text-navy-deep"
              : "border-hairline bg-white text-ink hover:border-navy"
          }`}
        >
          <span aria-hidden="true" className="text-base">Aa</span>
          <span aria-hidden="true" className="text-[10px] font-black leading-none">+</span>
          <span className="text-sm font-semibold">
            {easy ? "Easy reading on" : "Easy reading"}
          </span>
        </button>
      </div>
    </div>
  );
}
