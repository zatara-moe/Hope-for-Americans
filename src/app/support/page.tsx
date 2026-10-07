import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { SUPPORT_URL, SITE_NAME, pageMeta } from "@/data/site";
import { TOWN } from "@/data/tools";

export const metadata: Metadata = pageMeta({
  title: "Support the work",
  description: `Help keep every ${SITE_NAME} website free, for good. Free always, private by design, and funded by the people we build for.`,
  path: "/support",
});

export default function SupportPage() {
  const ready = SUPPORT_URL.length > 0;

  return (
    <div className="min-h-screen bg-sand">
      <SiteNav />

      <main id="main" tabIndex={-1} className="focus:outline-none mx-auto max-w-3xl px-[22px] py-12 sm:px-8 sm:py-16">
        <p className="mb-3 text-sm font-semibold text-label">
          Support the work
        </p>
        <h1 className="mb-5 max-w-[18ch] text-[2.000rem] font-bold leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.588rem]">
          If one of these earns a place in your life, you can help keep it free.
        </h1>

        <div className="max-w-[60ch] space-y-4 text-[0.941rem] leading-[1.6] text-ink-2">
          <p>
            Everything we build is free always, private by design, and yours to
            keep. We pay for it the simple way: people who find one of these
            websites useful chip in so the next person finds it free too.
          </p>
          <p>
            We are a small team of volunteers in northern Arizona, and the work began in{" "}
            {TOWN}. Your support goes to keeping the websites running and building
            the next one the team takes on. That is the whole model.
          </p>
        </div>

        <div className="mt-9 rounded-[16px] border border-[#DFE5E7] bg-white p-[24px] shadow-[0_1px_3px_rgba(31,28,23,0.04)] sm:p-8">
          {ready ? (
            <>
              <p className="mb-1 text-[0.941rem] font-bold text-ink">
                Chip in to keep the websites free
              </p>
              <p className="mb-5 text-[0.824rem] leading-[1.55] text-ink-2">
                Any amount helps, and it goes straight to the work.
              </p>
              <a
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[50px] items-center gap-[8px] rounded-full border-[1.5px] border-gold bg-white px-[28px] text-[0.882rem] font-bold text-ink transition-colors hover:bg-gold-soft"
              >
                Support the work
              </a>
            </>
          ) : (
            <>
              <p className="mb-1 text-[0.941rem] font-bold text-ink">
                A way to give is on the way
              </p>
              <p className="text-[0.824rem] leading-[1.55] text-ink-2">
                We are setting up a simple, secure way to chip in. Until then, the best
                help costs nothing: tell one person about the website that helped you.
                A friend who just had a baby, a neighbor who needs food help, a parent
                with questions. That is how these reach the people they are for.</p>
            </>
          )}
        </div>

        <p className="mt-10 text-[0.765rem] text-ink-3">
          <Link href="/" className="font-semibold text-ink-2 hover:text-ink">
            Back to all websites
          </Link>
        </p>
      </main>

      <Footer />
    </div>
  );
}
