import { getTool } from "@/data/tools";
import { Icon } from "./Icon";
import { Wordmark } from "./Wordmark";

/**
 * "Faith that grows with you". Three doors into the same story, one per age,
 * in the order a person grows through them. Borrowed from two places:
 * FablePixels hands its kids to Luther's World when they outgrow it, and
 * Luther's World cards say who they are for before they say what they are.
 *
 * Each card is one link (the whole card is the target), numbered so the order
 * is obvious without reading, and colored with the site it opens.
 */
const STEPS = [
  {
    slug: "fable-pixels",
    age: "Ages 4 to 12",
    line: "Bible stories kids step inside. They choose what they would do, then see what really happened. Read aloud.",
    dot: "bg-[#FFBA4A] text-ink",
  },
  {
    slug: "luthers-world",
    age: "Ages 12 and up",
    line: "Short lessons, puzzles and stamps to collect. For confirmation, or for starting fresh.",
    dot: "bg-[#5B2A54] text-white",
  },
  {
    slug: "digital-lutheran-church",
    age: "Grown-ups",
    line: "A short prayer and the day's readings. Five minutes is enough to start.",
    dot: "bg-navy text-white",
  },
] as const;

export function FaithLadder() {
  const scripture = getTool("free-scripture");
  return (
    <section aria-labelledby="ladder-h" className="pb-10">
      <h2 id="ladder-h" className="text-2xl font-bold leading-tight text-ink sm:text-[1.75rem]">
        Faith that grows with you
      </h2>
      <p className="mt-1 max-w-[56ch] text-base leading-relaxed text-ink-2">
        A four-year-old and a forty-year-old need different doors into the same story. Start at the one that fits today, and move up whenever you are ready.
      </p>

      <div className="relative mt-5">
        {/* the line that joins the steps, desktop only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[16%] right-[16%] top-[38px] hidden h-[2px] bg-hairline sm:block"
        />
      <ol className="relative grid gap-3 sm:grid-cols-3 sm:gap-4">
        {STEPS.map((s, i) => {
          const tool = getTool(s.slug);
          if (!tool) return null;
          return (
            <li key={s.slug} className="relative">
              <a
                href={`https://${tool.url}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-tile border border-hairline bg-white p-5 shadow-card transition-shadow hover:shadow-card-lift focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-navy"
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-base font-bold ${s.dot}`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold text-gold-ink">{s.age}</span>
                </span>
                <span className="mt-3 block text-xl font-bold leading-tight text-ink">
                  <Wordmark tool={tool} />
                </span>
                <span className="mt-1 block flex-1 text-base leading-relaxed text-ink-2">{s.line}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-base font-semibold text-navy-deep group-hover:underline group-hover:underline-offset-2">
                  Open <Wordmark tool={tool} />
                  <Icon name="arrow" className="h-4 w-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      </div>

      {scripture && (
        <p className="mt-4 text-base text-ink-2">
          Underneath all three: the whole Bible, open to anyone, on{" "}
          <a
            href={`https://${scripture.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-navy-deep underline underline-offset-2"
          >
            {scripture.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          .
        </p>
      )}
    </section>
  );
}
