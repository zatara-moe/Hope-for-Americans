import { TOOLS } from "@/data/tools";
import { SiteIcon } from "./SiteIcon";

/**
 * "I know what I want." Every website as a big icon with its name under it,
 * laid out like apps on a phone, a pattern teens and grandparents both know.
 * Tapping one scrolls to that site's row below, where the full description
 * and the Open button are, so there is still one place to open each site.
 * No script: plain anchor links.
 */
/** base: "" on the home page, "/" elsewhere so links reach the home page rows. */
export function SiteGrid({ base = "" }: { base?: string }) {
  return (
    <section id="sites" aria-labelledby="sites-h" className="scroll-mt-6 pb-8">
      <h2 id="sites-h" className="text-xl font-bold text-ink">Our websites</h2>
      <p className="mb-3 mt-1 text-base text-ink-3">Know the one you want? Tap it and we will take you to its row below, where you can open it.</p>
      <ul className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-5 lg:grid-cols-10">
        {TOOLS.map((tool) => (
          <li key={tool.slug}>
            <a
              href={`${base}#site-${tool.slug}`}
              className="group flex min-h-[44px] flex-col items-center gap-2 rounded-tile p-2 text-center hover:bg-white focus-visible:bg-white"
            >
              <span className="rounded-[14px] shadow-card transition-all group-hover:-translate-y-0.5 group-hover:shadow-card-lift">
                <SiteIcon tool={tool} size={60} />
              </span>
              <span className="text-sm font-semibold leading-tight text-ink">
                {tool.name}
                {tool.wordmarkX ? "x" : ""}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
