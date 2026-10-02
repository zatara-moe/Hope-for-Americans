import Link from "next/link";
import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { ShelfSection } from "@/components/ShelfSection";
import { ShelfBar } from "@/components/ShelfBar";
import { SiteGrid } from "@/components/SiteGrid";
import { BackToTop } from "@/components/BackToTop";
import { ProjectCard } from "@/components/ProjectCard";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { NeedFinder } from "@/components/NeedFinder";
import { DailyVerse } from "@/components/DailyVerse";
import { SHELVES, PROJECTS, FAQ } from "@/data/tools";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  buildHomeData,
} from "@/data/site";

const fullTitle = `${SITE_NAME}: free tools for every American neighbor`;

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

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-sand">
      <JsonLd data={buildHomeData()} />
      <SiteNav />

      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-[22px] pb-16 focus:outline-none">
        {/* ── Hero ── */}
        <section aria-labelledby="hero" className="pb-8 pt-10 sm:pt-14">
          <h1
            id="hero"
            className="max-w-[18ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
          >
            {SITE_TAGLINE}
          </h1>
          <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-ink-2">
            Open what you need. Each site does one thing and does it well. No account, no timer, and no pressure.
          </p>
        </section>

        {/* ── Door 1: I know what I want ── */}
        <SiteGrid />

        {/* ── Door 2: not sure yet ── */}
        <NeedFinder />

        {/* ── The shelves. The shelf bar pins to the top while you read them. ── */}
        <div id="shelves" className="mt-8">
          <ShelfBar shelves={SHELVES} />
          <div className="grid min-w-0 gap-12 pt-4">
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
              Free for everyone, because neighbors chip in.
            </h2>
            <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-[#DCE4EE]">
              No ads, no accounts, and nothing to sell you. If one of these
              websites has helped you, you can help keep it free for the next person.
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
