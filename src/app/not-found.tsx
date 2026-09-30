import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { SiteGrid } from "@/components/SiteGrid";

/**
 * A wrong link should never be a dead end. Say plainly what happened, say it
 * is not the visitor's fault, and put every website one tap away.
 * The grid links point at the home page rows, since this page has no rows.
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-sand">
      <SiteNav />
      <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-[22px] pb-16 pt-10 focus:outline-none">
        <p className="mb-2 text-sm font-semibold text-label">Page not found</p>
        <h1 className="mb-3 max-w-[22ch] text-[2.2rem] font-bold leading-[1.1] text-ink sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mb-8 max-w-[52ch] text-lg leading-relaxed text-ink-2">
          The link may be old, or a letter may be off. That happens to everyone.
          Every website is still here. Pick one below, or go back to the home page.
        </p>
        <SiteGrid base="/" />
        <Link
          href="/"
          className="inline-flex min-h-[48px] items-center rounded-full bg-navy px-6 text-base font-semibold text-white hover:bg-navy-deep"
        >
          Go to the home page
        </Link>
      </main>
      <Footer />
    </div>
  );
}
