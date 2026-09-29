import type { Faq } from "@/data/tools";

/**
 * Every answer is in the page HTML, so search engines and AI tools can read
 * all of them. The browser opens and closes them with no script.
 */
export function FaqList({ items, openFirst = true }: { items: Faq[]; openFirst?: boolean }) {
  return (
    <div className="max-w-[70ch]">
      {items.map((item, i) => (
        <details key={item.q} open={openFirst && i === 0} className="group border-b border-hairline">
          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span aria-hidden="true" className="shrink-0 text-2xl leading-none text-ink-3 group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden shrink-0 text-2xl leading-none text-ink-3 group-open:inline">&minus;</span>
          </summary>
          <p className="pb-4 text-base leading-relaxed text-ink-2">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
