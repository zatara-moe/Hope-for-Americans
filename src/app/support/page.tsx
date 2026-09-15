import type { Metadata } from "next";
import Link from "next/link";
import { SUPPORT_URL, SITE_NAME } from "@/data/site";
import { TOWN } from "@/data/tools";

export const metadata: Metadata = {
  title: "Support the work",
  description: `Help keep every ${SITE_NAME} tool free, for good. Free always, private by design, and funded by the people we build for.`,
};

export default function SupportPage() {
  const ready = SUPPORT_URL.length > 0;

  return (
    <div className="min-h-screen bg-sand">
      <nav className="border-b border-line bg-sand/90 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-[9px]">
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-navy">
              <svg width="14" height="16" viewBox="0 0 20 22" aria-hidden="true">
                <path d="M10 1L1 8h3l-3 5h4l-3 5h6v3h4v-3h6l-3-5h4l-3-5h3L10 1z" fill="#ffffff" />
              </svg>
            </span>
            <span className="text-[14px] font-bold uppercase tracking-[0.08em] text-ink">
              {SITE_NAME}
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-[6px] text-[14px] font-semibold text-ink-2 transition-colors hover:text-ink"
          >
            <i className="ti ti-arrow-left text-[16px]" aria-hidden="true" />
            Back
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-[22px] py-12 sm:px-8 sm:py-16">
        <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-ink-3">
          Support the work
        </p>
        <h1 className="mb-5 max-w-[18ch] text-[34px] font-bold leading-[1.08] tracking-tightest text-ink sm:text-[44px]">
          If one of these earns a place in your life, you can help keep it free.
        </h1>

        <div className="max-w-[60ch] space-y-4 text-[16px] leading-[1.6] text-ink-2">
          <p>
            Everything we build is free always, private by design, and yours to
            keep. We pay for it the simple way: people who find one of these
            tools useful chip in so the next person finds it free too.
          </p>
          <p>
            We are a small team in northern Arizona, stewarded by a community in{" "}
            {TOWN}. Your support goes to keeping the tools running and building
            the next one the community votes for. That is the whole model.
          </p>
        </div>

        <div className="mt-9 rounded-[16px] border border-[#DFE5E7] bg-white p-[24px] shadow-[0_1px_3px_rgba(31,28,23,0.04)] sm:p-8">
          {ready ? (
            <>
              <p className="mb-1 text-[16px] font-bold text-ink">
                Chip in to keep the tools free
              </p>
              <p className="mb-5 text-[14px] leading-[1.55] text-ink-2">
                Any amount helps, and it goes straight to the work.
              </p>
              <a
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[50px] items-center gap-[8px] rounded-full border-[1.5px] border-gold bg-white px-[28px] text-[15px] font-bold text-ink transition-colors hover:bg-gold-soft"
              >
                Support the work
                <i className="ti ti-arrow-right text-[16px]" aria-hidden="true" />
              </a>
            </>
          ) : (
            <>
              <p className="mb-1 text-[16px] font-bold text-ink">
                A way to give is on the way
              </p>
              <p className="text-[14px] leading-[1.55] text-ink-2">
                We are setting up a simple, secure way to chip in. Check back
                soon, and thank you for wanting to help keep these free.
              </p>
            </>
          )}
        </div>

        <p className="mt-10 text-[13px] text-ink-3">
          <Link href="/" className="font-semibold text-ink-2 hover:text-ink">
            Back to the tools
          </Link>
        </p>
      </main>
    </div>
  );
}
