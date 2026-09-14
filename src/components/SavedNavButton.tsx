"use client";

import { useEffect, useState } from "react";

const KEY = "hfa-saved";

export function SavedNavButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const read = () => {
      try {
        const list = JSON.parse(localStorage.getItem(KEY) || "[]");
        setCount(Array.isArray(list) ? list.length : 0);
      } catch {
        setCount(0);
      }
    };
    read();
    window.addEventListener("hfa-saved-changed", read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener("hfa-saved-changed", read);
      window.removeEventListener("storage", read);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("hfa-open-saved"))}
      className="flex items-center gap-[6px] text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink"
    >
      <i className="ti ti-bookmark text-[17px]" aria-hidden="true" />
      Saved
      {count > 0 && (
        <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-extrabold text-white">
          {count}
        </span>
      )}
    </button>
  );
}
