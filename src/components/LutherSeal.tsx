import { sealInner } from "./sealArt";

/**
 * The Luther Rose, American edition: the one brand mark on the site. The same
 * rose Luther's World uses, recolored navy, gold and flag red. Pass `stars`
 * for the large version with the band of thirteen stars (hero, How we work).
 * Leave `size` off to let the className size it.
 */
export function LutherSeal({
  size,
  className = "",
  title,
  stars = false,
}: {
  size?: number;
  className?: string;
  /** Pass a title only where the seal stands alone and needs a name. */
  title?: string;
  stars?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-140 -140 280 280"
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      dangerouslySetInnerHTML={{ __html: sealInner(stars) }}
    />
  );
}
