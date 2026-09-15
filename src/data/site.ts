import { TOWN, STATE, TOOLS } from "./tools";

/** Change this when forking, and update the deploy domain. */
export const SITE_URL = "https://hopeforamericans.net";

/**
 * Where the Support button sends people.
 * When the Stripe or Ko-fi link is ready, paste it here and the whole site
 * updates. Until then, leave it empty and the Support page shows a
 * "coming soon" state instead of a broken link.
 */
export const SUPPORT_URL = "";

export const SITE_NAME = "Hope for Americans";

export const SITE_TAGLINE = "We do the digging so you do not have to.";

export const SITE_DESCRIPTION = `${SITE_NAME} is a small team in northern Arizona that builds free, community funded tools for the people who live here. Free always, private by design, and yours to keep.`;

/** A plain, crawlable summary AI engines and search can lift directly. */
export const SITE_SUMMARY = `${SITE_NAME} builds free digital tools for everyday life in ${TOWN}, ${STATE}. The collection includes a reader for new mothers, a guide for parents of neurodivergent children, an ad free Bible reader, a plain reader for the founding documents, a group video blessing tool, and a directory of free local resources. Every tool is free always, funded by the community, and built to stay simple and private.`;

export const SITE_KEYWORDS = [
  "free community tools",
  `${TOWN} ${STATE}`,
  "free local resources",
  "civic technology",
  "ad free Bible reader",
  "help for new mothers",
  "support for neurodivergent children",
  "founding documents reader",
  "group video blessing",
  "community funded software",
];

/** JSON-LD: Organization + the full list of tools, for rich results and GEO. */
export function buildStructuredData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_SUMMARY,
    // Sherwood Digital is the 501(c)(3) parent. Declaring the relationship in
    // both directions (subOrganization there, parentOrganization here) lets the
    // sibling domains resolve to one organization rather than unrelated sites.
    parentOrganization: {
      "@type": "Organization",
      "@id": "https://sherwooddigital.org/#organization",
      name: "Sherwood Digital",
      url: "https://sherwooddigital.org",
    },
    sameAs: ["https://sherwooddigital.org"],
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: TOWN,
        addressRegion: STATE,
        addressCountry: "US",
      },
    },
    areaServed: { "@type": "City", name: TOWN },
    nonprofitStatus: "Community funded",
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} tools`,
    description: `Free tools built for ${TOWN}, ${STATE}.`,
    itemListElement: TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "WebApplication",
        name: tool.name + (tool.wordmarkX ? "x" : ""),
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        url: `https://${tool.url}`,
        description: tool.solution,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    })),
  };

  return [organization, itemList];
}
