import { ImageResponse } from "next/og";
import { sealDataUri } from "@/components/sealArt";
import { SITE_NAME } from "@/data/site";

export const runtime = "edge";
export const alt = `${SITE_NAME}: for faith, family, and the neighbor next to you.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SHELVES_ROW = ["Faith", "Family", "Help nearby", "Learn", "Share"];

/**
 * The homepage share card, and the fallback for any page that does not
 * define its own (see tools/[slug]/opengraph-image.tsx for the per-site
 * version). This is often the very first thing a stranger sees of Hope for
 * Americans, so it opens with the same greeting the site opens with, not a
 * feature list, and it sits on the site's own warm sand background rather
 * than a generic product-website grey.
 */
export default function OgImage() {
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
        {/* mark + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sealDataUri()} width={56} height={56} alt="" />
          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#5C6B6F",
            }}
          >
            {SITE_NAME}
          </div>
        </div>

        {/* the greeting, same one the site opens with */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.02,
              color: "#1A2B30",
            }}
          >
            Hi, neighbor.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 500,
              lineHeight: 1.4,
              color: "#3A4E54",
              maxWidth: 880,
            }}
          >
            For faith, family, and the neighbor next to you.
          </div>
        </div>

        {/* shelf categories row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {SHELVES_ROW.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              {i > 0 && (
                <div
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: 3,
                    background: "#D9CBA3",
                  }}
                />
              )}
              <div
                style={{
                  fontSize: 19,
                  fontWeight: 600,
                  letterSpacing: "0.03em",
                  color: "#B8922F",
                }}
              >
                {s}
              </div>
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              fontSize: 19,
              color: "#5C6B6F",
            }}
          >
            hopeforamericans.net
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
