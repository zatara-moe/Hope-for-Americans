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

/** Three things worth knowing before you click anything. */
const PROMISES = [
  { title: "Opens in seconds", body: "Open it and it works. Nothing in the way." },
  { title: "Built for your phone", body: "Works anywhere, on any screen." },
  { title: "For any kind of moment", body: "Scripture and prayer, parenting, local help, learning, publishing. Something here fits where you are right now." },
];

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
        <section aria-labelledby="hero" className="grid gap-6 pb-8 pt-10 sm:pt-14">
          <div className="grid gap-3">
            <h1
              id="hero"
              className="max-w-[18ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            >
              {SITE_TAGLINE}
            </h1>
            <p className="max-w-[58ch] text-lg leading-relaxed text-ink-2">
              Scripture and prayer. Answers for new parents in the hard hours.
              Local help when you don&apos;t know where to start. A place to learn
              something, and a place to share what you know. Each site does one
              thing and does it well.
            </p>
          </div>

          {/* Promises up front: the questions people have before they click */}
          <ul className="grid gap-3 sm:grid-cols-3">
            {PROMISES.map((p) => (
              <li
                key={p.title}
                className="flex flex-col gap-3 rounded-tile border border-gold/30 bg-amber-soft px-5 py-4"
              >
                <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-deep text-white">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span>
                  <span className="block text-base font-bold text-ink">{p.title}</span>
                  <span className="mt-1 block text-base leading-relaxed text-ink-2">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── Start here: for the visitor who doesn't know what to look for ── */}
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
