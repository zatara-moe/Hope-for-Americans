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
import { SHELVES, PROJECTS, FAQ, getTool } from "@/data/tools";
import type { IconName } from "@/data/tools";
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  buildHomeData,
} from "@/data/site";

const fullTitle = `${SITE_NAME}: free websites for the moments that matter`;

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

/** Three featured sites that show — not tell — what HfA is. */
const HERO_PICKS: { slug: string; verb: string; icon: IconName }[] = [
  { slug: "free-scripture", verb: "Read the Bible", icon: "faith" },
  { slug: "mama-shepherd", verb: "Get answers at 3 a.m.", icon: "family" },
  { slug: "shepherd-flagstaff", verb: "Find help nearby", icon: "help" },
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
        <section aria-labelledby="hero" className="grid gap-6 pb-10 pt-10 sm:pt-14">
          <div className="grid gap-3">
            <h1
              id="hero"
              className="max-w-[20ch] text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            >
              {SITE_TAGLINE}
            </h1>
            <p className="max-w-[58ch] text-lg leading-relaxed text-ink-2">
              Read the Bible, pray, get answers at 3&nbsp;a.m. with a new baby,
              find free help in your town, or publish what you know. Pick one
              and open it. Every site works on its own.
            </p>
            <p className="inline-flex items-center gap-2 rounded-chip bg-amber-soft px-3 py-1 text-sm font-semibold text-ink-2 justify-self-start max-w-full">
              <span aria-hidden="true" className="text-amber">&#9679;</span>
              Free always · No ads · We never sell your information
            </p>
          </div>

          {/* Three featured sites — immediately show what you can do */}
          <div className="grid gap-3 sm:grid-cols-3">
            {HERO_PICKS.map((pick) => {
              const tool = getTool(pick.slug)!;
              return (
                <a
                  key={pick.slug}
                  href={`https://${tool.url}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 rounded-tile border border-hairline bg-white p-5 hover:border-navy/30 hover:shadow-card-lift"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand-tint text-navy">
                    <Icon name={pick.icon} className="h-5 w-5" />
                  </span>
                  <span className="text-lg font-bold text-ink group-hover:text-navy-deep">
                    {pick.verb}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-3">
                    {tool.description}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-navy">
                    Open {tool.name}
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              );
            })}
          </div>

          {/* Quick-jump chips for the other shelves */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-ink-3">Jump to a section:</span>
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
        </section>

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
              If one of these earns a place in your life, you can support it.
            </h2>
            <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-[#DCEBEF]">
              No ads, no data sales. Your support is what keeps every site free
              for the next person who needs it.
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
