/**
 * The Luther Rose, American edition. One drawing, used everywhere: the nav,
 * the hero, the footer, and the share images.
 *
 * The rose itself is the same drawing Luther's World uses (heart-shaped
 * petals, gold rays between them, a red heart and a black cross). Only the
 * colors move: the purple field becomes navy, the heart becomes flag red,
 * and the large version adds a band of thirteen white stars.
 *
 * Kept as a plain string so the share images (next/og) can embed the exact
 * same art as a data URI.
 */

export const SEAL_COLORS = {
  band: "#152C49",
  field: "#1D3A5F",
  gold: "#D4A853",
  petal: "#FFFFFF",
  heart: "#B31942",
  cross: "#14110F",
} as const;

const PETAL =
  "M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z";
const RAY = "M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z";
const HEART =
  "M0,30 C-30,8 -42,-8 -42,-22 C-42,-38 -29,-47 -16,-47 C-7,-47 -2,-42 0,-37 C2,-42 7,-47 16,-47 C29,-47 42,-38 42,-22 C42,-8 30,8 0,30Z";
const CROSS = "M-5.5,-40 h11 v14 h16 v11 h-16 v34 h-11 v-34 h-16 v-11 h16Z";

function starPoints(cx: number, cy: number, outer: number, inner: number): string {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = ((-90 + k * 36) * Math.PI) / 180;
    const r = k % 2 === 0 ? outer : inner;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

function rose(): string {
  const c = SEAL_COLORS;
  const rays = [36, 108, 180, 252, 324]
    .map((d) => `<path d="${RAY}" fill="${c.gold}" transform="rotate(${d})"/>`)
    .join("");
  const petals = [0, 72, 144, 216, 288]
    .map(
      (d) =>
        `<path d="${PETAL}" fill="${c.petal}" stroke="${c.field}" stroke-width="2.5" stroke-linejoin="round" transform="rotate(${d})"/>`,
    )
    .join("");
  return (
    `<circle r="128" fill="${c.field}"/>` +
    rays +
    petals +
    `<circle r="44" fill="${c.petal}"/>` +
    `<path d="${HEART}" fill="${c.heart}" transform="translate(0 6) scale(1.02)"/>` +
    `<path d="${CROSS}" fill="${c.cross}" transform="translate(0 4)"/>`
  );
}

/** Inner SVG markup for a viewBox of "-140 -140 280 280". */
export function sealInner(stars = false): string {
  const c = SEAL_COLORS;
  if (!stars) {
    return `<circle r="140" fill="${c.gold}"/><g transform="scale(1.02)">${rose()}</g>`;
  }
  const starMarks = Array.from({ length: 13 }, (_, i) => {
    const a = ((-90 + (i * 360) / 13) * Math.PI) / 180;
    return `<polygon points="${starPoints(130 * Math.cos(a), 130 * Math.sin(a), 7.2, 2.9)}" fill="#FFFFFF"/>`;
  }).join("");
  return (
    `<circle r="140" fill="${c.band}"/>` +
    starMarks +
    `<circle r="120" fill="${c.gold}"/>` +
    `<g transform="scale(0.88)">${rose()}</g>`
  );
}

/** Whole SVG document, for share images and anywhere a file is needed. */
export function sealSvg(stars = false): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-140 -140 280 280">${sealInner(stars)}</svg>`;
}

export function sealDataUri(stars = false): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(sealSvg(stars))}`;
}
