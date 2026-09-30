import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/data/site";

export const runtime = "edge";
export const alt = `${SITE_NAME}: Hi, neighbor. Nine free websites, no ads, nothing sold.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PROMISES = ["Free always", "No ads", "Nothing sold"];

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
          <svg width="56" height="56" viewBox="0 0 100 100">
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
            Nine free websites for the moments that matter. No ads. Nothing
            sold.
          </div>
        </div>

        {/* promises row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {PROMISES.map((p, i) => (
            <div key={p} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              {i > 0 && (
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    background: "#D9CBA3",
                  }}
                />
              )}
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#B8922F",
                }}
              >
                {p}
              </div>
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              fontSize: 20,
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
