import Link from "next/link";
import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { ShelfSection } from "@/components/ShelfSection";
import { ShelfIndex } from "@/components/ShelfIndex";
import { MobileShelfBar } from "@/components/MobileShelfBar";
import { BackToTop } from "@/components/BackToTop";
import { ProjectCard } from "@/components/ProjectCard";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { NeedFinder } from "@/components/NeedFinder";
import { DailyVerse } from "@/components/DailyVerse";
import { LutherSeal } from "@/components/LutherSeal";
import { FaithLadder } from "@/components/FaithLadder";
import { SHELVES, PROJECTS, FAQ } from "@/data/tools";
import type { IconName } from "@/data/tools";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  buildHomeData,
} from "@/data/site";

const fullTitle = `${SITE_NAME}: for faith, family, and the neighbor next to you`;

export const metadata: Metadata = {
  title: { absolute: fullTitle },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: fullTitle,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: SITE_DESCRIPTION,
  },
};

/** Quick-jump chips — all five shelves so every section is one tap away. */
const JUMP_CHIPS: { label: string; shelf: string; icon: IconName }[] = [
  { label: "Faith", shelf: "faith", icon: "faith" },
  { label: "Family", shelf: "family", icon: "family" },
  { label: "Help nearby", shelf: "help", icon: "help" },
  { label: "Read and explore", shelf: "explore", icon: "explore" },
  { label: "Share what you know", shelf: "share", icon: "share" },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-sand">
      <JsonLd data={buildHomeData()} />
      <SiteNav />
      <MobileShelfBar shelves={SHELVES} />

      <main className="mx-auto max-w-5xl px-[22px] pb-16">
        {/* ── Hero ── */}
        <section
          aria-labelledby="hero"
          className="flex flex-col gap-4 pb-6 pt-8 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-10 sm:pt-12"
        >
          {/* The Luther Rose, American edition. Decorative here; How we work explains it. */}
          <LutherSeal
            stars
            className="h-16 w-16 drop-shadow-[0_6px_18px_rgba(21,44,73,0.18)] sm:h-44 sm:w-44 lg:h-56 lg:w-56"
          />
          <div className="min-w-0">
            <h1
              id="hero"
              className="max-w-[18ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            >
              {SITE_TAGLINE}
            </h1>
            <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-ink-2">
              Open what you need. Each site does one thing and does it well.
            </p>
          </div>
        </section>

        {/* ── Start here: immediately interactive ── */}
        <NeedFinder />

        {/* ── Or browse everything ── */}
        <div className="flex flex-wrap items-center gap-2 pb-10 pt-6">
          <span className="text-sm font-semibold text-ink-3">Or browse everything:</span>
          {JUMP_CHIPS.map((c) => (
            <a
              key={c.shelf}
              href={`#shelf-${c.shelf}`}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] border-navy/40 bg-white px-4 text-sm font-semibold text-navy-deep hover:border-navy hover:bg-brand-tint"
            >
              <Icon name={c.icon} className="h-4 w-4 shrink-0" />
              {c.label}
            </a>
          ))}
        </div>

        {/* ── One story, three ages ── */}
        <FaithLadder />

        <div id="shelves" className="grid scroll-mt-6 gap-9 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <ShelfIndex shelves={SHELVES} />
          <div className="grid min-w-0 gap-12">
            <p className="text-base text-ink-3">
              Every site opens in a new tab, so you can close it and come back here.
            </p>
            {SHELVES.map((shelf) => (
              <ShelfSection key={shelf.id} shelf={shelf} />
            ))}

            <details className="group">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-lg font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="text-2xl leading-none group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-2xl leading-none group-open:inline">&minus;</span>
                What we&apos;re building next ({PROJECTS.length})
              </summary>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {PROJECTS.map((p) => (
                  <ProjectCard key={p.name} project={p} />
                ))}
              </ul>
            </details>
          </div>
        </div>

        {/* ── A quiet pause ── */}
        <div className="pt-14">
          <DailyVerse />
        </div>

        <section id="support" className="scroll-mt-6 pt-10">
          <div className="rounded-tile bg-navy p-6 sm:p-8">
            <h2 className="text-xl font-bold leading-snug text-white">
              The well stays full when the neighbors fill it.
            </h2>
            <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-[#DCE4EE]">
              These sites exist because some people
              decide they should. If one has earned a place in your life,
              you can help keep it there for the next person.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/support"
                className="inline-flex min-h-[46px] items-center rounded-full bg-amber px-6 text-base font-bold text-ink hover:bg-[#E0B866]"
              >
                Support the work
              </Link>
              <Link
                href="/how-we-work"
                className="inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-white px-6 text-base font-bold text-white hover:bg-white/10"
              >
                How we work
              </Link>
            </div>
          </div>
        </section>

        <section id="questions" aria-labelledby="questions-h" className="scroll-mt-6 pt-14">
          <h2 id="questions-h" className="mb-2 text-2xl font-bold text-ink">
            Questions
          </h2>
          <FaqList items={FAQ} />
        </section>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
