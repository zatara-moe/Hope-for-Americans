/**
 * Everything that changes on the site lives in this file.
 *
 * Voice rules for every string here: sentence case, one idea per sentence,
 * plain words at an 8th grade level, no metaphor to decode, no em dashes.
 */

export type IconName =
  | "faith"
  | "family"
  | "help"
  | "explore"
  | "share"
  | "soon";

export type ShelfId = "faith" | "family" | "help" | "explore" | "share";

/** A shelf groups sites by what a visitor wants to do. */
export type Shelf = {
  id: ShelfId;
  title: string;
  /** One plain sentence. Crawlable, and read aloud by screen readers. */
  sub: string;
  icon: IconName;
};

export const SHELVES: Shelf[] = [
  {
    id: "faith",
    title: "Faith",
    sub: "When you want to read the Bible, learn what Lutherans believe, or just pray.",
    icon: "faith",
  },
  {
    id: "family",
    title: "Family",
    sub: "For the 3 a.m. questions, the new diagnosis, and the moments when you don't know where to turn.",
    icon: "family",
  },
  {
    id: "help",
    title: "Help nearby",
    sub: "When you need food, shelter, or care in your town and don't know where to start.",
    icon: "help",
  },
  {
    id: "explore",
    title: "Read and explore",
    sub: "Read the founding documents, explore numerology, or follow your curiosity — no fee to go further.",
    icon: "explore",
  },
  {
    id: "share",
    title: "Share what you know",
    sub: "You know something worth sharing. We help you turn it into a book, a podcast, or a course.",
    icon: "share",
  },
];

export type Faq = { q: string; a: string };

export type Tool = {
  /** URL slug for the page on this site: /tools/<slug> */
  slug: string;
  name: string;
  /** Renders a small superscript "x" after the name (MOEx) */
  wordmarkX?: boolean;
  shelf: ShelfId;
  /** Small label on the tile: the verb or the audience. */
  kind: string;
  /** Plain description. First thing a stranger reads, so say what it is. */
  description: string;
  /** "For ..." line under the description. */
  audience: string;
  /** The first thing to do after the site opens. One short, calm instruction. */
  firstStep: string;
  /** Page title, 48 characters or fewer (the site name is added after it). */
  seoTitle: string;
  /** Address without https://, e.g. "freescripture.org" */
  url: string;
  /** Optional second door into the same site, e.g. the Spanish edition. */
  also?: { label: string; url: string };
  /**
   * Schema.org type for the site. Apps are WebApplication, a community site is
   * WebSite, and a service is Organization.
   */
  schemaType: "WebApplication" | "WebSite" | "Organization";
  /** The problem, in one plain moment. */
  moment: string;
  /** What it does, stated as fact. */
  solution: string;
  /** What the big players structurally cannot do here. */
  why?: string;
  /** Why this exists, in the analyst voice. Optional. */
  fieldNote?: string;
  /** Answers people actually ask. Rendered on the page and as FAQ schema. */
  faqs: Faq[];
};

/** Edit TOWN to fork the library to a new community. */
export const TOWN = "Flagstaff";
export const STATE = "Arizona";

export const TOOLS: Tool[] = [
  // ── Faith ─────────────────────────────────────────────
  {
    slug: "free-scripture",
    name: "Free Scripture",
    shelf: "faith",
    kind: "Read",
    description:
      "A free Bible reader with three translations and full search. No ads and no sign-up.",
    audience: "For anyone who wants to read",
    firstStep: "Pick a book, or type any word into search.",
    seoTitle: "Free Scripture: read the Bible with no ads",
    url: "freescripture.org",
    schemaType: "WebApplication",
    moment:
      "You open a Bible app to read, and first you have to get past the pop-ups, the sign-up, and the trackers.",
    solution:
      "Just the text. Three translations, full search built in. Read it the way it was written, at your own pace.",
    why: "Most Bible apps make money from your attention, so they are built to keep you tapping, not reading.",
    fieldNote:
      "No deep reason here, just a better room to read in. Most Bible apps are built to keep you tapping. This one is built to let you read, and then put the phone down.",
    faqs: [
      {
        q: "Is Free Scripture really free?",
        a: "Yes. There are no ads, no sign-up and no tracking. The text is all there is.",
      },
      {
        q: "Which translations does it have?",
        a: "Three translations. Open the site to see the current list.",
      },
      {
        q: "Can I search the text?",
        a: "Yes. Full search is built in.",
      },
    ],
  },
  {
    slug: "luthers-world",
    name: "Luther's World",
    shelf: "faith",
    kind: "Learn",
    description:
      "Lessons, games and a plain-language glossary. Tap any church word to see what it means.",
    audience: "For confirmation, newcomers and neurodivergent learners",
    firstStep: "Pick a lesson. Tap any word you don't know.",
    seoTitle: "Luther's World: learn the Small Catechism",
    url: "luthersworld.com",
    also: { label: "Also in Spanish", url: "luthersworld.com/es" },
    schemaType: "WebApplication",
    moment:
      "You want to understand what Lutherans believe, and most of what you find is written for people who already know the words.",
    solution:
      "Lessons on the Creeds, the Ten Commandments, the Lord's Prayer, Baptism and Communion. Tap any church word to see what it means. Answer by typing, picking or drawing, at your own speed.",
    why: "Most study programs assume one pace and one way to answer. This one has no timers, lets you listen to the text, and gives you more than one way to answer.",
    fieldNote:
      "Confirmation material is usually written for a classroom and a schedule. This is meant to be picked up at any age, at any time, by someone with or without a church behind them.",
    faqs: [
      {
        q: "Who is Luther's World for?",
        a: "Confirmation students, young adults, people new to faith, and learners who need a calmer, clearer way to study. It has no timers and every church word can be tapped for a plain explanation.",
      },
      {
        q: "Is it available in Spanish?",
        a: "Yes. The Creeds, the Small Catechism and the core lessons are in Spanish, translated from Luther's German. More is being added.",
      },
      {
        q: "Does it replace a printed Bible?",
        a: "No. It works beside the printed Bible your church uses, and it points to Scripture rather than reprinting it.",
      },
    ],
  },
  {
    slug: "digital-lutheran-church",
    name: "Digital Lutheran Church",
    shelf: "faith",
    kind: "Pray",
    description:
      "Daily prayer, the appointed readings and a library of Lutheran writing, all in one place.",
    audience: "For anyone who wants to pray daily",
    firstStep: "Open today's prayer and the readings for the day.",
    seoTitle: "Digital Lutheran Church: daily prayer online",
    url: "digitallutheranchurch.com",
    schemaType: "WebSite",
    moment:
      "Praying every day on your own is hard to keep up, and most church websites only tell you when Sunday is.",
    solution:
      "Daily prayer, the appointed readings for the day, and a library of Lutheran writing where every quotation is checked against its source.",
    why: "A congregation's website has to serve its own building. This one exists to be a place to pray on any day, from anywhere.",
    faqs: [
      {
        q: "What is a digital worshiping community?",
        a: "A group that prays and reads together online instead of in one building. Digital Lutheran Church offers daily prayer, the appointed readings and a library of Lutheran writing.",
      },
      {
        q: "What are the appointed readings?",
        a: "The Scripture passages set for each day and Sunday of the church year, so many congregations read the same texts together.",
      },
    ],
  },

  // ── Family ────────────────────────────────────────────
  {
    slug: "mama-shepherd",
    name: "Mama Shepherd",
    shelf: "family",
    kind: "New mothers",
    description:
      "The plain answer, the local help and a verse for the hard moment, sorted by your baby's age.",
    audience: "For new mothers",
    firstStep: "Choose your baby's age, then your question.",
    seoTitle: "Mama Shepherd: answers for new mothers",
    url: "mamashepherd.com",
    schemaType: "WebApplication",
    moment:
      "At 3 in the morning with a new baby, the answers you find are written for everyone and meant for no one.",
    solution:
      "The plain answer, the help that is actually here in town, and a verse for the hard moment. Sorted by your baby's age.",
    why: "A national parenting app cannot point you to the lactation nurse two miles away, and it makes its money off knowing you are awake.",
    faqs: [
      {
        q: "Who is Mama Shepherd for?",
        a: "New mothers who want a plain answer at any hour, sorted by their baby's age.",
      },
      {
        q: "Does it list local help?",
        a: "Yes. It points to help in Flagstaff, Arizona, alongside each answer.",
      },
      {
        q: "Does it replace my doctor?",
        a: "No. It gives plain answers and points to local help. For anything urgent about your baby's health, call your doctor.",
      },
    ],
  },
  {
    slug: "moex",
    name: "MOE",
    wordmarkX: true,
    shelf: "family",
    kind: "Parents",
    description:
      "Answer a few questions. We'll show you which of six profiles fits your child and the right questions to ask any provider.",
    audience: "For parents of neurodivergent children",
    firstStep: "Start the short quiz. There are no wrong answers.",
    seoTitle: "MOEx: a quiz for parents of neurodivergent kids",
    url: "ilovemoe.com",
    schemaType: "WebApplication",
    moment:
      "A diagnosis arrives, and then come months of phone calls, waitlists, and no map for what your child actually needs.",
    solution:
      "A few questions point to which of six profiles fits your child, what helps them, and the right questions to ask any provider before you commit.",
    why: "The systems that diagnose your child are not built to hand you a plain map afterward. We are.",
    fieldNote:
      "ABA is one of the most fraud-exposed categories in children's services. Families wait months for a diagnosis, then pay thousands, often with no clear way to tell a careful provider from a predatory one. MOEx is a free first step: understand your child and learn the right questions before anyone asks for a deposit. It is the tipping point of a larger free-resource project, not the end of it.",
    faqs: [
      {
        q: "What does the MOEx quiz do?",
        a: "A few questions point to which of six profiles fits your child, what helps them, and the questions to ask any provider.",
      },
      {
        q: "Is the quiz a diagnosis?",
        a: "No. It is a free first step to understand your child and prepare your questions. A diagnosis comes from a qualified provider.",
      },
    ],
  },

  // ── Help nearby ───────────────────────────────────────
  {
    slug: "shepherd-flagstaff",
    name: "Shepherd Flagstaff",
    shelf: "help",
    kind: "Flagstaff, Arizona",
    description:
      "Food, shelter, money help and health care, all in one place.",
    audience: "For people in Flagstaff",
    firstStep: "Pick what you need: food, shelter, money or health care.",
    seoTitle: "Shepherd Flagstaff: free local help",
    url: "shepherdflagstaff.com",
    schemaType: "WebApplication",
    moment:
      "When you need help in Flagstaff, the hardest part is often just knowing where to start.",
    solution:
      "Every free local resource in one place. Food, shelter, money help, and health care, each one current and ready to call.",
    why: "A search engine sells the top spot to whoever pays. This list answers to the town, not to advertisers.",
    fieldNote:
      "As benefits like SNAP tighten, the help that remains gets harder to find, and the top search results are often whoever paid to be there. This is a plain list of what is actually available in town, each entry carrying the date it was last checked. No ranking for sale.",
    faqs: [
      {
        q: "What kinds of help are listed?",
        a: "Food, shelter, money help and health care in Flagstaff, Arizona.",
      },
      {
        q: "How current is the list?",
        a: "Each entry carries the date it was last checked.",
      },
    ],
  },

  // ── Read and explore ──────────────────────────────────
  {
    slug: "free-constitution",
    name: "Free Constitution",
    shelf: "explore",
    kind: "Read",
    description:
      "The founding documents in full, searchable and in plain order.",
    audience: "For anyone curious what they say",
    firstStep: "Search a word, or start at the beginning.",
    seoTitle: "Free Constitution: read the founding documents",
    url: "freeconstitution.org",
    schemaType: "WebApplication",
    moment:
      "The founding documents shape a lot of arguments, and almost no one has actually sat down and read them.",
    solution:
      "The full text, searchable and in plain order, so you can find a passage and read what it really says for yourself.",
    why: "The text stands on its own here. You read the documents and decide what they say, with nothing steering you.",
    faqs: [
      {
        q: "What is on Free Constitution?",
        a: "The founding documents in full, searchable and in plain order.",
      },
      {
        q: "Does it include commentary?",
        a: "No. The text stands on its own so you can read it and decide what it says.",
      },
    ],
  },
  {
    slug: "numbers-world",
    name: "Numbers World",
    shelf: "explore",
    kind: "Explore",
    description:
      "Build your birth chart, explore the nine numbers and decode any date. The whole Pythagorean system, with every step explained.",
    audience: "For the curious",
    firstStep: "Enter your birth date and watch your chart build.",
    seoTitle: "Numbers World: Pythagorean numerology, explained",
    url: "numbersworld.org",
    schemaType: "WebApplication",
    moment:
      "You look up numerology and land in a maze of pop-ups, paywalls, and vague one-liners designed to keep you clicking.",
    solution:
      "The full Pythagorean system in one place. Enter your birth date and watch the chart build itself, step by step, with the reasoning visible.",
    why: "Most numerology sites are built to sell readings. This one is built to teach you the system so you can read it yourself.",
    fieldNote:
      "No systemic issue here. Just a subject people are curious about, buried under ad-heavy sites that gate the interesting parts behind paywalls. We built a cleaner room for it.",
    faqs: [
      {
        q: "Which numerology system does it use?",
        a: "The Pythagorean system, with the reasoning shown at each step.",
      },
      {
        q: "Is anything behind a paywall?",
        a: "No. Nothing is gated, and there are no ads.",
      },
    ],
  },

  // ── Share what you know ───────────────────────────────
  {
    slug: "sherwood-digital",
    name: "Sherwood Digital",
    shelf: "share",
    kind: "Publish free",
    description:
      "We help you turn what you know into a book, podcast or course. It costs you nothing.",
    audience: "For people with something to share and no budget",
    firstStep: "Tell us what you want to make.",
    seoTitle: "Sherwood Digital: publish a book or podcast free",
    url: "sherwooddigital.org",
    schemaType: "Organization",
    moment:
      "You know something worth sharing, and publishing it costs thousands of dollars you do not have.",
    solution:
      "We turn what you know into a book, a podcast, a course or a shop, and we do the technical work with you. It is free to you.",
    why: "Publishing services are priced for people who already have money. Sherwood Digital is built to be free to the people it works with, and nothing you make ends up behind a subscription.",
    faqs: [
      {
        q: "What can I make with Sherwood Digital?",
        a: "A book, a podcast, a course or a shop.",
      },
      {
        q: "Does it cost anything?",
        a: "No. It is free to the people we work with, and what you make is not locked behind a subscription.",
      },
    ],
  },
];

export function getTool(slug: string): Tool | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function toolsOnShelf(id: ShelfId): Tool[] {
  return TOOLS.filter((t) => t.shelf === id);
}

/** Projects the team is building. Nothing to open yet, so no links. */
export type ProjectKind = "software" | "directory";

export type Project = {
  name: string;
  hook: string;
  kind: ProjectKind;
};

export const PROJECTS: Project[] = [
  {
    name: "Made in Flagstaff",
    hook: "Locally owned kitchens, every dish broken down by ingredient and allergen.",
    kind: "directory",
  },
  {
    name: "NeighborTable",
    hook: "See what a neighbor needs, send it, and watch it land.",
    kind: "software",
  },
  {
    name: "Bless Americans",
    hook: "One link gathers a blessing from everyone who loves them, woven into a single video to keep.",
    kind: "software",
  },
  {
    name: "First People's Library",
    hook: "An index of what Native nations publish about themselves, linking out rather than retelling.",
    kind: "directory",
  },
];

/** Plain answers in the commons voice. Edit freely when forking. */
export const FAQ: Faq[] = [
  {
    q: "I'm not sure which site I need. Where do I start?",
    a: "Use \"Start here\" at the top of the page. Pick the sentence that sounds most like you, and we will point you to one site and tell you the first thing to do there.",
  },
  {
    q: "Do I have to be Lutheran, or go to church, to use these?",
    a: "No. The faith sites come from the Lutheran tradition, and everyone is welcome to use them. The other sites have nothing to do with church. They are for anyone.",
  },
  {
    q: "What is Hope for Americans?",
    a: "A collection of free websites for everyday life in America. Each one has its own purpose and its own address. All of them are free and none has ads.",
  },
  {
    q: "Why is everything on Hope for Americans free?",
    a: "We build from an old idea: ordinary work, done well for a neighbor, is worth doing on its own. A gift that costs the giver something and asks nothing back is what makes it a gift. That is why nothing here has ads, a sign-up wall or a price tag.",
  },
  {
    q: "Who builds these?",
    a: "A small group of volunteers who believe the work they know how to do should serve more than clients who can pay for it. We have built for large companies and for the shops down the street, and we wanted that same care put toward something a community can keep.",
  },
  {
    q: "How do you choose what to build next?",
    a: "We watch for the places where people keep hitting the same wall, then build the site that clears it. Each one carries a note on why it exists.",
  },
  {
    q: "How is this paid for?",
    a: "By the people who find a site worth keeping. We do not run ads and we do not sell what we learn about you, so support from the people we build for is what keeps the work going.",
  },
];

/**
 * "Start here": plain sentences a visitor can recognize themselves in.
 * Each one points to one site (two at most) so the choice stays small.
 */
export type Need = {
  id: string;
  /** Written the way a person would say it, in the first person. */
  label: string;
  icon: IconName;
  tools: string[];
  /** One calm sentence shown with the answer. */
  note: string;
};

export const NEEDS: Need[] = [
  {
    id: "bible",
    label: "I want to read the Bible",
    icon: "faith",
    tools: ["free-scripture"],
    note: "No sign-up and nothing to buy. Just open it and read.",
  },
  {
    id: "pray",
    label: "I want to pray, or get back into it",
    icon: "faith",
    tools: ["digital-lutheran-church"],
    note: "A short prayer for each day. Five minutes is enough to start.",
  },
  {
    id: "learn-faith",
    label: "I want to learn what Lutherans believe",
    icon: "faith",
    tools: ["luthers-world"],
    note: "Good for confirmation, for newcomers, and for anyone who learns best at their own pace.",
  },
  {
    id: "baby",
    label: "I have a new baby",
    icon: "family",
    tools: ["mama-shepherd"],
    note: "Plain answers, any hour. For anything urgent about your baby's health, call your doctor.",
  },
  {
    id: "child",
    label: "My child thinks or learns differently",
    icon: "family",
    tools: ["moex"],
    note: "A free first step before you talk to any provider. It is not a diagnosis.",
  },
  {
    id: "help",
    label: "I need food, housing or bill help",
    icon: "help",
    tools: ["shepherd-flagstaff"],
    note: "This list covers Flagstaff, Arizona. Anywhere else in the U.S., call or text 211 for free local help.",
  },
  {
    id: "curious",
    label: "I'm curious and want to learn something",
    icon: "explore",
    tools: ["free-constitution", "numbers-world"],
    note: "Two very different rabbit holes. Pick the one that sounds more fun today.",
  },
  {
    id: "share",
    label: "I have something I want to share",
    icon: "share",
    tools: ["sherwood-digital"],
    note: "A book, a podcast or a course. You bring what you know, and we do the technical work with you.",
  },
];
