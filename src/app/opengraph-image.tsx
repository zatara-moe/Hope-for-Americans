import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/data/site";

export const runtime = "edge";
export const alt = `${SITE_NAME}: free tools for every American neighbor — faith, family, civic, and community.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SHELVES_ROW = ["Faith", "Family", "Help nearby", "Learn", "Share"];

/**
 * Homepage share card — and the fallback for any page without its own OG image.
 *
 * Layout: two-panel.
 *   Left 360 px  — navy brand panel: amber star, site name, amber accent bar
 *   Right 840 px — sand content panel: greeting headline, tagline, shelf row
 *
 * The left panel echoes the American flag's canton (navy + stars) while the
 * amber gold keeps the brand warm and welcoming. The greeting is the same one
 * the site opens with: "Hi, neighbor." — before any feature list.
 */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          background: "#F8F6F2",
        }}
      >
        {/* ── LEFT: navy brand panel ── */}
        <div
          style={{
            width: 360,
            height: 630,
            flexShrink: 0,
            background: "#1D3A5F",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 0,
            position: "relative",
          }}
        >
          {/* Subtle horizontal stripe texture — echoes the flag's red+white stripes
              but rendered as alternating light/dark navy bars at low opacity       */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                top: 70 * i,
                width: 360,
                height: 35,
                background:
                  i % 2 === 0
                    ? "rgba(255,255,255,0.025)"
                    : "rgba(0,0,0,0.04)",
                display: "flex",
              }}
            />
          ))}

          {/* Star mark — amber 5-pointed star, the favicon motif at OG scale */}
          <svg
            width="96"
            height="96"
            viewBox="0 0 100 100"
            style={{ display: "flex" }}
          >
            {/* Amber star */}
            <polygon
              points="50,20 57.05,40.29 78.53,40.73 61.41,53.71 67.63,74.27 50,62 32.37,74.27 38.59,53.71 21.47,40.73 42.95,40.29"
              fill="#D4A853"
            />
            {/* Subtle white outline for depth */}
            <polygon
              points="50,20 57.05,40.29 78.53,40.73 61.41,53.71 67.63,74.27 50,62 32.37,74.27 38.59,53.71 21.47,40.73 42.95,40.29"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2.5"
            />
          </svg>

          {/* Site name — small-caps treatment */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 20,
              gap: 2,
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.9)",
                display: "flex",
              }}
            >
              HOPE FOR
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#ffffff",
                display: "flex",
              }}
            >
              AMERICANS
            </div>
          </div>

          {/* Amber accent bar */}
          <div
            style={{
              width: 56,
              height: 3,
              background: "#D4A853",
              borderRadius: 2,
              marginTop: 22,
              display: "flex",
            }}
          />

          {/* Tagline below bar */}
          <div
            style={{
              marginTop: 18,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.04em",
              color: "rgba(255,255,255,0.55)",
              textAlign: "center",
              maxWidth: 220,
              lineHeight: 1.55,
              display: "flex",
              textWrap: "balance",
            }}
          >
            Free websites for every neighbor
          </div>
        </div>

        {/* ── RIGHT: sand content panel ── */}
        <div
          style={{
            flex: 1,
            height: 630,
            padding: "62px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#F8F6F2",
          }}
        >
          {/* Top label */}
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#948C87",
              display: "flex",
            }}
          >
            Free for every American — no account, no ads
          </div>

          {/* Middle: greeting + tagline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontSize: 86,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.0,
                color: "#1A2B30",
                display: "flex",
              }}
            >
              Hi, neighbor.
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#3A4E54",
                display: "flex",
                maxWidth: 580,
              }}
            >
              For every neighbor. Faith, family, and the life in between.
            </div>
          </div>

          {/* Bottom: shelf categories + URL */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Shelf row */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {SHELVES_ROW.map((s, i) => (
                <div
                  key={s}
                  style={{ display: "flex", alignItems: "center", gap: 14 }}
                >
                  {i > 0 && (
                    <div
                      style={{
                        width: 4,
                        height: 4,
                        borderRadius: 2,
                        background: "#D9CBA3",
                        display: "flex",
                      }}
                    />
                  )}
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      letterSpacing: "0.02em",
                      color: "#86651C",
                      display: "flex",
                    }}
                  >
                    {s}
                  </div>
                </div>
              ))}
            </div>

            {/* URL */}
            <div
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: "#5C6B6F",
                display: "flex",
              }}
            >
              hopeforamericans.net
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
