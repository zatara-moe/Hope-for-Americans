const PROMISES = [
  "Free always",
  "Private by design",
  "Yours to keep",
  "Community-governed",
];

export function TrustBar() {
  return (
    <div className="border-b border-line bg-sand/60">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-[10px] gap-y-1 px-[22px] py-[9px] sm:px-8">
        {PROMISES.map((p, i) => (
          <span key={p} className="flex items-center gap-x-[10px]">
            {i > 0 && (
              <span
                className="h-[4px] w-[4px] rounded-full bg-[#c8c2b5]"
                aria-hidden="true"
              />
            )}
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.04em] text-ink-3">
              {p}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
