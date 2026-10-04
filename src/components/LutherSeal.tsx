/**
 * The Luther Rose: the one brand mark on the site. A black cross in a red
 * heart, in a white rose, on a navy field, ringed in gold.
 *
 * This is the same Rose used on luthersworld.com, re-colored with American
 * colors: navy (#1D3A5F) in place of the luthersworld purple, gold (#B8922F)
 * for the petal tips, cream-white rose petals, a red heart, and a black cross.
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
      viewBox="0 0 280 280"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g transform="translate(140 140)">
        {/* Navy field */}
        <circle r="128" fill="#1D3A5F" />
        <circle r="119" fill="#1D3A5F" />
        {/* Gold petal tips */}
        <path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#B8922F" transform="rotate(36)" />
        <path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#B8922F" transform="rotate(108)" />
        <path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#B8922F" transform="rotate(180)" />
        <path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#B8922F" transform="rotate(252)" />
        <path d="M0,-62 C-9,-80 -8,-98 0,-112 C8,-98 9,-80 0,-62Z" fill="#B8922F" transform="rotate(324)" />
        {/* White rose petals */}
        <path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#1D3A5F" strokeWidth="2.5" strokeLinejoin="round" transform="rotate(0)" />
        <path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#1D3A5F" strokeWidth="2.5" strokeLinejoin="round" transform="rotate(72)" />
        <path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#1D3A5F" strokeWidth="2.5" strokeLinejoin="round" transform="rotate(144)" />
        <path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#1D3A5F" strokeWidth="2.5" strokeLinejoin="round" transform="rotate(216)" />
        <path d="M0,0 C-30,-18 -54,-58 -42,-88 C-34,-106 -12,-108 0,-97 C12,-108 34,-106 42,-88 C54,-58 30,-18 0,0Z" fill="#fffdf8" stroke="#1D3A5F" strokeWidth="2.5" strokeLinejoin="round" transform="rotate(288)" />
        {/* White center */}
        <circle r="44" fill="#fffdf8" />
        {/* Red heart */}
        <path d="M0,30 C-30,8 -42,-8 -42,-22 C-42,-38 -29,-47 -16,-47 C-7,-47 -2,-42 0,-37 C2,-42 7,-47 16,-47 C29,-47 42,-38 42,-22 C42,-8 30,8 0,30Z" fill="#9C3540" transform="translate(0 6) scale(1.02)" />
        {/* Black cross */}
        <path d="M-5.5,-40 h11 v14 h16 v11 h-16 v34 h-11 v-34 h-16 v-11 h16Z" fill="#14110F" transform="translate(0 4)" />
      </g>
    </svg>
  );
}
