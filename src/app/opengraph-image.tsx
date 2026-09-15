import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/data/site";
import { TOWN } from "@/data/tools";

export const runtime = "edge";
export const alt = `${SITE_NAME}, ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PROMISES = [
  "Free always",
  "Private by design",
  "Yours to keep",
  "Community-governed",
];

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
          background: "#F6F8F8",
          padding: "72px 80px",
        }}
      >
        {/* mark + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#2A6475",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="28" height="31" viewBox="0 0 20 22">
              <path
                d="M10 1L1 8h3l-3 5h4l-3 5h6v3h4v-3h6l-3-5h4l-3-5h3L10 1z"
                fill="#ffffff"
              />
            </svg>
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#1A2B30",
            }}
          >
            {SITE_NAME}
          </div>
        </div>

        {/* tagline */}
        <div
          style={{
            display: "flex",
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "#1A2B30",
            maxWidth: 900,
          }}
        >
          {SITE_TAGLINE}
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
                    background: "#C3D0D3",
                  }}
                />
              )}
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "#5E7278",
                }}
              >
                {p}
              </div>
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              fontSize: 22,
              color: "#5E7278",
            }}
          >
            {TOWN}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
