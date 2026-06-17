import { ToolSidebar } from "@/components/ToolSidebar";
import { LIVE_TOOLS, TOWN } from "@/data/tools";

export default function ToolsIndex() {
  return (
    <>
      {/* mobile: show the sidebar list as the page content */}
      <div className="flex h-full flex-col md:hidden">
        <ToolSidebar />
      </div>

      {/* desktop: welcome state in the detail panel */}
      <div className="hidden h-full flex-col items-center justify-center px-6 text-center md:flex">
        <i className="ti ti-arrow-left mb-3 text-[36px] text-ink-3/40" aria-hidden="true" />
        <p className="text-[15px] font-medium text-ink-3">
          Select a tool to learn what it does and why it exists.
        </p>
        <p className="mt-1 text-[13px] text-ink-3/70">
          {LIVE_TOOLS.length} tools live now in {TOWN}.
        </p>
      </div>
    </>
  );
}
