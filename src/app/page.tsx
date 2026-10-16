import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { ShelfSection } from "@/components/ShelfSection";
import { ShelfBar } from "@/components/ShelfBar";
import { BackToTop } from "@/components/BackToTop";
import { ProjectCard } from "@/components/ProjectCard";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { NeedFinder } from "@/components/NeedFinder";
import { SiteGrid } from "@/components/SiteGrid";
import { DailyVerse } from "@/components/DailyVerse";
import { LutherSeal } from "@/components/LutherSeal";
import { FaithLadder } from "@/components/FaithLadder";
import { NeighborRadioPlayer } from "@/components/NeighborRadioPlayer";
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
  alternates: { canonical: "/", languages: { "en-US": "/", es: "/es" } },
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

/** Quick-jump chips: all five shelves, one tap to the section. */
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

      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-[22px] pb-16 focus:outline-none">

        {/* ── Hero ── */}
        <section
          aria-labelledby="hero"
          className="flex flex-col gap-6 pb-8 pt-10 sm:flex-row-reverse sm:items-center sm:justify-between sm:gap-12 sm:pt-14"
        >
          {/*
            The Luther Rose, American edition.
            Large at desktop; compact but present on mobile.
            The 13 stars stand for the original colonies. The rose is the same
            Luther Rose used across the faith sites, here in American colors.
          */}
          <LutherSeal
            stars
            title="The Luther Rose, American edition"
            className="h-20 w-20 shrink-0 drop-shadow-[0_8px_22px_rgba(21,44,73,0.18)] sm:h-48 sm:w-48 lg:h-60 lg:w-60"
          />
          <div className="min-w-0">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gold-ink">
              Hope for Americans
            </p>
            <h1
              id="hero"
              className="max-w-[18ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            >
              {SITE_TAGLINE}
            </h1>
            <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-ink-2">
              Free websites for every American neighbor, built by volunteers. Open what you need. No account, no timer, no pressure.
            </p>
            <p className="mt-3 text-base text-ink-2" lang="es">
              ¿Prefieres español?{" "}
              <Link href="/es" className="font-semibold text-navy-deep underline underline-offset-2">
                Ver los sitios en español
              </Link>
            </p>
          </div>
        </section>

        {/* ── Door one: I know which site I want ── */}
        <SiteGrid />

        {/* ── Door two: help me choose ── */}
        <NeedFinder />

        {/* ── Or jump straight to a category ── */}
        <div className="flex flex-wrap items-center gap-2 pb-10 pt-6">
          <span className="shrink-0 text-sm font-semibold text-ink-3">Or browse by category:</span>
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

        {/* ── Faith that grows with you ── */}
        <FaithLadder />

        {/* ── The full shelf with sticky nav ── */}
        <div id="shelves" className="mt-2">
          <ShelfBar shelves={SHELVES} />
          <div className="grid min-w-0 gap-12 pt-4">
            <p className="text-base text-ink-3">
              Every site opens in a new tab, so you can close it and come back here whenever you like.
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

        {/* ── Neighbor Radio: hear the people next door ── */}
        <div className="pt-14">
          <NeighborRadioPlayer />
        </div>

        {/* ── A quiet pause ── */}
        <div className="pt-14">
          <DailyVerse />
        </div>

        {/* ── Questions ── */}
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
