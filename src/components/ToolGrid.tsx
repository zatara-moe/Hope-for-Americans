"use client";

import { useEffect, useState, useCallback } from "react";
import type { Tool, ToolCategory } from "@/data/tools";
import { CATEGORIES } from "@/data/tools";
import { ToolCard } from "./ToolCard";

// Unified with SavedNavButton: both read/write the same key and listen for the
// same event, so the nav counter and the card bookmarks stay in sync.
const SAVE_KEY = "hfa-saved";

function Wordmark({ tool }: { tool: Tool }) {
  if (tool.wordmarkX) {
    return (
      <>
        {tool.name}
        <sup className="ml-[1px] align-super text-[0.6em] font-bold text-white/80">x</sup>
      </>
    );
  }
  return <>{tool.name}</>;
}

export function ToolGrid({
  tools,
  showFilters = true,
}: {
  tools: Tool[];
  showFilters?: boolean;
}) {
  const [saved, setSaved] = useState<string[]>([]);
  const [detailIdx, setDetailIdx] = useState<number | null>(null);
  const [filter, setFilter] = useState<ToolCategory | "all">("all");

  const shownTools =
    filter === "all" ? tools : tools.filter((t) => t.category === filter);

  // load saved set once on mount (client only)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    // keep in sync if another component changes the set
    const sync = () => {
      try {
        const raw = window.localStorage.getItem(SAVE_KEY);
        setSaved(raw ? JSON.parse(raw) : []);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("hfa-saved-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("hfa-saved-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleSave = useCallback((name: string) => {
    setSaved((prev) => {
      const next = prev.includes(name)
        ? prev.filter((n) => n !== name)
        : [...prev, name];
      try {
        window.localStorage.setItem(SAVE_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent("hfa-saved-changed"));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const openDetail = useCallback(
    (tool: Tool) => setDetailIdx(tools.findIndex((t) => t.url === tool.url)),
    [tools]
  );
  const closeDetail = useCallback(() => setDetailIdx(null), []);
  const navDetail = useCallback(
    (dir: number) =>
      setDetailIdx((i) =>
        i === null ? i : (i + dir + tools.length) % tools.length
      ),
    [tools.length]
  );

  useEffect(() => {
    document.body.style.overflow = detailIdx !== null ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (detailIdx === null) return;
      if (e.key === "Escape") closeDetail();
      if (e.key === "ArrowRight") navDetail(1);
      if (e.key === "ArrowLeft") navDetail(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [detailIdx, closeDetail, navDetail]);

  const active = detailIdx === null ? null : tools[detailIdx];

  return (
    <>
      {showFilters && (
        <div className="mb-[18px] flex flex-wrap gap-[8px]" role="group" aria-label="Filter tools by theme">
        {(() => {
          const counts = (id: ToolCategory) =>
            tools.filter((t) => t.category === id).length;
          const allActive = filter === "all";
          return (
            <>
              <button
                type="button"
                onClick={() => setFilter("all")}
                aria-pressed={allActive}
                className={`inline-flex items-center gap-[7px] rounded-full border px-[15px] py-[8px] text-[14px] font-medium transition-colors ${
                  allActive
                    ? "border-navy bg-navy text-white"
                    : "border-hairline bg-white text-ink-2 hover:border-stone-2 hover:bg-stone"
                }`}
              >
                All tools
                <span
                  className={`rounded-full px-[7px] py-[1px] text-[12px] ${
                    allActive ? "bg-white/20 text-white" : "bg-stone text-ink-3"
                  }`}
                >
                  {tools.length}
                </span>
              </button>
              {CATEGORIES.filter((c) => counts(c.id) > 0).map((c) => {
                const on = filter === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-[7px] rounded-full border px-[15px] py-[8px] text-[14px] font-medium transition-colors ${
                      on
                        ? "border-navy bg-navy text-white"
                        : "border-hairline bg-white text-ink-2 hover:border-stone-2 hover:bg-stone"
                    }`}
                  >
                    {c.label}
                    <span
                      className={`rounded-full px-[7px] py-[1px] text-[12px] ${
                        on ? "bg-white/20 text-white" : "bg-stone text-ink-3"
                      }`}
                    >
                      {counts(c.id)}
                    </span>
                  </button>
                );
              })}
            </>
          );
        })()}
        </div>
      )}

      <div className="grid grid-cols-1 gap-[14px] lg:grid-cols-2">
        {shownTools.map((tool) => (
          <ToolCard
            key={tool.url}
            tool={tool}
            saved={saved.includes(tool.name)}
            onToggleSave={toggleSave}
            onOpenDetail={openDetail}
          />
        ))}
      </div>
      {shownTools.length === 0 && (
        <p className="py-[18px] text-[14px] text-ink-3">No tools in this theme yet.</p>
      )}

      {active && detailIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${active.name} details`}
        >
          <button
            type="button"
            aria-label="Close"
            onClick={closeDetail}
            className="absolute inset-0 bg-black/50 motion-safe:animate-hfafade"
          />
          <div
            className="relative max-h-[88vh] w-full overflow-y-auto rounded-t-[18px] bg-canvas motion-safe:animate-hfaslideup sm:max-w-[460px] sm:rounded-[18px] sm:motion-safe:animate-hfapop"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <div className="bg-navy px-6 pt-[26px] pb-6 text-white">
              <div className="mb-[10px] flex items-center justify-between">
                <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-white/75">
                  {active.audience}
                </span>
                <span className="font-mono text-[11px] text-white/60">
                  {detailIdx + 1} / {tools.length}
                </span>
              </div>
              <h2 className="text-[30px] font-bold leading-none tracking-[-0.64px]">
                <Wordmark tool={active} />
              </h2>
            </div>

            <div className="px-6 py-6">
              <p className="mb-[6px] text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3">
                The moment
              </p>
              <p className="mb-[18px] text-[15px] leading-[1.6] tracking-[-0.2px] text-ink-2">
                {active.moment}
              </p>

              <p className="mb-[6px] text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3">
                What it does
              </p>
              <p className="mb-[18px] text-[16px] font-medium leading-[1.6] tracking-[-0.2px] text-ink">
                {active.solution}
              </p>

              {active.why && (
                <div className="mb-6 rounded-[12px] border-l-[3px] border-navy bg-stone px-[15px] py-[13px]">
                  <p className="mb-[4px] text-[11px] font-semibold uppercase tracking-[0.08em] text-navy">
                    Why no one else does this
                  </p>
                  <p className="text-[14px] leading-[1.55] tracking-[-0.2px] text-ink-2">
                    {active.why}
                  </p>
                </div>
              )}

              {active.fieldNote && (
                <div className="mb-6">
                  <p className="mb-[8px] flex items-center gap-[6px] text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3">
                    <i className="ti ti-notes text-[14px]" aria-hidden="true" />
                    Why we built this
                  </p>
                  <p className="text-[14px] leading-[1.65] tracking-[-0.2px] text-ink-2">
                    {active.fieldNote}
                  </p>
                  {active.evidence && (
                    <div className="mt-[12px] rounded-[10px] border border-hairline bg-white px-[14px] py-[11px]">
                      <p className="text-[13px] font-medium leading-[1.5] tracking-[-0.2px] text-ink">
                        {active.evidence.stat}
                      </p>
                      {active.evidence.sourceUrl ? (
                        <a
                          href={active.evidence.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-[3px] inline-flex items-center gap-[4px] text-[12px] text-navy underline-offset-2 hover:underline"
                        >
                          {active.evidence.source}
                          <i className="ti ti-external-link text-[12px]" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-[3px] text-[12px] text-ink-3">
                          {active.evidence.source}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-[8px]">
                {active.status === "live" ? (
                  <a
                    href={`https://${active.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-[48px] flex-1 items-center justify-center gap-[7px] rounded-full bg-navy text-[15px] font-medium text-white transition-colors hover:bg-navy-deep"
                  >
                    Open {active.name}
                    <i className="ti ti-arrow-up-right text-[16px]" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="flex h-[48px] flex-1 items-center justify-center gap-[7px] rounded-full bg-stone text-[15px] font-medium text-ink-3">
                    <i className="ti ti-progress text-[16px]" aria-hidden="true" />
                    {active.buildNote ?? "In build"}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => navDetail(-1)}
                  aria-label="Previous tool"
                  className="flex h-[48px] w-[48px] items-center justify-center rounded-[10px] border border-hairline bg-white text-ink-2 transition-colors hover:border-stone-2 hover:text-ink"
                >
                  <i className="ti ti-chevron-left text-[20px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => navDetail(1)}
                  aria-label="Next tool"
                  className="flex h-[48px] w-[48px] items-center justify-center rounded-[10px] border border-hairline bg-white text-ink-2 transition-colors hover:border-stone-2 hover:text-ink"
                >
                  <i className="ti ti-chevron-right text-[20px]" aria-hidden="true" />
                </button>
              </div>

              <p className="mt-[14px] text-center text-[11px] tracking-[-0.14px] text-ink-3">
                {active.url}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
