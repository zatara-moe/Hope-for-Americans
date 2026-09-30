import { ImageResponse } from "next/og";
import { SHELVES, getTool, type IconName } from "@/data/tools";
import { SITE_NAME } from "@/data/site";

export const runtime = "edge";

const size = { width: 1200, height: 630 };

/**
 * Same path data as components/Icon.tsx, duplicated with an explicit size.
 * Satori (the renderer behind next/og) does not read Tailwind classes, so
 * the h-9 w-9 sizing Icon.tsx relies on has no effect here.
 */
const SHELF_ICON_PATHS: Record<IconName, string[]> = {
  faith: ["M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5c-.8 0-1.5-.7-1.5-1.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z"],
  family: ["M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"],
  help: ["M12 21s-6-5.5-6-10a6 6 0 0112 0c0 4.5-6 10-6 10z"],
  explore: ["M15.5 8.5l-2 5-5 2 2-5z"],
  share: ["M12 3v12M7 8l5-5 5 5M5 15v4h14v-4"],
  soon: ["M12 7.5V12l3 2"],
};

function ShelfIcon({ name }: { name: IconName }) {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#1D3A5F" strokeWidth={1.8}>
      {name === "help" && <circle cx="12" cy="11" r="2.2" fill="none" stroke="#1D3A5F" strokeWidth={1.8} />}
      {name === "explore" && <circle cx="12" cy="12" r="8.5" fill="none" stroke="#1D3A5F" strokeWidth={1.8} />}
      {SHELF_ICON_PATHS[name].map((d, i) => (
        <path key={i} d={d} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

// No generateStaticParams here: edge runtime renders this on request, and
// Next does not support prerendering an edge image route ahead of time.
export async function generateImageMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  return [
    {
      id: "og",
      alt: tool
        ? `${tool.name}${tool.wordmarkX ? "x" : ""}, a ${SITE_NAME} website`
        : SITE_NAME,
      size,
      contentType: "image/png" as const,
    },
  ];
}

/**
 * A per-tool share card so pasting a link to one site (freescripture.org,
 * Luther's World, and so on) doesn't fall back to the generic homepage
 * promo. Same seal, same navy and gold, only the icon and the words change
 * by shelf and tool, matching the one-standard-treatment rule the rest of
 * the site follows: no per-product colors or marks.
 *
 * Note for any future edit here: Satori requires every element with more
 * than one child node to set an explicit `display: "flex"` (or "none").
 * `{`text ${value} text`}` (one child) is safe; `text {value} text` (three
 * children: two text nodes plus the expression) is not, unless the
 * surrounding element already declares display: flex.
 */
export default async function ToolOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
  id: string;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  const shelf = tool ? SHELVES.find((s) => s.id === tool.shelf) : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F8F6F2",
          padding: "68px 80px",
        }}
      >
        {/* seal + site name, small: this belongs to the family, not the star */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="40" height="40" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="#1D3A5F" stroke="#B8922F" strokeWidth="4" />
            <ellipse cx="50" cy="28" rx="14" ry="22" fill="#ffffff" />
            <ellipse cx="50" cy="28" rx="14" ry="22" fill="#ffffff" transform="rotate(72 50 50)" />
            <ellipse cx="50" cy="28" rx="14" ry="22" fill="#ffffff" transform="rotate(144 50 50)" />
            <ellipse cx="50" cy="28" rx="14" ry="22" fill="#ffffff" transform="rotate(216 50 50)" />
            <ellipse cx="50" cy="28" rx="14" ry="22" fill="#ffffff" transform="rotate(288 50 50)" />
            <path
              d="M50 42c-4-6-14-6-14 2c0 7 14 16 14 16s14-9 14-16c0-8-10-8-14-2z"
              fill="#9C3540"
            />
            <rect x="47" y="38" width="6" height="26" fill="#14110F" />
            <rect x="38" y="47" width="24" height="6" fill="#14110F" />
          </svg>
          <div style={{ display: "flex", fontSize: 20, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#5C6B6F" }}>
            {`A ${SITE_NAME} website`}
          </div>
        </div>

        {/* the tool itself: shelf icon, name, one plain line */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {shelf && (
            <div
              style={{
                display: "flex",
                width: 72,
                height: 72,
                borderRadius: 999,
                background: "rgba(29,58,95,0.08)",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ShelfIcon name={shelf.icon} />
            </div>
          )}
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
              color: "#1A2B30",
              maxWidth: 980,
            }}
          >
            {tool ? tool.name + (tool.wordmarkX ? "x" : "") : SITE_NAME}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1.4,
              color: "#3A4E54",
              maxWidth: 880,
            }}
          >
            {tool ? tool.description : "Free websites for everyday life."}
          </div>
        </div>

        {/* footer: audience + free/no-ads + address */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#B8922F",
            }}
          >
            Free · No ads
          </div>
          <div
            style={{
              display: "flex",
              width: 6,
              height: 6,
              borderRadius: 3,
              background: "#D9CBA3",
            }}
          />
          <div style={{ display: "flex", fontSize: 20, color: "#5C6B6F" }}>
            {tool ? tool.audience : SITE_NAME}
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              fontSize: 20,
              color: "#5C6B6F",
            }}
          >
            {tool ? tool.url : "hopeforamericans.net"}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
