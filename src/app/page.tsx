import Link from "next/link";
import { LIVE_TOOLS, BUILDING_TOOLS, TOWN, STATE } from "@/data/tools";
import { SITE_NAME, SITE_SUMMARY } from "@/data/site";
import { ToolMarquee } from "@/components/ToolMarquee";

export default function Home() {
  return (
    <div className="min-h-[100dvh] bg-sand">
      {/* nav */}
      <nav className="mx-auto flex max-w-[720px] items-center justify-between px-8 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-navy text-[18px] text-sand">
            <i className="ti ti-focus-2" aria-hidden="true" />
          </span>
          <span className="font-serif text-[15px] font-medium text-navy">Hope for Americans</span>
        </Link>
        <div className="flex gap-5 text-[13px] text-ink-3">
          <Link href="/how-we-work" className="transition-colors hover:text-ink">How we work</Link>
          <Link href="/support" className="transition-colors hover:text-ink">Support</Link>
        </div>
      </nav>

      {/* hero */}
      <header className="mx-auto max-w-[560px] px-8 pb-10 pt-12 text-center">
        <h1 className="mb-4 font-serif text-[36px] font-medium leading-[1.15] text-navy sm:text-[40px]">
          Free tools for everyday life
        </h1>
        <p className="mb-2 text-[16px] leading-[1.6] text-ink-2">
          Built by a small team in {TOWN} for the people who need them.
        </p>
        <p className="mb-7 text-[14px] leading-[1.6] text-ink-3">
          Community funded and built to stay that way. Each tool exists because the straightforward version of this help is either buried under ads or locked behind a paywall.
        </p>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 rounded-full bg-navy px-8 py-3.5 text-[15px] font-medium text-sand transition-colors hover:bg-navy-deep"
        >
          Browse tools
          <i className="ti ti-arrow-right text-[16px]" aria-hidden="true" />
        </Link>
        <p className="mt-3.5 flex items-center justify-center gap-1.5 text-[13px] text-ink-3">
          <span className="h-[7px] w-[7px] rounded-full bg-live-dot" aria-hidden="true" />
          {LIVE_TOOLS.length} tools live now
        </p>
      </header>

      {/* marquee */}
      <ToolMarquee />

      {/* tool grid */}
      <section className="mx-auto max-w-[620px] px-6 pb-12 pt-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {LIVE_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group rounded-[10px] bg-stone p-4 transition-colors hover:bg-stone-2"
            >
              <div className="mb-2 flex items-center gap-2">
                <i className={`ti ti-${tool.icon} text-[18px] text-navy`} aria-hidden="true" />
                <span className="text-[14px] font-medium text-navy">
                  {tool.name}
                  {tool.wordmarkX && <sup className="text-[0.55em] text-[#ff4757]">x</sup>}
                </span>
              </div>
              <p className="text-[12.5px] leading-[1.5] text-ink-3">{tool.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* why this exists */}
      <section className="mx-auto max-w-[520px] border-t border-hairline px-8 py-10 text-center">
        <p className="mb-4 font-mono text-[13px] uppercase tracking-[1.5px] text-ink-3">
          Why this exists
        </p>
        <p className="mb-4 font-serif text-[20px] leading-[1.5] text-ink">
          A new mother searching at 3am. A family handed a diagnosis and left to figure out the rest. A town full of help that takes ten tabs to find.
        </p>
        <p className="text-[14px] leading-[1.7] text-ink-3">
          We build the version that should have been there all along. Simple, free, and designed for the people who actually use it. Funded by the community, answerable to the community.
        </p>
      </section>

      {/* trust strip */}
      <div className="mx-auto flex max-w-[620px] flex-wrap justify-center gap-x-8 gap-y-3 px-6 py-8">
        <span className="flex items-center gap-2 text-[13px] text-ink-3">
          <i className="ti ti-heart-handshake text-[16px] text-navy" aria-hidden="true" />
          Community funded
        </span>
        <span className="flex items-center gap-2 text-[13px] text-ink-3">
          <i className="ti ti-eye text-[16px] text-navy" aria-hidden="true" />
          Open and transparent
        </span>
        <span className="flex items-center gap-2 text-[13px] text-ink-3">
          <i className="ti ti-accessible text-[16px] text-navy" aria-hidden="true" />
          Designed for everyone
        </span>
        <span className="flex items-center gap-2 text-[13px] text-ink-3">
          <i className="ti ti-gift text-[16px] text-navy" aria-hidden="true" />
          Free always
        </span>
      </div>

      {/* support CTA */}
      <section className="mx-auto max-w-[480px] px-8 pb-10 pt-4 text-center">
        <p className="mb-2 font-serif text-[18px] text-ink">
          Help keep these tools free
        </p>
        <p className="mb-5 text-[13px] text-ink-3">
          Every dollar goes directly to hosting and building the next tool. Funded by the people who find them worth keeping.
        </p>
        <Link
          href="/support"
          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-navy px-7 py-3 text-[14px] font-medium text-navy transition-colors hover:bg-stone"
        >
          Support the project
          <i className="ti ti-arrow-right text-[15px]" aria-hidden="true" />
        </Link>
      </section>

      {/* footer */}
      <footer className="mx-auto max-w-[620px] border-t border-hairline px-8 py-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[13px] text-ink-3">
            Made with <span className="text-[#c4736d]">&#9829;</span> in {TOWN}
          </span>
          <div className="flex gap-5 text-[13px] text-ink-3">
            <Link href="/how-we-work" className="transition-colors hover:text-ink">How we work</Link>
            <Link href="/support" className="transition-colors hover:text-ink">Support</Link>
          </div>
        </div>
        <p className="mt-3 text-center font-mono text-[11px] text-ink-3/60">
          Hope for Americans &middot; {TOWN}, {STATE}
        </p>
      </footer>

      <p className="sr-only">{SITE_SUMMARY}</p>
    </div>
  );
}
