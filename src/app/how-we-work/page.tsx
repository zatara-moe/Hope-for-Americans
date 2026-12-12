import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { TOWN } from "@/data/tools";
import { pageMeta } from "@/data/site";
import { LutherSeal } from "@/components/LutherSeal";

export const metadata: Metadata = pageMeta({
  title: "How we work",
  description:
    "Some things should belong to the town, not be sold to it. How Hope for Americans builds free websites for every American, whatever you need and whoever you are.",
  path: "/how-we-work",
});

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-[10px] mt-[36px] text-[1.294rem] font-bold tracking-[-0.02em] text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-[14px] text-base leading-[1.75] text-ink-2 sm:text-lg">{children}</p>
  );
}

export default function HowWeWork() {
  return (
    <div className="min-h-screen bg-sand">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] pb-24 pt-10 sm:pt-14">
        <p className="mb-[10px] text-sm font-semibold text-label">
          How we work
        </p>
        <h1 className="mb-[20px] max-w-[20ch] text-[1.882rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.353rem]">
          Some things should belong to the town, not be sold to it.
        </h1>

        <P>
          That is the whole idea. For most of history, the things a place needed most, the well, the library, the town square, the fire brigade, were not owned by anyone and were not for sale. They were held in trust for whoever lived there. Tending them was a duty, not a business.
        </P>
        <P>
          The web changed that. The websites you use every day are free to open, but they make their money by watching you and selling your attention. That is how most of the internet works now. We are trying to go back to the older way.
        </P>

        <H2>Where the idea comes from</H2>
        <P>
          The people who started this group grew up with a simple teaching: ordinary work, done well for a neighbor, is worth doing on its own, and a gift that costs the giver something and asks nothing back is what makes it a gift, not a transaction. That is the whole model here. We are not selling you anything, and we are not collecting anything to sell later.
        </P>

        <H2>The seal behind the work</H2>
        <div className="mb-[14px] flex flex-col gap-5 rounded-tile border border-gold/30 bg-tint-faith p-5 sm:flex-row sm:items-start">
          <LutherSeal size={88} title="The Luther Rose" />
          <div>
            <p className="mb-3 text-base leading-[1.75] text-ink-2 sm:text-lg">
              It is called the Luther Rose. Martin Luther drew it himself and wrote down what each part means.
            </p>
            <ul className="grid gap-2 text-base leading-relaxed text-ink-2">
              <li><span className="font-semibold text-ink">The black cross:</span> faith in Christ, who carried the cross for us.</li>
              <li><span className="font-semibold text-ink">The red heart:</span> that faith lives in the heart and keeps it alive.</li>
              <li><span className="font-semibold text-ink">The white rose:</span> faith gives joy, comfort and peace.</li>
              <li><span className="font-semibold text-ink">The blue field:</span> that joy is the start of the joy still to come.</li>
              <li><span className="font-semibold text-ink">The gold ring:</span> it never ends, and it is worth more than anything.</li>
            </ul>
          </div>
        </div>
        <P>
          You do not have to share that faith to use anything here. The seal is simply where the work comes from, and it is our way of saying we mean it.
        </P>

        <H2>What that means in practice</H2>
        <P>
          We build these tools and give them away. Open any one of them and you are already in. You are a neighbor, not a number.
        </P>
        <P>
          A town that values its well keeps the well in good repair, together. If one of these earns a place in your life, you can support it. That support keeps it here for the next person.
        </P>

        <H2>Why we start with the hardest things</H2>
        <P>
          We look for the places where the big institutions cannot help you, or will not. A new mother awake at 3 in the morning. A parent handed a diagnosis and no map. Someone who just needs to read the plain text without ten pop-ups in the way. A neighbor who does not know where to start.
        </P>
        <P>
          These are the moments where being national, being for sale, and being built to keep you scrolling all get in the way. A website that answers to the town can do what a website that answers to advertisers cannot. So that is where we begin.
        </P>

        <H2>Bringing the local economy home</H2>
        <P>
          The same idea reaches past the websites. A maker in {TOWN} should be able to serve {TOWN} without competing against the entire world&apos;s cheapest producer, subsidized by ad money. A local designer, a photographer, a shop owner, a developer, all of them do better when there is a town square to meet in that is not owned by someone in another state.
        </P>
        <P>
          So as we grow, we are rebuilding that square. A place where a neighbor can serve a neighbor, and the value stays in town.
        </P>

        <H2>Who does the building</H2>
        <P>
          Volunteers with a trade, mostly one engineer who has done most of it so far. The habits behind the work, and the websites where each one shows, are on <Link href="/who-builds-these" className="font-semibold text-navy-deep underline underline-offset-2">Who builds these</Link>.
        </P>

        <H2>Take it with you</H2>
        <P>
          Everything we make can be copied and reused. If your town wants its own version, you can have it, free. A town that runs its own websites is not a user. It is a co-owner. That is the point. The peace we are trying to give people is the older feeling: that this place is looking out for you, not at you.
        </P>

        <div className="mt-[36px] rounded-[16px] bg-navy p-[26px] sm:p-8">
          <p className="text-[1.059rem] font-bold leading-[1.3] tracking-[-0.02em] text-white">
            If one earns a place in your life, you can support it.
          </p>
          <p className="mt-[8px] max-w-[52ch] text-[0.824rem] leading-[1.55] text-[#C9DEE3] sm:text-[0.882rem]">
            Built for the neighbor, funded by the neighbor. Your support keeps every site here for the next person who needs it.
          </p>
          <Link
            href="/support"
            className="mt-[18px] inline-flex h-[46px] items-center gap-[7px] rounded-full border-[1.5px] border-white px-[24px] text-[0.882rem] font-bold text-white transition-colors hover:bg-[rgba(255,255,255,0.1)]"
          >
            Support the work
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
