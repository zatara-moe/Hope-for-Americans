"use client";

import { useCallback, useEffect, useState } from "react";
import { TOOLS } from "@/data/tools";

const KEY = "hfa-saved";

function readSaved(): string[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function SavedShell() {
  const [saved, setSaved] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const refresh = useCallback(() => setSaved(readSaved()), []);

  useEffect(() => {
    refresh();
    const onChange = () => refresh();
    const onOpen = () => setOpen(true);
    window.addEventListener("hfa-saved-changed", onChange);
    window.addEventListener("storage", onChange);
    window.addEventListener("hfa-open-saved", onOpen);
    return () => {
      window.removeEventListener("hfa-saved-changed", onChange);
      window.removeEventListener("storage", onChange);
      window.removeEventListener("hfa-open-saved", onOpen);
    };
  }, [refresh]);

  // lock body scroll while the panel is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const savedTools = TOOLS.filter((t) => saved.includes(t.name));

  function remove(name: string) {
    const next = readSaved().filter((n) => n !== name);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* no-op */
    }
    setSaved(next);
    window.dispatchEvent(new CustomEvent("hfa-saved-changed"));
  }

  const tabs = [
    { label: "Home", icon: "home", action: () => scrollTo("#top") },
    {
      label: "Saved",
      icon: "bookmark",
      badge: saved.length,
      action: () => setOpen(true),
    },
    { label: "Vote", icon: "checkbox", action: () => scrollTo("#build-next") },
    { label: "Support", icon: "heart", action: () => scrollTo("#support") },
  ];

  function scrollTo(sel: string) {
    document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* slide-up saved panel */}
      {open && (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved tools"
        >
          <button
            type="button"
            aria-label="Close saved tools"
            className="absolute inset-0 bg-black/40 motion-safe:animate-[hfafade_0.2s_ease]"
            onClick={() => setOpen(false)}
          />
          <div className="relative max-h-[80vh] overflow-y-auto rounded-t-[22px] bg-sand p-[22px] pb-[34px] shadow-[0_-8px_40px_rgba(0,0,0,0.18)] motion-safe:animate-[hfaslideup_0.28s_cubic-bezier(0.25,1,0.4,1)]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-[20px] font-extrabold tracking-tightest text-ink">
                Saved
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-line bg-white text-ink-2 transition-colors hover:text-ink"
              >
                <i className="ti ti-x text-[18px]" aria-hidden="true" />
              </button>
            </div>

            {savedTools.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-[#d8d1c2] bg-white/60 px-6 py-10 text-center">
                <i
                  className="ti ti-bookmark mb-3 text-[28px] text-ink-3"
                  aria-hidden="true"
                />
                <p className="text-[15px] font-semibold text-ink">
                  Nothing saved yet
                </p>
                <p className="mx-auto mt-1 max-w-[28ch] text-[13px] leading-[1.5] text-ink-2">
                  Tap the bookmark on any tool to keep it here for later.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-[12px]">
                {savedTools.map((tool) => (
                  <li key={tool.name}>
                    <div
                      className="flex items-center gap-3 rounded-[14px] border border-[#e7e1d4] bg-white p-[14px_16px]"
                      style={{ ["--accent" as string]: tool.accent }}
                    >
                      <span
                        className="h-[10px] w-[10px] shrink-0 rounded-full"
                        style={{ background: tool.accent }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[15px] font-bold tracking-tightest text-ink">
                          {tool.wordmarkX ? (
                            <span>
                              {tool.name}
                              <sup className="align-super text-[11px] font-bold leading-none text-flag">
                                x
                              </sup>
                            </span>
                          ) : (
                            tool.name
                          )}
                        </p>
                        <p className="truncate text-[12px] text-ink-2">
                          {tool.url}
                        </p>
                      </div>
                      <a
                        href={`https://${tool.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 items-center rounded-full px-4 text-[13px] font-bold text-white"
                        style={{ background: tool.accent }}
                      >
                        Open
                      </a>
                      <button
                        type="button"
                        aria-label={`Remove ${tool.name} from saved`}
                        onClick={() => remove(tool.name)}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white text-ink-3 transition-colors hover:text-ink"
                      >
                        <i className="ti ti-x text-[16px]" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* mobile bottom bar */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-sand/95 backdrop-blur-md sm:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="mx-auto flex max-w-[440px] items-stretch justify-around">
          {tabs.map((tab) => (
            <li key={tab.label} className="flex-1">
              <button
                type="button"
                onClick={tab.action}
                className="relative flex min-h-[58px] w-full flex-col items-center justify-center gap-[3px] text-ink-2 transition-colors hover:text-brand"
              >
                {!!tab.badge && tab.badge > 0 && (
                  <span className="absolute right-[calc(50%-20px)] top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-brand px-1 text-[10px] font-extrabold text-white">
                    {tab.badge}
                  </span>
                )}
                <i className={`ti ti-${tab.icon} text-[22px]`} aria-hidden="true" />
                <span className="text-[11px] font-bold">{tab.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
