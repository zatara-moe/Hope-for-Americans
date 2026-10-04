import type { Metadata, Viewport } from "next";
// Fonts come from @fontsource packages rather than next/font/google so the
// build makes no network call.
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/dm-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
} from "@/data/site";

// Canonical and Open Graph URLs are set on each page (see pageMeta in
// site.ts), so no page inherits another page's address.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}, free websites for everyday life`,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "civic technology",
};

export const viewport: Viewport = {
  themeColor: "#1D3A5F",
  width: "device-width",
  initialScale: 1,
};

// Applies saved text size and easy-reading mode before first paint so the
// page never flashes at the wrong size or spacing on load.
const SIZE_SCRIPT = `try{var s=localStorage.getItem("hfa-size");if(s==="t2"||s==="t3")document.documentElement.classList.add(s);var r=localStorage.getItem("hfa-easy");if(r==="1")document.documentElement.classList.add("easy")}catch(_){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SIZE_SCRIPT }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
