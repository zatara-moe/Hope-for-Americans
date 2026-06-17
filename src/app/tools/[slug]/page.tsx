import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { TOOLS, getToolBySlug } from "@/data/tools";
import { SITE_NAME, SITE_URL, toolUrl, buildToolPageSchema } from "@/data/site";
import { ToolDetail } from "@/components/ToolDetail";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};

  const displayName = tool.name + (tool.wordmarkX ? "x" : "");
  const title = `${displayName} \u2014 ${tool.audience.toLowerCase()}`;
  const description = tool.solution;
  const url = toolUrl(slug);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${displayName} | ${SITE_NAME}`,
      description,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${displayName} | ${SITE_NAME}`,
      description,
    },
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const schemas = buildToolPageSchema(tool);

  return (
    <>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* mobile back button */}
      <div className="flex items-center gap-1.5 border-b border-hairline bg-canvas px-5 py-3 md:hidden">
        <Link href="/tools" className="flex items-center gap-1.5 text-[14px] font-semibold text-navy">
          <i className="ti ti-chevron-left text-[18px]" aria-hidden="true" />
          All tools
        </Link>
      </div>

      <ToolDetail tool={tool} />
    </>
  );
}
