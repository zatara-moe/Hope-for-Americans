import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { Icon } from "@/components/Icon";
import { Wordmark } from "@/components/Wordmark";
import { SiteIcon } from "@/components/SiteIcon";
import { NeighborRadioPlayer } from "@/components/NeighborRadioPlayer";
import { SHELVES, TOOLS, getTool, toolsOnShelf } from "@/data/tools";
import { buildToolData, pageMeta } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  // Add the audience line only when the whole thing fits in a search snippet.
  const withAudience = `${tool.description} ${tool.audience}.`;
  return pageMeta({
    title: tool.seoTitle,
    description: withAudience.length <= 160 ? withAudience : tool.description,
    path: `/tools/${tool.slug}`,
  });
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-2 mt-9 text-2xl font-bold text-ink">{children}</h2>;
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const shelf = SHELVES.find((s) => s.id === tool.shelf);
  const siblings = toolsOnShelf(tool.shelf).filter((t) => t.slug !== tool.slug);

  return (
    <div className="min-h-screen bg-sand">
      <JsonLd data={buildToolData(tool)} />
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] pb-16 pt-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="mb-4 text-base text-ink-3">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href="/" className="inline-flex min-h-[44px] items-center underline underline-offset-2">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/#shelf-${tool.shelf}`}
                className="inline-flex min-h-[44px] items-center underline underline-offset-2"
              >
                {shelf?.title}
              </Link>
            </li>
          </ol>
        </nav>

        <span className="mb-3 inline-block rounded-chip bg-brand-tint px-2 py-[3px] text-sm font-semibold text-brand-deep">
          {tool.kind}
        </span>
        <h1 className="mb-3 flex items-center gap-4 text-[2.2rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">
          <SiteIcon tool={tool} size={48} />
          <span className="min-w-0">
            <Wordmark tool={tool} />
          </span>
        </h1>
        <p className="mb-2 max-w-[58ch] text-lg leading-relaxed text-ink-2">
          {tool.description}
        </p>
        <p className="mb-6 text-base text-ink-3">{tool.audience}</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href={`https://${tool.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-6 text-base font-semibold text-white shadow-cta hover:bg-navy-deep"
          >
            <span>
            Open <Wordmark tool={tool} onDark />
          </span>
            <Icon name="arrow" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          {tool.also && (
            <a
              href={`https://${tool.also.url}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center text-base font-semibold text-navy-deep underline underline-offset-2"
            >
              {tool.also.label}
            </a>
          )}
        </div>
        <p className="mt-2 text-sm text-ink-3">
          <span className="font-mono">{tool.url}</span> opens in a new tab.
        </p>

        {tool.shareImage && (
          <figure className="mt-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tool.shareImage}
              alt={tool.shareAlt ?? `${tool.name} home page preview`}
              width={1200}
              height={630}
              className="h-auto w-full rounded-tile border border-hairline bg-white shadow-card"
            />
          </figure>
        )}

        <div className="mt-8 rounded-tile border border-gold/30 bg-amber-soft p-5 shadow-card">
          <p className="text-sm font-semibold text-label">
            Your first minute
          </p>
          <p className="mt-1 text-lg font-semibold text-ink">{tool.firstStep}</p>
          <p className="mt-1 text-base text-ink-2">
            Open it and come back here any time.
          </p>
        </div>

        {tool.slug === "neighbor-radio" && (
          <div className="mt-8">
            <NeighborRadioPlayer stacked />
          </div>
        )}

        <H2>The problem</H2>
        <p className="max-w-[62ch] text-lg leading-relaxed text-ink-2">{tool.moment}</p>

        <H2>What it does</H2>
        <p className="max-w-[62ch] text-lg font-medium leading-relaxed text-ink">{tool.solution}</p>

        {tool.why && (
          <>
            <H2>What makes it different</H2>
            <p className="max-w-[62ch] border-l-[3px] border-navy pl-4 text-lg leading-relaxed text-ink-2">
              {tool.why}
            </p>
          </>
        )}

        {tool.fieldNote && (
          <>
            <H2>Why we built this</H2>
            <div className="grid max-w-[62ch] gap-4 text-base leading-[1.75] text-ink-2">
              {tool.fieldNote.split("\n\n").map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </>
        )}

        <H2>Questions about {tool.name}{tool.wordmarkX ? "x" : ""}</H2>
        <FaqList items={tool.faqs} />

        <div className="mt-10 flex flex-col items-start gap-2 rounded-tile border border-hairline bg-white p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-lg font-bold text-ink">
            <SiteIcon tool={tool} size={36} />
            <span>Ready to try it?</span>
          </p>
          <a
            href={`https://${tool.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-6 text-base font-semibold text-white shadow-cta hover:bg-navy-deep"
          >
            <span>
              Open <Wordmark tool={tool} onDark />
            </span>
            <Icon name="arrow" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {siblings.length > 0 && (
          <>
            <H2>More in {shelf?.title}</H2>
            <ul className="grid gap-2">
              {siblings.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/tools/${t.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-3 text-lg font-semibold text-navy-deep underline underline-offset-2"
                  >
                    <SiteIcon tool={t} size={28} />
                    <Wordmark tool={t} />
                  </Link>
                  <span className="text-base text-ink-3"> · {t.kind}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-10 rounded-tile border border-hairline bg-white p-5 shadow-card">
          <p className="text-lg font-bold text-ink">Not sure this is the right one?</p>
          <p className="mt-1 text-base text-ink-2">
            Tell us what brings you here, and we will point you to the site that fits.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5">
            <Link href="/#start" className="inline-flex min-h-[44px] items-center text-base font-semibold text-navy-deep underline underline-offset-2">
              Help me choose
            </Link>
            <Link href="/#sites" className="inline-flex min-h-[44px] items-center text-base font-semibold text-navy-deep underline underline-offset-2">
              See all websites
            </Link>
          </div>
        </div>
        <p className="mt-2 text-sm text-ink-3">A Hope for Americans website.</p>
      </main>

      <Footer />
    </div>
  );
}
