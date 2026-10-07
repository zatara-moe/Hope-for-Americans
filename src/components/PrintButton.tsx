"use client";

/** One button, one job. Opens the browser's own print dialog. */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-navy px-6 text-base font-semibold text-white shadow-cta hover:bg-navy-deep"
    >
      Print this page
    </button>
  );
}
