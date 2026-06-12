import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // warm civic surface system
        sand: "#f4f1ea",
        paper: "#ffffff",
        line: "#ece7dd",
        ink: "#1f1c17",
        "ink-2": "#6b6459",
        "ink-3": "#9a9183",
        // brand voltage, held in reserve
        brand: "#1a5596",
        "brand-deep": "#123f73",
        "brand-tint": "#e6edf7",
        flag: "#d4322b",
        gold: "#b8924a",
        "gold-soft": "#f3e9d2",
        live: "#00c853",
        // per-tool accents (forkable: one value brands a card)
        "moe-sky": "#1f86b0",
        "mama-green": "#2d6a4f",
        "scripture-gold": "#7a4f02",
        "neighbor-terra": "#b85c38",
        "moe-red": "#ff4757",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        tile: "20px",
        chip: "15px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(31,28,23,0.04), 0 4px 16px rgba(31,28,23,0.05)",
        "card-lift": "0 2px 4px rgba(31,28,23,0.05), 0 10px 28px rgba(31,28,23,0.09)",
        "lead": "0 2px 6px rgba(26,85,150,0.12), 0 10px 28px rgba(26,85,150,0.14)",
        cta: "0 2px 8px rgba(26,85,150,0.25)",
        "cta-hover": "0 4px 14px rgba(26,85,150,0.32)",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
} satisfies Config;
