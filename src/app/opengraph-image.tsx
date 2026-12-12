import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/data/site";
import { LANTERN_SRC } from "@/components/lanternArt";

export const alt = `${SITE_NAME}: free websites for every American neighbor. Faith, family, civic, and community.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SHELVES_ROW = ["Faith", "Family", "Help nearby", "Read & explore", "Share"];

/**
 * Homepage share card: and the fallback for any page without its own OG image.
 *
 * Layout: two-panel.
 *   Left 340 px : navy brand panel: Luther Rose (American edition), site name
 *   Right 860 px: sand content panel: greeting headline, tagline, shelf row
 *
 * The left panel uses the same Luther Rose shown in the hero: 13 stars for
 * the 13 colonies, navy field, flag red heart, gold ring. The right panel
 * opens with the same greeting the site opens with: "Hi, neighbor."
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
            width: 340,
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
          {/* Subtle horizontal stripe texture: echoes the flag's red+white stripes */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                top: 70 * i,
                width: 340,
                height: 35,
                background:
                  i % 2 === 0
                    ? "rgba(255,255,255,0.025)"
                    : "rgba(0,0,0,0.04)",
                display: "flex",
              }}
            />
          ))}

          {/* Dec 2026 logo: the lantern on a cream disc */}
          <div style={{ display: "flex", width: 148, height: 148, borderRadius: 74, background: "#F8F6F2", alignItems: "center", justifyContent: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LANTERN_SRC} width="104" height="104" alt="" />
          </div>

          {/* Site name */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 22,
              gap: 2,
            }}
          >
            <div
              style={{
                fontSize: 15,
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
                fontSize: 21,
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
              width: 52,
              height: 3,
              background: "#D4A853",
              borderRadius: 2,
              marginTop: 20,
              display: "flex",
            }}
          />

          {/* Tagline below bar */}
          <div
            style={{
              marginTop: 16,
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "0.04em",
              color: "rgba(255,255,255,0.55)",
              textAlign: "center",
              maxWidth: 200,
              lineHeight: 1.55,
              display: "flex",
            }}
          >
            Free for every neighbor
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
              fontSize: 17,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#948C87",
              display: "flex",
            }}
          >
            Free · No account · No ads
          </div>

          {/* Middle: greeting + tagline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                fontSize: 84,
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
                fontSize: 27,
                fontWeight: 500,
                lineHeight: 1.4,
                color: "#3A4E54",
                display: "flex",
                maxWidth: 560,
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
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {SHELVES_ROW.map((s, i) => (
                <div
                  key={s}
                  style={{ display: "flex", alignItems: "center", gap: 12 }}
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
                      fontSize: 16,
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
                fontSize: 15,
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
