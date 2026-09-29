import type { Shelf } from "@/data/tools";
import { toolsOnShelf } from "@/data/tools";
import { Icon } from "./Icon";
import { ToolTile } from "./ToolTile";

export function ShelfSection({ shelf }: { shelf: Shelf }) {
  const tools = toolsOnShelf(shelf.id);
  return (
    <section
      id={`shelf-${shelf.id}`}
      aria-labelledby={`h-${shelf.id}`}
      className="scroll-mt-6"
    >
      <div className="mb-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3">
        <span className="row-span-2 flex h-11 w-11 items-center justify-center rounded-[10px] bg-brand-tint text-navy">
          <Icon name={shelf.icon} className="h-[22px] w-[22px]" />
        </span>
        <h2 id={`h-${shelf.id}`} className="text-[1.75rem] font-bold leading-tight text-ink">
          {shelf.title}
        </h2>
        <p className="text-base text-ink-2">{shelf.sub}</p>
      </div>
      <ul className="divide-y divide-hairline overflow-hidden rounded-tile border border-hairline bg-white">
        {tools.map((tool) => (
          <ToolTile key={tool.slug} tool={tool} />
        ))}
      </ul>
    </section>
  );
}
