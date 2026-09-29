import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ── canvas system (warm neutral palette) ──
        canvas: "#FDFCFA",
        sand: "#F8F6F2",
        paper: "#FDFCFA",
        stone: "#F0EEED",
        "stone-2": "#E3DFDD",
        hairline: "#DDD8D5",
        line: "#F0EEED",
        // ── ink (warm-tinted ink) ──
        ink: "#1A2B30",
        "ink-2": "#3A4E54",
        "ink-3": "#5C6B6F",
        // ── navy token retargeted to Sherwood teal (kept as `navy` so components need no edits) ──
        navy: "#2A6475",
        "navy-deep": "#1D4E5C",
        "navy-soft": "#3D7D8F",
        // brand aliases kept so existing pages that reference `brand` keep working
        brand: "#2A6475",
        "brand-deep": "#1D4E5C",
        "brand-tint": "#EEF5F7",
        // ── warm accent: amber for emotional moments ──
        amber: "#D4A853",
        "amber-soft": "#FBF5E8",
        "amber-deep": "#B8922F",
        // ── shelf tints: subtle background washes per shelf ──
        "tint-faith": "#FDF8EE",
        "tint-family": "#FDF1F0",
        "tint-help": "#EFF6F0",
        "tint-explore": "#EEF4FA",
        "tint-share": "#FDF5EE",
        // ── flag red: reserved for the MOEx wordmark "x" only ──
        flag: "#b11226",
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
    },
  },
  plugins: [],
} satisfies Config;
