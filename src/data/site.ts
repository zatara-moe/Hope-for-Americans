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

/** The person who builds the hub. Credited in the footer with his signature. */
export const MAKER = {
  name: "David Zatara",
  url: "https://davidzatara.com/",
  signature: "/david-zatara-signature.svg",
};

/** Sherwood Digital, shown on Who builds these as the free publishing work. Not the footer credit. */
export const DEVELOPER = {
  name: "Sherwood Digital",
  url: "https://sherwooddigital.org",
  icon: "/sites/sherwood-digital/icon.png",
};

export const SITE_TAGLINE = "For every neighbor. Faith, family, and the life in between.";

export const SITE_DESCRIPTION =
  "Free websites for every American: Bible stories for kids, help for mothers, neurodivergent guides, road trip games, the founding documents, a Bible reader.";

/** A plain, crawlable summary AI engines and search can lift directly. */
export const SITE_SUMMARY = `${SITE_NAME} is a family of free websites for everyday American life, built by a small team of volunteers. It is made for every neighbor, whether indigenous, immigrant, longtime resident, or new citizen. The people behind it come from the Lutheran tradition and build on one simple idea: what we receive as a gift, we give as one. Everyone is welcome, whatever they believe. The collection includes interactive Bible stories for kids ages 4 to 12 (Fable Pixels), a plain Bible reader (Free Scripture), a Small Catechism study site with a Spanish edition (Luther's World), daily prayer online (Digital Lutheran Church), plain answers for mothers across the U.S. with a Spanish edition (Mama Shepherd), guides for parents of neurodivergent children and for autistic adults with a Spanish edition (MOEx), free car games for one shared tablet that work offline (Road Trip Games), a directory of free local help in ${TOWN}, ${STATE} (Shepherd Flagstaff), the founding documents in full (Free Constitution), and a numerology site (Numbers World). Every site is free, has no ads, needs no account, and works on any device. Hope for Americans is built by David Zatara (davidzatara.com).`;

export const SITE_KEYWORDS = [
  "free websites for every American",
  "interactive Bible stories for kids",
  "free Bible app for kids no ads",
  "resources for autistic adults late diagnosis",
  "help for mothers in Spanish",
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
  "road trip games for kids no ads",
  "offline car games tablet",
  "road trip bingo free",
  "free local resources Flagstaff Arizona",
  "founding documents reader",
  "read the Constitution online free",
  "civics study for new citizens",
  "free resources for immigrants",
  "naturalization study guide",
  "Pythagorean numerology birth chart",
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
    logo: `${SITE_URL}/icon.svg`,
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
    // David Zatara builds the hub; he is credited, not listed.
    creator: { "@type": "Person", name: MAKER.name, url: MAKER.url },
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
