import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { SiteIcon } from "@/components/SiteIcon";
import { Icon } from "@/components/Icon";
import { TOOLS, TOWN, STATE } from "@/data/tools";
import { pageMeta, DEVELOPER } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Who builds these",
  description:
    "The people behind the free websites, and how they work: start from a real person's sentence, check every number, and give it away.",
  path: "/who-builds-these",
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

/** `slug` links a hub website; `external` links the team itself (Sherwood Digital is credited, not listed). */
const HABITS: { title: string; from: string; text: string; shows: { slug?: string; external?: boolean; line: string }[] }[] = [
  {
    title: "Read what's underneath",
    from: "Learned on drill sites",
    text: "One thin tube of soil has to speak for a whole hillside. So before trusting a number, ask who got counted and who got missed.",
    shows: [{ slug: "numbers-world", line: "Every step of the math is on screen, so you can check it yourself." }],
  },
  {
    title: "Do the job before you teach it",
    from: "Learned running an agency",
    text: "Never hand off a job you haven't done yourself. Do it, write the steps down, then let go.",
    shows: [{ external: true, line: "The same publishing steps, now offered free to congregations, and the team that develops these sites." }],
  },
  {
    title: "Watch the handoff, not the people",
    from: "Learned fixing operations",
    text: "Every team did its job and work still went missing. The problem lives in the space between people.",
    shows: [{ slug: "free-constitution", line: "A build that fails loudly on a single broken link, so nothing ships half-connected." }],
  },
  {
    title: "Start from the person, not the product",
    from: "Learned here",
    text: "Every site opens with a sentence a real person would say, like \"We just got a diagnosis,\" and gives one next step.",
    shows: [
      { slug: "moex", line: "Four starting sentences, four paths." },
      { slug: "mama-shepherd", line: "\"I'm expecting.\" \"My baby is here, and I have a question.\" \"I'm having a hard time.\"" },
    ],
  },
];

const THREADS = [
  { title: "Numbers you can check", text: "Every number names who counted it and when. Where there is math, every step is shown." },
  { title: "Built so it can't quietly break", text: "Content lives in plain files checked against one set of rules on every build. No database to lose, no form that can take a site down." },
  { title: "Usable at 3 a.m.", text: "Big text, calm pages, nothing to sign up for, and nothing that leaves your device. Most of the sites also speak Spanish." },
];

export default function WhoBuildsThese() {
  const bySlug = (slug: string) => TOOLS.find((t) => t.slug === slug)!;
  const withScreens = TOOLS.filter((t) => t.screens?.length);

  return (
    <div className="min-h-screen bg-sand">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] pb-24 pt-10 sm:pt-14">
        <p className="mb-[10px] text-sm font-semibold text-label">Who builds these</p>
        <h1 className="mb-[20px] max-w-[22ch] text-[1.882rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.353rem]">
          Neighbors in {TOWN}, {STATE}, giving away what they know how to make.
        </h1>
        <P>
          Nobody here is paid. The websites are built by volunteers who already have a trade, and who decided that some of what they make should belong to the town instead of being sold to it. One person has done most of the building so far.
        </P>

        {/* David */}
        <div className="mt-[28px] flex flex-col gap-5 rounded-tile border border-hairline bg-white p-5 shadow-card sm:flex-row sm:items-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/people/david-zatara.jpg"
            alt="David Zatara"
            width={240}
            height={300}
            className="h-auto w-full max-w-[200px] flex-none rounded-[12px] object-cover grayscale sm:w-[180px]"
          />
          <div>
            <p className="text-[1.294rem] font-bold tracking-[-0.02em] text-ink">David Zatara</p>
            <p className="mb-3 text-sm font-semibold text-label">Engineer · Data scientist · Product designer</p>
            <p className="mb-3 text-base leading-[1.7] text-ink-2">
              David began on drill sites in Southern California as a geotechnical engineer, ran a marketing agency for eleven years, worked on UNICEF&rsquo;s global marketing campaigns for World Water Week, climate change and clean water, and fixed how work moved between teams at a telecom company. Since 2024 he has created the websites in this library with the volunteers here, each one started by a question a neighbor asked.
            </p>
            <a
              href="https://davidzatara.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-navy-deep underline underline-offset-2"
            >
              His story, and the case studies <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <H2>How the work gets done</H2>
        <P>Four habits, each learned on a job before this one. Each one now shows in a website you can open.</P>
        <ol className="grid gap-[14px]">
          {HABITS.map((h, i) => (
            <li key={h.title} className="rounded-tile border border-hairline bg-white p-5 shadow-card">
              <p className="text-sm font-semibold text-label">{i + 1} · {h.from}</p>
              <p className="mt-1 text-[1.118rem] font-bold tracking-[-0.01em] text-ink">{h.title}</p>
              <p className="mt-2 text-base leading-[1.7] text-ink-2">{h.text}</p>
              <ul className="mt-3 grid gap-2">
                {h.shows.map((s) => {
                  if (s.external) {
                    return (
                      <li key={DEVELOPER.url}>
                        <a
                          href={DEVELOPER.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start gap-3 rounded-[10px] bg-stone px-3 py-[10px] text-ink hover:bg-brand-tint"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={DEVELOPER.icon} alt="" width={36} height={36} className="shrink-0 rounded-[8px]" />
                          <span className="min-w-0">
                            <span className="block font-semibold">{DEVELOPER.name}<span className="sr-only"> (opens in a new tab)</span></span>
                            <span className="block text-sm leading-snug text-ink-2">{s.line}</span>
                          </span>
                        </a>
                      </li>
                    );
                  }
                  const t = bySlug(s.slug!);
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/tools/${t.slug}`}
                        className="flex items-start gap-3 rounded-[10px] bg-stone px-3 py-[10px] text-ink hover:bg-brand-tint"
                      >
                        <SiteIcon tool={t} size={36} />
                        <span className="min-w-0">
                          <span className="block font-semibold">{t.name}{t.wordmarkX ? "x" : ""}</span>
                          <span className="block text-sm leading-snug text-ink-2">{s.line}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ol>

        <H2>What runs through every site</H2>
        <div className="grid gap-[14px] sm:grid-cols-3">
          {THREADS.map((t) => (
            <div key={t.title} className="rounded-tile border border-gold/30 bg-amber-soft p-5">
              <p className="font-bold text-ink">{t.title}</p>
              <p className="mt-2 text-sm leading-[1.6] text-ink-2">{t.text}</p>
            </div>
          ))}
        </div>

        <H2>Everything so far</H2>
        <P>Every one is free to open. Tap a picture for the page about it.</P>
        <ul className="grid grid-cols-2 gap-[12px] sm:grid-cols-3">
          {withScreens.map((t) => (
            <li key={t.slug}>
              <Link
                href={`/tools/${t.slug}`}
                className="block overflow-hidden rounded-tile border border-hairline bg-white shadow-card hover:border-navy"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.screens![0].src}
                  alt=""
                  width={640}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/10] w-full object-cover object-top"
                />
                <span className="flex items-center gap-2 px-3 py-[10px] text-sm font-semibold text-ink">
                  <SiteIcon tool={t} size={22} />
                  {t.name}{t.wordmarkX ? "x" : ""}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <H2>Want one for your town?</H2>
        <P>
          Everything here can be copied and reused. If you have a trade and a neighbor with a question, that is enough to start. Read <Link href="/how-we-work" className="font-semibold text-navy-deep underline underline-offset-2">how we work</Link>, then write to us.
        </P>
      </main>

      <Footer />
    </div>
  );
}
