import Link from "next/link";
import { ToolSidebar } from "@/components/ToolSidebar";

export default function ToolsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden">
      {/* top bar */}
      <nav className="flex flex-none items-center gap-3 border-b border-hairline bg-canvas/95 px-5 py-3 backdrop-blur-md">
        <Link href="/" className="mr-auto flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy text-[15px] text-white">
            <i className="ti ti-focus-2" aria-hidden="true" />
          </span>
          <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink">
            Hope for Americans
          </span>
        </Link>
        <Link
          href="/how-we-work"
          className="hidden rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink-2 transition-colors hover:bg-stone sm:inline-flex"
        >
          How we work
        </Link>
        <Link
          href="/support"
          className="hidden rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink-2 transition-colors hover:bg-stone sm:inline-flex"
        >
          Support
        </Link>
      </nav>

      {/* shell: sidebar + detail */}
      <div className="flex min-h-0 flex-1">
        {/* sidebar: visible on desktop always, on mobile only at /tools (no slug) */}
        <div className="hidden w-[360px] flex-none md:flex">
          <ToolSidebar />
        </div>
        {/* mobile sidebar: rendered inline on /tools page via the page component */}
        {/* detail panel */}
        <main className="flex-1 overflow-y-auto bg-sand">
          {children}
        </main>
      </div>
    </div>
  );
}
