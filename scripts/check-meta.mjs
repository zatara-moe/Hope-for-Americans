#!/usr/bin/env node
/**
 * META GUARD
 * ==========
 * Checks that every built page makes a clean, distinct claim about itself in
 * its <title> and meta description.
 *
 * Ported from the Digital Lutheran Church build guards. DLC's version also
 * checks for descriptions promising a full text the body withholds, which is
 * specific to a library site. The checks kept here are the ones that apply to
 * any site:
 *
 *  1. Missing title or description. Fails the build. A page with no description
 *     hands the snippet-writing job to the search engine, which will pull an
 *     arbitrary sentence out of the body.
 *  2. Residual HTML tags leaking into a description, which happens whenever a
 *     blurb carrying typographic markup is sliced straight into a meta tag.
 *     Fails the build.
 *  3. Two pages sharing a title or a description. Warns only. Duplicates are
 *     not an error in themselves, but they mean two URLs are competing for the
 *     same query and search engines must guess which one to show, usually the
 *     wrong one.
 *  4. Title and description length. Warns only. A long one is a truncated
 *     result listing, not a false statement.
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const APP = ".next/server/app";

const RED = "\u001b[31m";
const YELLOW = "\u001b[33m";
const DIM = "\u001b[2m";
const RESET = "\u001b[0m";

if (!existsSync(APP)) {
  console.error(`${RED}✗ Meta: no build output at ${APP}. Run next build first.${RESET}`);
  process.exit(1);
}

// Google renders roughly 60-70 characters of a title and about 155 of a
// description before truncating. Every title here carries a " · Hope for Americans" suffix, which is 22 characters of the budget.
const TITLE_MAX = 70;
const DESC_MAX = 160;
const DESC_MIN = 50;

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, acc);
    else if (entry.endsWith(".html")) acc.push(full);
  }
  return acc;
}

const pages = walk(APP).filter((f) => !f.endsWith("_not-found.html"));
const errors = [];
const warnings = [];

const titles = new Map();
const descriptions = new Map();

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const rel = file.slice(APP.length + 1).replace(/\.html$/, "");
  const route = rel === "index" ? "/" : `/${rel}`;

  const titleMatch = html.match(/<title>(.*?)<\/title>/s);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/);

  const title = titleMatch?.[1]?.trim();
  const description = descMatch?.[1]?.trim();

  if (!title) {
    errors.push(`${route} has no <title>`);
  } else {
    if (title.length > TITLE_MAX) {
      warnings.push(`${route} title is ${title.length} chars (over ${TITLE_MAX})`);
    }
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(route);
  }

  if (!description) {
    errors.push(`${route} has no meta description`);
  } else {
    if (/<[a-z/]/i.test(description)) {
      errors.push(`${route} description contains HTML: ${description.slice(0, 60)}`);
    }
    if (description.length > DESC_MAX) {
      warnings.push(`${route} description is ${description.length} chars (over ${DESC_MAX})`);
    }
    if (description.length < DESC_MIN) {
      warnings.push(`${route} description is only ${description.length} chars (under ${DESC_MIN})`);
    }
    if (!descriptions.has(description)) descriptions.set(description, []);
    descriptions.get(description).push(route);
  }
}

for (const [title, routes] of titles) {
  if (routes.length > 1) {
    warnings.push(`${routes.length} pages share the title "${title.slice(0, 50)}": ${routes.join(", ")}`);
  }
}
for (const [desc, routes] of descriptions) {
  if (routes.length > 1) {
    warnings.push(`${routes.length} pages share a description: ${routes.join(", ")}`);
  }
}

for (const w of warnings) console.warn(`${YELLOW}  ! ${w}${RESET}`);

if (errors.length > 0) {
  console.error(`${RED}✗ Meta: ${errors.length} problem(s).${RESET}\n`);
  for (const e of errors) console.error(`  ${e}`);
  console.error("");
  process.exit(1);
}

console.log(
  `${DIM}✓ Meta: ${pages.length} pages, all have a title and description${warnings.length ? `; ${warnings.length} warning(s)` : ""}.${RESET}`
);
