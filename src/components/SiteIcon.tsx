import type { Tool } from "@/data/tools";

/**
 * The site's own favicon, so visitors recognise it in their browser tab after
 * it opens. Sites without one get a calm first-letter badge in the same spot,
 * so every row lines up the same way. Decorative: the name sits right beside it.
 */
export function SiteIcon({
  tool,
  size = 32,
}: {
  tool: Pick<Tool, "name" | "icon">;
  size?: number;
}) {
  // In rem (standard text is 17px), so icons grow with the text size control.
  const r = (px: number) => `${(px / 17).toFixed(3)}rem`;
  const style = { width: r(size), height: r(size), borderRadius: r(size * 0.22) };
  if (tool.icon) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={tool.icon}
        alt=""
        width={size}
        height={size}
        style={style}
        className="shrink-0 border border-hairline bg-white object-cover"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      style={{ ...style, fontSize: r(size * 0.5) }}
      className="flex shrink-0 items-center justify-center border border-hairline bg-[#E8EDF3] font-bold leading-none text-navy"
    >
      {tool.name.charAt(0)}
    </span>
  );
}
