/**
 * INTERNAL LINK GUARD
 * ===================
 * Fails the build if any prerendered page links to an internal address that
 * does not exist in the build.
 *
 * Ported from the Digital Lutheran Church build guards. Adapted for Next.js,
 * which writes prerendered pages as flat files (.next/server/app/support.html)
 * rather than Astro's directory form (dist/support/index.html).
 *
 * WHY THIS EXISTS HERE
 * --------------------
 * The tool grid, the projects list, and the saved-tools nav all build their
 * links from data in src/data/tools.ts. Removing an entry, renaming a slug, or
 * changing an anchor id silently breaks every link pointing at it. Nothing else
 * checks that.
 *
 * WHAT IT CHECKS
 * --------------
 * Every href and src starting with "/" in every prerendered page, resolved
 * against the routes Next actually built plus the files in public/. Anchors,
 * query strings, mailto, tel and off-site links are not its business.
 *
 * VERIFYING IT WORKS
 * ------------------
 * Add href="/does-not-exist" to any page and rebuild. If the build passes, this
 * guard is not wired in, which is the condition it was written to prevent.
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative, sep } from "node:path";

const APP = ".next/server/app";
const PUBLIC = "public";

const RED = "\u001b[31m";
const DIM = "\u001b[2m";
const RESET = "\u001b[0m";

if (!existsSync(APP)) {
  console.error(`${RED}✗ Internal links: no build output at ${APP}. Run next build first.${RESET}`);
  process.exit(1);
}

/** Every prerendered .html file in the build. */
function walkHtml(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walkHtml(full, acc);
    else if (entry.endsWith(".html")) acc.push(full);
  }
  return acc;
}

const pages = walkHtml(APP);

/** The set of routes that exist, derived from the built filenames. */
const routes = new Set(["/"]);
for (const file of pages) {
  const rel = relative(APP, file).replace(/\.html$/, "").split(sep).join("/");
  routes.add(rel === "index" ? "/" : `/${rel}`);
}

/**
 * Routes Next serves that are not prerendered .html files: route handlers and
 * dynamic image routes. Listed explicitly so a typo in one still fails.
 */
const KNOWN_ROUTES = new Set(["/robots.txt", "/sitemap.xml", "/opengraph-image", "/icon.svg", "/apple-icon.png"]);

function resolves(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (clean === "" || clean === "/") return true;

  const normalized = clean.endsWith("/") && clean !== "/" ? clean.slice(0, -1) : clean;

  if (routes.has(normalized) || KNOWN_ROUTES.has(normalized)) return true;

  // Static assets live in public/ and are served from the root.
  if (extname(normalized)) return existsSync(join(PUBLIC, normalized));

  return false;
}

const broken = [];

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const rel = relative(APP, file).replace(/\.html$/, "").split(sep).join("/");
  const route = rel === "index" ? "/" : `/${rel}`;
  const seen = new Set();

  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const href = m[1];
    if (href.startsWith("//")) continue; // protocol-relative, off-site
    if (href.startsWith("/_next/")) continue; // build assets, hashed
    if (seen.has(href)) continue;
    seen.add(href);
    if (!resolves(href)) broken.push({ route, href });
  }
}

if (broken.length > 0) {
  console.error(`${RED}✗ Internal links: ${broken.length} link(s) point at routes that were not built.${RESET}\n`);
  const byHref = new Map();
  for (const b of broken) {
    if (!byHref.has(b.href)) byHref.set(b.href, []);
    byHref.get(b.href).push(b.route);
  }
  for (const [href, routeList] of byHref) {
    console.error(`  ${href}`);
    console.error(`      linked from: ${routeList.join(", ")}`);
  }
  console.error("");
  process.exit(1);
}

console.log(`${DIM}✓ Internal links: ${pages.length} pages checked; every internal link resolves to a built route.${RESET}`);
