import { TOWN, STATE, LIVE_TOOLS, TOOLS } from "./tools";

export const SITE_URL = "https://hopeforamericans.net";
export const SUPPORT_URL = "";
export const SITE_NAME = "Hope for Americans";
export const SITE_TAGLINE = "Free tools for everyday life, built for the people who need them.";

export const SITE_DESCRIPTION = `${SITE_NAME} is a small team in northern Arizona that builds free, community funded tools for the people who live here. Free always, built to stay that way, and yours to keep.`;

export const SITE_SUMMARY = `${SITE_NAME} builds free digital tools for everyday life in ${TOWN}, ${STATE}. The live collection includes a reader for new mothers, a guide for parents of neurodivergent children, an ad free Bible reader, a plain reader for the founding documents, a directory of free local resources, a numerology encyclopedia, and free puzzles for classic stories. More tools are in build, including a local food directory indexed by dish and allergen, a group video blessing tool, and a giving registry that routes donations directly to neighbors with nothing taken off the top. Every tool is free always, funded by the community, and built to stay that way.`;

export const SITE_KEYWORDS = [
  "free community tools",
  `${TOWN} ${STATE}`,
  "free local resources",
  "civic technology",
  "ad free Bible reader",
  "help for new mothers",
  "support for neurodivergent children",
  "founding documents reader",
  "free word search puzzles",
  "free numerology calculator",
  "community funded software",
];

export function toolUrl(slug: string) {
  return `${SITE_URL}/tools/${slug}`;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_SUMMARY,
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
}

export function buildToolListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} tools`,
    description: `Free tools built for ${TOWN}, ${STATE}.`,
    itemListElement: LIVE_TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "WebApplication",
        name: tool.name + (tool.wordmarkX ? "x" : ""),
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        url: `https://${tool.url}`,
        description: tool.solution,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    })),
  };
}

export function buildToolPageSchema(tool: (typeof TOOLS)[number]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.name + (tool.wordmarkX ? "x" : ""),
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      url: `https://${tool.url}`,
      description: tool.solution,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      creator: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Tools", item: `${SITE_URL}/tools` },
        { "@type": "ListItem", position: 3, name: tool.name + (tool.wordmarkX ? "x" : ""), item: toolUrl(tool.slug) },
      ],
    },
  ];
}
