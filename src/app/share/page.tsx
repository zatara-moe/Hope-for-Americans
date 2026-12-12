import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { SiteIcon } from "@/components/SiteIcon";
import { Wordmark } from "@/components/Wordmark";
import { PrintButton } from "@/components/PrintButton";
import { SHELVES, toolsOnShelf } from "@/data/tools";
import { SITE_NAME, SITE_URL, pageMeta } from "@/data/site";

export const metadata: Metadata = pageMeta({
  title: "Share these websites",
  description:
    "A one-page handout of every Hope for Americans website, ready to print for a church bulletin board, a clinic waiting room, a classroom, or a kitchen fridge.",
  path: "/share",
});

/**
 * The handout. These websites spread by one person telling another, so this
 * page is built to be printed: one letter-size sheet, every site with its
 * address and one line, no buttons and no color needed. On screen it is a
 * normal page with a Print button. The print rules live in globals.css under
 * "@media print".
 */
export default function SharePage() {
  const host = SITE_URL.replace("https://", "");

  return (
    <div className="min-h-screen bg-sand">
      <div className="print:hidden">
        <SiteNav />
      </div>

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] pb-24 pt-10 sm:pt-14 print:max-w-none print:px-0 print:pb-0 print:pt-0">
        <div className="print:hidden">
          <p className="mb-[10px] text-sm font-semibold text-label">Share these websites</p>
          <h1 className="mb-[12px] max-w-[20ch] text-[1.882rem] font-bold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[2.353rem]">
            One page you can print and pin up.
          </h1>
          <p className="mb-6 max-w-[58ch] text-base leading-[1.75] text-ink-2 sm:text-lg">
            These websites reach people one friend at a time. Print this sheet for a church bulletin board, a clinic waiting room, a classroom, a library, or your own fridge. It fits on one letter-size page and prints fine in black and white.
          </p>
          <PrintButton />
        </div>

        {/* ── The handout itself ── */}
        <section
          id="handout"
          aria-label="Printable handout"
          className="mt-8 rounded-tile border border-hairline bg-white p-6 shadow-card print:mt-0 print:rounded-none print:border-0 print:p-0 print:shadow-none"
        >
          <header className="mb-5 flex items-center gap-4 border-b border-hairline pb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Hope for Americans" width={56} height={56} />
            <div>
              <p className="text-xl font-bold leading-tight text-ink">{SITE_NAME}</p>
              <p className="text-base text-ink-2">
                Free websites for everyday life. No ads, no account, no cost. Ever.
              </p>
              <p className="text-base font-semibold text-ink">{host}</p>
            </div>
          </header>

          <div className="grid gap-5 sm:grid-cols-2 print:grid-cols-2 print:gap-4">
            {SHELVES.map((shelf) => (
              <div key={shelf.id} className="break-inside-avoid">
                <p className="mb-1 text-sm font-bold uppercase tracking-[0.06em] text-label">
                  {shelf.title}
                </p>
                <ul className="grid gap-[10px]">
                  {toolsOnShelf(shelf.id).map((tool) => (
                    <li key={tool.slug} className="flex items-start gap-3">
                      <span className="mt-[2px] print:hidden">
                        <SiteIcon tool={tool} size={28} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-base font-bold leading-tight text-ink">
                          <Wordmark tool={tool} />
                          <span className="font-normal text-ink-3"> · {tool.url}</span>
                        </p>
                        <p className="text-sm leading-snug text-ink-2">{tool.description}</p>
                        {tool.also && (
                          <p className="text-sm leading-snug text-ink-3">
                            {tool.also.label}: {tool.also.url}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <footer className="mt-5 border-t border-hairline pt-3 text-sm text-ink-3">
            Anywhere in the U.S., call or text 211 for free local help, or 988 if you or someone you love is in crisis. Built by volunteers. {host}
          </footer>
        </section>

        <p className="mt-10 text-[0.765rem] text-ink-3 print:hidden">
          <Link href="/" className="font-semibold text-ink-2 hover:text-ink">
            Back to all websites
          </Link>
        </p>
      </main>

      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
