import Link from "next/link";
import { ToolGrid } from "@/components/ToolGrid";
import { VoteCard } from "@/components/VoteCard";
import { TrustBar } from "@/components/TrustBar";
import { SavedShell } from "@/components/SavedShell";
import { SavedNavButton } from "@/components/SavedNavButton";
import { TOOLS, NEXT_PROJECTS, TOWN, STATE } from "@/data/tools";
import { SITE_SUMMARY } from "@/data/site";

const liveCount = TOOLS.filter((t) => t.status === "live").length;

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-sand">
      <nav className="sticky top-0 z-30 border-b border-line bg-sand/90 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-[9px]">
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy">
              <i className="ti ti-heart text-[15px] text-white" aria-hidden="true" />
            </span>
            <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink">
              Hope for Americans
            </span>
          </div>

          <div className="hidden items-center gap-[26px] md:flex">
            <a href="#open-now" className="text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink">Tools</a>
            <a href="#build-next" className="text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink">What&apos;s next</a>
            <a href="#support" className="text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink">How we work</a>
            <SavedNavButton />
            <Link href="/support" className="flex h-[38px] items-center rounded-full border-[1.5px] border-navy bg-white px-[18px] text-[14px] font-bold text-navy transition-colors hover:bg-stone">Support</Link>
          </div>

          <Link href="/support" className="flex h-[38px] items-center rounded-full border-[1.5px] border-navy bg-white px-[18px] text-[14px] font-bold text-navy md:hidden">Support</Link>
        </div>
      </nav>

      <TrustBar />

      <main className="mx-auto max-w-6xl px-[22px] pb-24 sm:px-8 sm:pb-12">
        <header className="pb-8 pt-10 sm:pb-12 sm:pt-16">
          <h1 className="mb-[14px] max-w-[16ch] text-[38px] font-extrabold leading-[1.05] tracking-tightest text-ink sm:text-[52px] lg:text-[58px]">
            We do the digging so you don&apos;t have to.
          </h1>
          <p className="max-w-[48ch] text-[16px] leading-[1.55] text-ink-2 sm:text-[18px]">
            A small team in northern Arizona that builds free things for the people who live here, the kind of things a town actually needs.
          </p>
          <p className="sr-only">
            {SITE_SUMMARY}
          </p>
        </header>

        <section id="open-now" aria-labelledby="open-now-label" className="scroll-mt-24">
          <div className="flex items-center gap-2 pb-[14px]">
            <span className="h-[7px] w-[7px] rounded-full bg-live-dot" aria-hidden="true" />
            <h2 id="open-now-label" className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
              Live now · {liveCount} tools · open or save any one
            </h2>
          </div>
          <div className="pb-[40px]">
            <ToolGrid tools={TOOLS} />
          </div>
        </section>

        <section id="build-next" aria-labelledby="build-next-label" className="scroll-mt-24">
          <div className="pb-[14px]">
            <h2 id="build-next-label" className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
              What we build next · community votes
            </h2>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-[14px] pb-[40px] sm:grid-cols-2 sm:gap-5">
            {NEXT_PROJECTS.map((project) => (<VoteCard key={project.name} project={project} />))}
          </div>
        </section>

        <section id="support" className="scroll-mt-24">
          <div className="rounded-[16px] bg-navy p-[26px] shadow-[0_4px_16px_rgba(27,42,86,0.12)] sm:p-8">
            <p className="text-[18px] font-bold leading-[1.3] tracking-tightest text-white">
              If one earns a place in your life, you can support it.
            </p>
            <p className="mt-[8px] max-w-[52ch] text-[14px] leading-[1.55] text-[#c9d1e6] sm:text-[15px]">
              Free always, private by design, and funded by the people we build for. We&apos;re stewarded by a community in {TOWN}, and your support keeps every tool free, for good.
            </p>
            <Link href="/support" className="mt-[18px] inline-flex h-[46px] items-center rounded-full border-[1.5px] border-white px-[24px] text-[15px] font-bold text-white transition-colors hover:bg-[rgba(255,255,255,0.1)]">
              Support the work
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-ink">
        <div className="mx-auto max-w-6xl px-[22px] py-[30px] pb-[110px] sm:px-8 sm:pb-[30px]">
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
