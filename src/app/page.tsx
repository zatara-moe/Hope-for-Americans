import Link from "next/link";
import { LIVE_TOOLS, TOWN } from "@/data/tools";
import { SITE_NAME, SITE_SUMMARY } from "@/data/site";
import { ToolMarquee } from "@/components/ToolMarquee";

export default function Home() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-sand px-6 py-10 text-center">
      <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-[16px] bg-navy text-[28px] text-white">
        <i className="ti ti-focus-2" aria-hidden="true" />
      </span>
      <h1 className="mb-4 max-w-[14ch] text-[36px] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink sm:text-[48px]">
        {SITE_NAME}
      </h1>
      <p className="mb-2 max-w-[38ch] text-[17px] leading-[1.6] text-ink-2">
        Free tools for everyday life, built by a small team in {TOWN} for the people who need them.
      </p>
      <p className="mb-8 max-w-[42ch] text-[14px] leading-[1.6] text-ink-3">
        Community funded and built to stay that way. Each tool exists because the straightforward way to get this help is either buried under ads or locked behind a paywall.
      </p>
      <Link
        href="/tools"
        className="inline-flex h-[54px] items-center gap-2 rounded-full bg-navy px-8 text-[17px] font-semibold text-white transition-colors hover:bg-navy-deep"
      >
        Browse tools
        <i className="ti ti-arrow-right text-[20px]" aria-hidden="true" />
      </Link>
      <p className="mt-3.5 flex items-center gap-1.5 font-mono text-[12px] text-ink-3">
        <span className="h-[7px] w-[7px] rounded-full bg-live-dot" aria-hidden="true" />
        {LIVE_TOOLS.length} tools live now
      </p>
      <div className="mt-8 w-full">
        <ToolMarquee />
      </div>
      <div className="mt-6 flex gap-4">
        <Link href="/how-we-work" className="text-[14px] font-medium text-ink-3 transition-colors hover:text-ink">
          How we work
        </Link>
        <Link href="/support" className="text-[14px] font-medium text-ink-3 transition-colors hover:text-ink">
          Support
        </Link>
      </div>
      <p className="mt-auto pt-10 text-[13px] text-ink-3">
        Made with <span className="text-[#ff4757]">&#9829;</span> in {TOWN}
      </p>
      <p className="sr-only">{SITE_SUMMARY}</p>
    </div>
  );
}
