import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare (Nov 2026): OpenNext packages the site from Next's standalone
  // output. `npm run build` runs next build itself (so the link and meta
  // checks can run in between) and then `opennextjs-cloudflare build
  // --skipNextBuild`, so standalone has to be switched on here.
  output: "standalone",
};

export default nextConfig;
