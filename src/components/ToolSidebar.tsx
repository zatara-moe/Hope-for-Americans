"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TOOLS, CATEGORIES, type ToolCategory } from "@/data/tools";

function catVar(id: ToolCategory) {
  return { color: `var(--cat-${id})`, soft: `var(--cat-${id}-soft)` };
}

export function ToolSidebar() {
  const pathname = usePathname();
  const activeSlug = pathname.startsWith("/tools/")
    ? pathname.replace("/tools/", "").replace(/\/$/, "")
    : null;

  const grouped = CATEGORIES.map((cat) => ({
    ...cat,
    tools: TOOLS.filter((t) => t.category === cat.id),
  })).filter((g) => g.tools.length > 0);

  return (
    <aside className="flex h-full flex-col overflow-hidden border-r border-hairline bg-canvas">
      <div className="flex-none border-b border-hairline px-4 py-3">
        <div className="flex h-10 items-center rounded-xl border border-hairline bg-stone px-3.5 text-[14px] text-ink-3">
          <i className="ti ti-search mr-2.5 text-[16px]" aria-hidden="true" />
          Search tools...
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto" aria-label="Tool directory">
        {grouped.map((group) => {
          const cv = catVar(group.id);
          return (
            <div key={group.id} className="border-b border-hairline">
              <div className="flex items-center gap-2 px-4 pb-1.5 pt-3">
                <span className="h-2 w-2 rounded-full" style={{ background: cv.color }} aria-hidden="true" />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-ink-3">
                  {group.label}
                </span>
                <span className="ml-auto rounded-full bg-stone px-[7px] py-[1px] font-mono text-[10px] text-ink-3">
                  {group.tools.length}
                </span>
              </div>
              {group.tools.map((tool) => {
                const active = activeSlug === tool.slug;
                const building = tool.status === "building";
                return (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className={`flex items-center gap-3 border-l-[3px] px-4 py-2.5 transition-colors ${
                      active
                        ? "border-l-navy bg-stone"
                        : "border-l-transparent hover:bg-stone"
                    } ${building ? "opacity-55" : ""}`}
                  >
                    <span
                      className={`flex h-10 w-10 flex-none items-center justify-center rounded-xl text-[19px] ${
                        active ? "bg-navy text-white" : building ? "border-[1.5px] border-dashed border-hairline bg-transparent" : ""
                      }`}
                      style={!active && !building ? { background: cv.soft, color: cv.color } : building && !active ? { color: cv.color } : undefined}
                      aria-hidden="true"
                    >
                      <i className={`ti ti-${tool.icon}`} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] font-semibold tracking-[-0.01em]">
                        {tool.name}
                        {tool.wordmarkX && <sup className="text-[0.55em] text-[#ff4757]">x</sup>}
                      </p>
                      <p className="truncate text-[12px] text-ink-3">
                        {tool.description.length > 50 ? tool.description.slice(0, 50).trim() + "..." : tool.description}
                      </p>
                    </div>
                    {tool.status === "live" && !building && (
                      <span className="h-1.5 w-1.5 flex-none rounded-full bg-live-dot" aria-hidden="true" />
                    )}
                    <i className="ti ti-chevron-right flex-none text-[16px] text-hairline" aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          );
        })}
        <div className="px-4 py-5 text-center">
          <p className="mx-auto max-w-[28ch] text-[12px] leading-[1.5] text-ink-3">
            Community funded. Built by a small team in Flagstaff, for the people who live here.
          </p>
          <Link
            href="/support"
            className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy"
          >
            <i className="ti ti-heart text-[14px]" aria-hidden="true" />
            Support our work
          </Link>
        </div>
      </nav>
    </aside>
  );
}
