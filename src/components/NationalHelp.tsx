/**
 * "Anywhere in the U.S." Sits under the Help nearby shelf, which otherwise
 * has one tile for one town. Four national numbers, each free, each open
 * around the clock, each written as a plain tap-to-call link. No logos, no
 * ranking, and nothing that pulses. Check these once a year.
 */
const LINES = [
  {
    name: "211",
    what: "Food, housing, bills, and local help of every kind. Call or text 211.",
    href: "tel:211",
    label: "Call 211",
  },
  {
    name: "988",
    what: "If you or someone you love is in crisis. Call or text 988, any hour.",
    href: "tel:988",
    label: "Call 988",
  },
  {
    name: "Maternal Mental Health Hotline",
    what: "For mothers before and after a baby. Call or text 1-833-852-6262.",
    href: "tel:18338526262",
    label: "Call 1-833-852-6262",
  },
  {
    name: "Poison Control",
    what: "If a child or anyone swallows something they should not have. Call 1-800-222-1222.",
    href: "tel:18002221222",
    label: "Call 1-800-222-1222",
  },
];

export function NationalHelp() {
  return (
    <div className="mt-4 rounded-tile border border-hairline bg-white p-5 shadow-card sm:p-6">
      <h3 className="text-xl font-bold leading-tight text-ink">Anywhere in the U.S.</h3>
      <p className="mt-1 max-w-[60ch] text-base leading-relaxed text-ink-2">
        These four lines are free, open every hour of every day, and work from anywhere in the country.
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {LINES.map((l) => (
          <li key={l.name} className="flex flex-col gap-1 rounded-lg bg-tint-help px-4 py-3">
            <p className="text-base font-bold text-ink">{l.name}</p>
            <p className="text-sm leading-snug text-ink-2">{l.what}</p>
            <a
              href={l.href}
              className="mt-1 inline-flex min-h-[44px] w-max items-center text-base font-semibold text-navy-deep underline underline-offset-2"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-ink-3">
        In an emergency, call 911. Last checked October 2026.
      </p>
    </div>
  );
}
