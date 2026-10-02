import type { Metadata } from "next";
import { TOWN, STATE, TOOLS, FAQ, SHELVES, getTool, type Tool, type Faq } from "./tools";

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

export const SITE_TAGLINE = "For every neighbor. Faith, family, and the life in between.";

export const SITE_DESCRIPTION =
  "Free tools for every American — whatever you need, whoever you are. A new parent guide, the founding documents, local help, a Bible reader, and more. No account, no ads, and nothing to prove.";

/** A plain, crawlable summary AI engines and search can lift directly. */
export const SITE_SUMMARY = `${SITE_NAME} is a collection of free websites for everyday American life. It is built for every neighbor — indigenous, immigrant, longtime resident, or new citizen — and is supported by a Lutheran philosophy: what we receive as a gift, we give as one. The collection includes a directory of free local resources in ${TOWN}, ${STATE}, a guide for new mothers, a guide for parents of neurodivergent children, the founding documents in full, a numerology site, a free Bible reader, a Small Catechism study site with a Spanish edition, a daily prayer community, and free publishing help. Every site opens in seconds, requires no account, and works on any device.`;

export const SITE_KEYWORDS = [
  "free websites for every American",
  "ad free websites",
  "free Bible reader no ads",
  "Small Catechism study",
  "confirmation class study guide",
  "Lutheran daily prayer",
  "digital Lutheran church online",
  "help for new mothers",
  "answers for new moms at 3am",
  "support for neurodivergent children",
  "quiz for parents of autism ADHD",
  "free local resources Flagstaff Arizona",
  "founding documents reader",
  "read the Constitution online free",
  "civics study for new citizens",
  "free resources for immigrants",
  "naturalization study guide",
  "Pythagorean numerology birth chart",
  "free publishing help for authors",
];

/** Canonical, Open Graph and Twitter tags for one page. */
export function pageMeta({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const full = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: full,
      description,
      url: path,
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: full, description },
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

function toolEntity(tool: Tool) {
  const base = {
    "@type": tool.schemaType,
    name: tool.name + (tool.wordmarkX ? "x" : ""),
    url: `https://${tool.url}`,
    description: tool.description,
  };
  if (tool.schemaType === "WebApplication") {
    return {
      ...base,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    };
  }
  return base;
}

/** FAQPage schema from a list of questions. */
export function buildFaqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** JSON-LD for the home page: organization, website, tool list, FAQ. */
export function buildHomeData() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_SUMMARY,
    // Sherwood Digital is one of the projects under Hope for Americans.
    subOrganization: {
      "@type": "Organization",
      name: "Sherwood Digital",
      url: "https://sherwooddigital.org",
    },
    foundingLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: TOWN,
        addressRegion: STATE,
        addressCountry: "US",
      },
    },
    areaServed: { "@type": "Country", name: "United States" },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  };

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} websites`,
    itemListElement: TOOLS.map((tool, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/tools/${tool.slug}`,
      item: toolEntity(tool),
    })),
  };

  return [organization, website, itemList, buildFaqSchema(FAQ)];
}

/** JSON-LD for one tool page: breadcrumb, the site itself, its FAQ. */
export function buildToolData(tool: Tool) {
  const shelf = SHELVES.find((s) => s.id === tool.shelf);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: shelf?.title ?? "Websites",
        item: `${SITE_URL}/#shelf-${tool.shelf}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tool.name + (tool.wordmarkX ? "x" : ""),
        item: `${SITE_URL}/tools/${tool.slug}`,
      },
    ],
  };
  const entity = {
    "@context": "https://schema.org",
    ...toolEntity(tool),
    isPartOf: { "@id": ORG_ID },
  };
  return [breadcrumb, entity, buildFaqSchema(tool.faqs)];
}

export { getTool };
