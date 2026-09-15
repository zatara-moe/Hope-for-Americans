import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { TOWN, STATE } from "@/data/tools";

export const metadata: Metadata = {
  title: "How we work",
  description:
    "Some things should belong to the town, not be sold to it. How Hope for Americans builds free, community funded tools with no ads and no tracking.",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-[10px] mt-[36px] text-[22px] font-bold tracking-tightest text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-[14px] text-[16px] leading-[1.7] text-ink-2">{children}</p>
  );
}

export default function HowWeWork() {
  return (
    <div className="min-h-screen bg-sand">
      <SiteNav />

      <main className="mx-auto max-w-3xl px-[22px] pb-24 pt-10 sm:pt-14">
        <p className="mb-[10px] font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
          How we work
        </p>
        <h1 className="mb-[20px] max-w-[20ch] text-[32px] font-bold leading-[1.1] tracking-tightest text-ink sm:text-[40px]">
          Some things should belong to the town, not be sold to it.
        </h1>

        <P>
          That is the whole idea. For most of history, the things a place needed most, the well, the library, the town square, the fire brigade, were not owned by anyone and were not for sale. They were held in trust for whoever lived there. Tending them was a duty, not a business.
        </P>
        <P>
          Somewhere along the way, the web stopped working like that. The tools you use every day are free to open, but they are paid for by watching you, selling your attention, and keeping you tapping. That is the newer arrangement. We are putting the older one back.
        </P>

        <H2>What that means in practice</H2>
        <P>
          We build free tools for everyday life, and we mean free for good. No ads. No tracking. No sign-up walls. No selling what we learn about you, because there is nothing to sell. You are a neighbor, not a number.
        </P>
        <P>
          We do not make money off the people who use these tools. A town that values its well keeps the well in good repair, together. If one of these earns a place in your life, you can support it. That support keeps it free for the next person.
        </P>

        <H2>Why we start with the hardest things</H2>
        <P>
          We look for the places where the big institutions cannot help you, or will not. A new mother awake at 3 in the morning. A parent handed a diagnosis and no map. Someone who just needs to read the plain text without ten pop-ups in the way. A neighbor who does not know where to start.
        </P>
        <P>
          These are the moments where being national, being for sale, and being built to keep you scrolling all get in the way. A tool that answers to the town can do what a tool that answers to advertisers cannot. So that is where we begin.
        </P>

        <H2>Bringing the local economy home</H2>
        <P>
          The same idea reaches past the tools. A maker in {TOWN} should be able to serve {TOWN} without competing against the entire world&apos;s cheapest producer, subsidized by ad money. A local designer, a photographer, a shop owner, a developer, all of them do better when there is a town square to meet in that is not owned by someone in another state.
        </P>
        <P>
          So as we grow, we are rebuilding that square. A place where a neighbor can serve a neighbor, and the value stays in town.
        </P>

        <H2>Take it with you</H2>
        <P>
          Everything we make can be forked. If your town wants its own copy, you can have it. A town that runs its own tools is not a user. It is a co-owner. That is the point. The peace we are trying to give people is not only the quiet of no ads. It is the older feeling that this place is looking out for you.
        </P>

        <div className="mt-[36px] rounded-[16px] bg-navy p-[26px] sm:p-8">
          <p className="text-[18px] font-bold leading-[1.3] tracking-tightest text-white">
            If one earns a place in your life, you can support it.
          </p>
          <p className="mt-[8px] max-w-[52ch] text-[14px] leading-[1.55] text-[#C9DEE3] sm:text-[15px]">
            Free always, private by design, and funded by the people we build for. Your support keeps every tool free, for good.
          </p>
          <Link
            href="/support"
            className="mt-[18px] inline-flex h-[46px] items-center gap-[7px] rounded-full border-[1.5px] border-white px-[24px] text-[15px] font-bold text-white transition-colors hover:bg-[rgba(255,255,255,0.1)]"
          >
            <i className="ti ti-focus-2 text-[16px]" aria-hidden="true" />
            Support the work
          </Link>
        </div>
      </main>

      <footer className="bg-ink">
        <div className="mx-auto max-w-3xl px-[22px] py-[30px]">
          <p className="mb-[6px] text-[14px] font-semibold text-white">Built for people, by people.</p>
          <p className="mb-[16px] text-[13px] text-[#B9C6C9]">Made with <span className="text-moe-red">&#9829;</span> in {TOWN}</p>
          <div className="mb-[16px] h-px bg-[#2A3E44]" />
          <span className="font-mono text-[11px] tracking-[0.04em] text-[#B9C6C9]">Hope for Americans &middot; {TOWN}, {STATE}</span>
          <p className="mt-[10px] font-mono text-[11px] tracking-[0.04em] text-[#7A8C91]">A Sherwood Digital program</p>
        </div>
      </footer>
    </div>
  );
}
