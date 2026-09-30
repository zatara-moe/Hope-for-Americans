import type { IconName } from "@/data/tools";

/** Inline icons, so nothing depends on an outside icon font loading. */
export function Icon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName | "arrow";
  className?: string;
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };
  switch (name) {
    case "faith":
      return (
        <svg {...common}>
          <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5c-.8 0-1.5-.7-1.5-1.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z" />
        </svg>
      );
    case "family":
      return (
        <svg {...common}>
          <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
        </svg>
      );
    case "help":
      return (
        <svg {...common}>
          <path d="M12 21s-6-5.5-6-10a6 6 0 0112 0c0 4.5-6 10-6 10z" />
          <circle cx="12" cy="11" r="2.2" />
        </svg>
      );
    case "explore":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" />
        </svg>
      );
    case "share":
      return (
        <svg {...common}>
          <path d="M12 3v12M7 8l5-5 5 5M5 15v4h14v-4" />
        </svg>
      );
    case "pray":
      return (
        <svg {...common}>
          <path d="M12 3c-1.5 2-2 3.2-2 4.5a2 2 0 004 0C14 6.2 13.5 5 12 3zM8 21h8M9 21v-6.5a3 3 0 016 0V21" />
        </svg>
      );
    case "learn":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0012 3z" />
        </svg>
      );
    case "soon":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" strokeDasharray="3 3" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common} strokeWidth={2}>
          <path d="M8 16L16 8M9 8h7v7" />
        </svg>
      );
  }
}
