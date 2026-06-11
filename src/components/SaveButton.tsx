"use client";

import { useEffect, useState } from "react";

export function SaveButton({
  toolName,
  accent,
  onCover = false,
}: {
  toolName: string;
  accent: string;
  onCover?: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const [popping, setPopping] = useState(false);
  const key = "hfa-saved";

  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      setSaved(Array.isArray(list) && list.includes(toolName));
    } catch {
      /* no-op */
    }
    const sync = () => {
      try {
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        setSaved(Array.isArray(list) && list.includes(toolName));
      } catch {
        /* no-op */
      }
    };
    window.addEventListener("hfa-saved-changed", sync);
    return () => window.removeEventListener("hfa-saved-changed", sync);
  }, [toolName]);

  function toggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    let list: string[] = [];
    try {
      list = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(list)) list = [];
    } catch {
      list = [];
    }
    const next = saved
      ? list.filter((n) => n !== toolName)
      : [...list, toolName];
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* no-op */
    }
    setSaved(!saved);
    if (!saved) {
      setPopping(true);
      setTimeout(() => setPopping(false), 440);
    }
    window.dispatchEvent(new CustomEvent("hfa-saved-changed"));
  }

  const base =
    "flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[9px] transition-colors";

  if (onCover) {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-label={saved ? `Remove ${toolName} from saved` : `Save ${toolName}`}
        aria-pressed={saved}
        className={`${base} ${
          saved ? "bg-white" : "bg-white/20 text-white hover:bg-white/30"
        } ${popping ? "motion-safe:animate-[hfapop_0.42s_cubic-bezier(0.3,1.6,0.5,1)]" : ""}`}
        style={saved ? { color: accent } : undefined}
      >
        <i
          className={`ti ${saved ? "ti-bookmark-filled" : "ti-bookmark"} text-[17px]`}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={saved ? `Remove ${toolName} from saved` : `Save ${toolName}`}
      aria-pressed={saved}
      className={`${base} border ${
        saved ? "text-white" : "border-line bg-white text-ink-3 hover:text-ink"
      } ${popping ? "motion-safe:animate-[hfapop_0.42s_cubic-bezier(0.3,1.6,0.5,1)]" : ""}`}
      style={saved ? { background: accent, borderColor: accent } : undefined}
    >
      <i
        className={`ti ${saved ? "ti-bookmark-filled" : "ti-bookmark"} text-[18px]`}
        aria-hidden="true"
      />
    </button>
  );
}
