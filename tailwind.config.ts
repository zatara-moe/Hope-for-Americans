import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ── canvas system ──
        canvas: "#ffffff",
        sand: "#f4f1ea",
        paper: "#ffffff",
        stone: "#f2efe7",
        "stone-2": "#e7e3d9",
        hairline: "#dad6cc",
        line: "#ece7dd",
        // ── ink ──
        ink: "#191919",
        "ink-2": "#434343",
        "ink-3": "#7a7468",
        // ── navy: brand + action voltage ──
        navy: "#1b2a56",
        "navy-deep": "#142042",
        "navy-soft": "#2a3e6e",
        // brand aliases kept so existing pages that reference `brand` keep working
        brand: "#1b2a56",
        "brand-deep": "#142042",
        "brand-tint": "#e6edf7",
        // ── flag red: held in reserve (crisis only) ──
        flag: "#b11226",
        "flag-deep": "#9c1020",
        "flag-soft": "#fbeef0",
        "flag-line": "#f2d4d8",
        "flag-ink": "#7a1420",
        // ── accents retained for any legacy surfaces ──
        gold: "#b8924a",
        "gold-soft": "#f3e9d2",
        "moe-red": "#ff4757",
        // ── live status ──
        "live-dot": "#23a455",
        "live-soft": "#eaf2ec",
        "live-ink": "#1b6e3c",
        live: "#00c853",
      },
      fontFamily: {
        // DM Sans stays the HfA primary across the whole portfolio
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        tile: "20px",
        chip: "15px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(25,25,25,0.04), 0 4px 16px rgba(25,25,25,0.05)",
        "card-lift":
          "0 2px 4px rgba(25,25,25,0.04), 0 14px 32px rgba(27,42,86,0.10)",
        cta: "0 1px 2px rgba(27,42,86,0.25), inset 0 1px 0 rgba(255,255,255,0.12)",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      keyframes: {
        livepulse: {
          "0%": { boxShadow: "0 0 0 0 rgba(35,164,85,0.5)" },
          "70%": { boxShadow: "0 0 0 6px rgba(35,164,85,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(35,164,85,0)" },
        },
        hfafade: { from: { opacity: "0" }, to: { opacity: "1" } },
        hfaslideup: {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        hfapop: {
          from: { opacity: "0", transform: "scale(0.96)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        livepulse: "livepulse 2.2s infinite",
        hfafade: "hfafade 0.25s ease",
        hfaslideup: "hfaslideup 0.35s cubic-bezier(0.22,1,0.36,1)",
        hfapop: "hfapop 0.25s ease",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
