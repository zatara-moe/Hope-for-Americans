/**
 * The Luther Rose: the one brand mark on the site. A black cross in a red
 * heart, in a white rose, on a blue field, ringed in gold. The same drawing
 * is used in the share images (opengraph-image.tsx).
 */
export function LutherSeal({
  size = 32,
  className = "",
  title,
}: {
  size?: number;
  className?: string;
  /** Pass a title only where the seal stands alone and needs a name. */
  title?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <circle cx="50" cy="50" r="48" fill="#1D3A5F" stroke="#B8922F" strokeWidth="4" />
      <g fill="#ffffff">
        <ellipse cx="50" cy="28" rx="14" ry="22" />
        <ellipse cx="50" cy="28" rx="14" ry="22" transform="rotate(72 50 50)" />
        <ellipse cx="50" cy="28" rx="14" ry="22" transform="rotate(144 50 50)" />
        <ellipse cx="50" cy="28" rx="14" ry="22" transform="rotate(216 50 50)" />
        <ellipse cx="50" cy="28" rx="14" ry="22" transform="rotate(288 50 50)" />
      </g>
      <path d="M50 42c-4-6-14-6-14 2c0 7 14 16 14 16s14-9 14-16c0-8-10-8-14-2z" fill="#9C3540" />
      <rect x="47" y="38" width="6" height="26" fill="#14110F" />
      <rect x="38" y="47" width="24" height="6" fill="#14110F" />
    </svg>
  );
}
