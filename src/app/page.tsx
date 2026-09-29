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
import { SHELVES, PROJECTS, FAQ } from "@/data/tools";
import type { IconName } from "@/data/tools";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  buildHomeData,
} from "@/data/site";

const fullTitle = `${SITE_NAME}, free websites for everyday life`;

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

/** "Not sure where to start?" picks. Each one jumps to a shelf. */
const PICKS: { label: string; shelf: string }[] = [
  { label: "I want to read or pray", shelf: "faith" },
  { label: "I'm raising a child", shelf: "family" },
  { label: "I need help nearby", shelf: "help" },
  { label: "I'm curious", shelf: "explore" },
  { label: "I have something to share", shelf: "share" },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-sand">
      <JsonLd data={buildHomeData()} />
      <SiteNav />

      <main className="mx-auto max-w-5xl px-[22px] pb-16">
        <section aria-labelledby="hero" className="grid gap-4 pb-8 pt-10 sm:pt-14">
          <h1
            id="hero"
            className="max-w-[16ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
          >
            {SITE_TAGLINE}
          </h1>
          <p className="max-w-[58ch] text-lg leading-relaxed text-ink-2">
            Hope for Americans is a collection of free websites. Read the Bible,
            learn your faith, pray, raise a family, find help nearby or share
            what you know. None of them has ads.
          </p>
          <p className="font-semibold text-navy-deep">
            Free always. No ads. We never sell your information.
          </p>
        </section>

        <section
          aria-label="Where to start"
          className="grid gap-4 pb-10 md:grid-cols-2"
        >
          <div className="grid content-start gap-3 rounded-tile border border-hairline bg-white p-5">
            <h2 className="text-xl font-bold text-ink">I know what I want</h2>
            <p className="text-base text-ink-2">
              Every site is on a shelf below, grouped by what you want to do.
            </p>
            <a
              href="#shelves"
              className="inline-flex min-h-[44px] w-max items-center rounded-full bg-navy px-5 text-base font-semibold text-white hover:bg-navy-deep"
            >
              Browse the shelves
            </a>
          </div>
          <div className="grid content-start gap-3 rounded-tile border border-hairline bg-white p-5">
            <h2 className="text-xl font-bold text-ink">Not sure where to start?</h2>
            <p className="text-base text-ink-2">
              Pick the one that sounds closest. It takes you to that shelf.
            </p>
            <ul className="flex flex-wrap gap-2">
              {PICKS.map((p) => (
                <li key={p.shelf}>
                  <a
                    href={`#shelf-${p.shelf}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] border-navy bg-white px-4 text-base font-semibold text-navy-deep hover:bg-brand-tint"
                  >
                    <Icon name={p.shelf as IconName} className="h-4 w-4 shrink-0" />
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <MobileShelfBar shelves={SHELVES} />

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

        <section id="support" className="scroll-mt-6 pt-12">
          <div className="rounded-tile bg-navy p-6 sm:p-8">
            <h2 className="text-xl font-bold leading-snug text-white">
              If one earns a place in your life, you can support it.
            </h2>
            <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-[#DCEBEF]">
              We don&apos;t run on ads or sell what we learn about you. Support
              keeps every site free for the next person.
            </p>
            <Link
              href="/how-we-work"
              className="mt-5 inline-flex min-h-[46px] items-center rounded-full border-[1.5px] border-white px-6 text-base font-bold text-white hover:bg-white/10"
            >
              How we work
            </Link>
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
