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
      <div className="mb-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3">
        <span className="row-span-2 flex h-10 w-10 items-center justify-center rounded-[10px] border-[1.5px] border-navy bg-white text-navy">
          <Icon name={shelf.icon} className="h-[22px] w-[22px]" />
        </span>
        <h2 id={`h-${shelf.id}`} className="text-2xl font-bold leading-tight text-ink">
          {shelf.title}
        </h2>
        <p className="text-base text-ink-2">{shelf.sub}</p>
      </div>
      <ul className="grid grid-cols-1 gap-3 rounded-tile border-b-4 border-navy bg-[#EAF0F1] p-3 sm:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <ToolTile key={tool.slug} tool={tool} />
        ))}
      </ul>
    </section>
  );
}
