import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ── canvas system (Sherwood cool-neutral palette) ──
        canvas: "#FAFBFB",
        sand: "#F6F8F8",
        paper: "#FAFBFB",
        stone: "#EFF2F3",
        "stone-2": "#DFE5E7",
        hairline: "#DAE1E3",
        line: "#EFF2F3",
        // ── ink (Sherwood teal-tinted ink) ──
        ink: "#1A2B30",
        "ink-2": "#3A4E54",
        "ink-3": "#5E7278",
        // ── navy token retargeted to Sherwood teal (kept as `navy` so components need no edits) ──
        navy: "#2A6475",
        "navy-deep": "#1D4E5C",
        "navy-soft": "#3D7D8F",
        // brand aliases kept so existing pages that reference `brand` keep working
        brand: "#2A6475",
        "brand-deep": "#1D4E5C",
        "brand-tint": "#EEF5F7",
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
        // DM Sans stays the HfA primary across the whole portfolio; JetBrains Mono for structural labels (Sherwood system)
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        // Sherwood two-radius system: 12px containers (cards), 8px controls (chips/buttons)
        tile: "12px",
        chip: "8px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(26,43,48,0.04), 0 4px 16px rgba(26,43,48,0.05)",
        "card-lift":
          "0 2px 4px rgba(26,43,48,0.04), 0 14px 32px rgba(42,100,117,0.10)",
        cta: "0 1px 2px rgba(42,100,117,0.25), inset 0 1px 0 rgba(255,255,255,0.12)",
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
      },
      animation: {
        livepulse: "livepulse 2.2s infinite",
        hfafade: "hfafade 0.25s ease",
        hfaslideup: "hfaslideup 0.35s cubic-bezier(0.22,1,0.36,1)",
        hfapop: "hfapop 0.25s ease",
      },
    },
  },
  plugins: [],
} satisfies Config;
