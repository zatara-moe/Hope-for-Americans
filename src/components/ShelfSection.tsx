import type { Shelf, ShelfId } from "@/data/tools";
import { toolsOnShelf } from "@/data/tools";
import { Icon } from "./Icon";
import { ToolTile } from "./ToolTile";
import { NationalHelp } from "./NationalHelp";

/** Map each shelf to its warm tint background. */
const TINT: Record<ShelfId, string> = {
  faith: "bg-tint-faith",
  family: "bg-tint-family",
  help: "bg-tint-help",
  explore: "bg-tint-explore",
  share: "bg-tint-share",
};

export function ShelfSection({ shelf }: { shelf: Shelf }) {
  const tools = toolsOnShelf(shelf.id);
  return (
    <section
      id={`shelf-${shelf.id}`}
      aria-labelledby={`h-${shelf.id}`}
      className="scroll-mt-2"
    >
      <div className={`mb-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 rounded-tile p-4 ${TINT[shelf.id]}`}>
        <span className="row-span-2 mt-[2px] flex h-11 w-11 items-center justify-center rounded-[10px] bg-white/70 text-navy">
          <Icon name={shelf.icon} className="h-[22px] w-[22px]" />
        </span>
        <h2 id={`h-${shelf.id}`} className="text-[1.75rem] font-bold leading-tight text-ink">
          {shelf.title}
        </h2>
        <p className="text-base text-ink-2">{shelf.sub}</p>
      </div>
      <ul className="divide-y divide-hairline overflow-hidden rounded-tile border border-hairline bg-white shadow-card">
        {tools.map((tool) => (
          <ToolTile key={tool.slug} tool={tool} />
        ))}
      </ul>
      {shelf.id === "help" && <NationalHelp />}
    </section>
  );
}
