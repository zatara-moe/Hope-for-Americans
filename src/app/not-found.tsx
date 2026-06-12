import Link from "next/link";
import { SITE_NAME } from "@/data/site";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-sand px-6 text-center">
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-[12px] bg-ink">
        <i className="ti ti-heart text-[24px] text-white" aria-hidden="true" />
      </span>
      <h1 className="mb-3 text-[30px] font-extrabold tracking-tightest text-ink">
        This page wandered off.
      </h1>
      <p className="mb-7 max-w-[36ch] text-[15px] leading-[1.55] text-ink-2">
        The good news: every tool is still right where it should be.
      </p>
      <Link
        href="/"
        className="flex h-[46px] items-center gap-[8px] rounded-full bg-ink px-[24px] text-[15px] font-bold text-white transition-transform hover:-translate-y-[1px]"
      >
        Back to {SITE_NAME}
        <i className="ti ti-arrow-right text-[16px]" aria-hidden="true" />
      </Link>
    </div>
  );
}
