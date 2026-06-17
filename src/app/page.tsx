import Link from "next/link";
import { ToolGrid } from "@/components/ToolGrid";
import { SavedShell } from "@/components/SavedShell";
import { SiteNav } from "@/components/SiteNav";
import { FaqList } from "@/components/FaqList";
import { LIVE_TOOLS, BUILDING_TOOLS, TOWN, STATE } from "@/data/tools";
import { SITE_SUMMARY } from "@/data/site";

const liveCount = LIVE_TOOLS.length;
const buildingCount = BUILDING_TOOLS.length;

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-sand">
      <SiteNav />

      <main className="mx-auto max-w-3xl px-[22px] pb-24 sm:pb-12">
        <header className="pb-8 pt-10 sm:pb-12 sm:pt-14">
          <h1 className="mb-[14px] max-w-[22ch] text-[32px] font-bold leading-[1.08] tracking-tightest text-ink sm:text-[40px] lg:text-[44px]">
            The handy neighbors who build things for your town.
          </h1>
          <p className="max-w-[54ch] text-[16px] leading-[1.6] text-ink-2 sm:text-[18px]">
            A small team building the tools a town actually needs, free for the people who need them.
          </p>
          <p className="sr-only">{SITE_SUMMARY}</p>
        </header>

        <section id="open-now" aria-labelledby="open-now-label" className="scroll-mt-24">
          <div className="flex items-center gap-2 pb-[14px]">
            <span className="h-[7px] w-[7px] rounded-full bg-live-dot" aria-hidden="true" />
            <h2 id="open-now-label" className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
              Live now · {liveCount} tools · open or save any one
            </h2>
          </div>
          <div className="pb-[40px]">
            <ToolGrid tools={LIVE_TOOLS} />
          </div>
        </section>

        <section id="build-next" aria-labelledby="build-next-label" className="scroll-mt-24">
          <div className="pb-[14px]">
            <h2 id="build-next-label" className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
              What we build next · {buildingCount} in the workshop
            </h2>
          </div>
          <div className="pb-[40px]">
            <ToolGrid tools={BUILDING_TOOLS} showFilters={false} />
          </div>
        </section>

        <section id="questions" aria-labelledby="questions-label" className="scroll-mt-24">
          <div className="pb-[8px]">
            <h2 id="questions-label" className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
              Questions, answered
            </h2>
          </div>
          <div className="pb-[40px]">
            <FaqList />
          </div>
        </section>

        <section id="support" className="scroll-mt-24">
          <div className="rounded-[16px] bg-navy p-[26px] shadow-[0_4px_16px_rgba(27,42,86,0.12)] sm:p-8">
            <p className="text-[18px] font-bold leading-[1.3] tracking-tightest text-white">
              If one earns a place in your life, you can support it.
            </p>
            <p className="mt-[8px] max-w-[52ch] text-[14px] leading-[1.55] text-[#c9d1e6] sm:text-[15px]">
              We don&apos;t run on ads or sell what we learn about you. The tools are funded by the people who find them worth keeping.
            </p>
            <Link href="/how-we-work" className="mt-[18px] inline-flex h-[46px] items-center rounded-full border-[1.5px] border-white px-[24px] text-[15px] font-bold text-white transition-colors hover:bg-[rgba(255,255,255,0.1)]">
              How we work
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-ink">
        <div className="mx-auto max-w-3xl px-[22px] py-[30px] pb-[110px] sm:pb-[30px]">
          <p className="mb-[6px] text-[14px] font-semibold text-white">Built for people, by people.</p>
          <p className="mb-[16px] text-[13px] text-[#cfc8bd]">Made with <span className="text-moe-red">&#9829;</span> in {TOWN}</p>
          <div className="mb-[16px] h-px bg-[#3a3530]" />
          <span className="font-mono text-[11px] tracking-[0.04em] text-[#cfc8bd]">Hope for Americans &middot; {TOWN}, {STATE}</span>
        </div>
      </footer>

      <SavedShell />
    </div>
  );
}
