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
    sub: "Bible stories for kids, lessons for teens, and daily prayer for grown-ups. At your own pace.",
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
    sub: "Food, shelter, care, and financial help in Flagstaff, Arizona.",
    icon: "help",
  },
  {
    id: "explore",
    title: "Read and explore",
    sub: "Read the founding documents. Explore numerology. Follow your curiosity wherever it goes.",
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
      "A Bible reader with three translations and full search. The text is all there is.",
    audience: "For anyone who wants to read",
    firstStep: "Pick a book, or type any word into search.",
    seoTitle: "Free Scripture: read the Bible, simply",
    url: "freescripture.org",
    schemaType: "WebApplication",
    moment:
      "You open a Bible app to read, and first you have to get past the pop-ups, the sign-up, and the trackers.",
    solution:
      "Just the text. Three translations, full search built in. Read it the way it was written, at your own pace.",
    why: "Most Bible apps make money from your attention, so they are built to keep you tapping, not reading.",
    fieldNote:
      "There is nothing else in the room. Most Bible apps are built to keep you tapping. This one is built to let you read, and then put the phone down.",
    faqs: [
      {
        q: "Is Free Scripture really free?",
        a: "Open it and read. The text is all there is.",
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
    slug: "fable-pixels",
    name: "FablePixels",
    shelf: "faith",
    kind: "Kids",
    description:
      "Bible stories kids step inside. Your child chooses what the character does, then sees what really happened. Every word is read aloud.",
    audience: "For kids 4 to 12, and the grown-up beside them",
    firstStep: "Tap a story. The Lost Sheep is a gentle first one.",
    seoTitle: "FablePixels: Bible stories kids play through",
    url: "fablepixels.com",
    schemaType: "WebApplication",
    moment:
      "Your child asks why Jonah ran away, and every Bible video you find is loud, fast, and over before the question gets answered.",
    solution:
      "Short Bible stories your child steps inside. They decide what Jonah, Ruth or David should do, then see what really happened. Every word is read aloud. No timers, no scores, no wrong answers.",
    why: "Most kids' apps are built to keep a child watching. This one is built so a child stops, thinks, and tells you at dinner what they would have done.",
    fieldNote:
      "Children remember what they decide far better than what they are told. FablePixels was built for dyslexic, ADHD and autistic kids from the first sketch: wide letters, a calm mode, and a pace the child sets. When a child outgrows it, Luther's World is the next step.",
    faqs: [
      {
        q: "What ages is FablePixels for?",
        a: "Ages 4 to 12. Each story shows its age range and about how long it takes, from 4 minutes to 11.",
      },
      {
        q: "Is FablePixels good for kids who learn differently?",
        a: "Yes. It was built for dyslexic, ADHD and autistic kids from the start. Every word is read aloud, there are no timers and no wrong answers, and a grown-up can turn on calm mode and wide letters.",
      },
      {
        q: "What comes after FablePixels?",
        a: "Luther's World. It picks up around age 12 with short lessons, puzzles and stamps to collect, and it works for adults starting fresh too.",
      },
    ],
  },
  {
    slug: "luthers-world",
    name: "Luther's World",
    shelf: "faith",
    kind: "Learn",
    description:
      "Short lessons on the Creeds, the Lord's Prayer, Baptism and Communion, plus puzzles and stamps to collect. Tap any church word and it explains itself.",
    audience: "For ages 12 and up, and anyone starting fresh",
    firstStep: "Pick a lesson. Tap any word you don't know.",
    seoTitle: "Luther's World: learn the Small Catechism",
    url: "luthersworld.com",
    also: { label: "Also in Spanish", url: "luthersworld.com/es" },
    schemaType: "WebApplication",
    moment:
      "You want to understand what Lutherans believe, and most of what you find is written for people who already know the words.",
    solution:
      "The core texts of Lutheran faith: the Creeds, the Ten Commandments, the Lord's Prayer, Baptism and Communion. Tap any church word and it explains itself. Work through it in whatever way fits how you learn.",
    why: "Confirmation classes are designed for a room full of teenagers with a pastor and a schedule. Luther's World has no room, no calendar, and no age requirement. The text is there when you are ready for it.",
    fieldNote:
      "Luther wrote the Small Catechism because ordinary people were being handed a faith they had never been taught to understand. He wrote it in plain German on purpose. Confirmation material today is usually designed for a classroom and a deadline. This is built to be picked up at any age, at any time, by someone with or without a church behind them.",
    faqs: [
      {
        q: "Where do I start?",
        a: "Pick any lesson. If you hit a word you don't know, tap it. The glossary is built into the page, so you never have to leave to look something up.",
      },
      {
        q: "Is it available in Spanish?",
        a: "Yes. The Creeds, the Small Catechism and the core lessons are in Spanish, translated from Luther's German. More is being added.",
      },
      {
        q: "Do I need to already be Lutheran to use this?",
        a: "No. It works for anyone who wants to understand the tradition, whether you are coming to it fresh, returning to it, or studying alongside a church you already belong to.",
      },
    ],
  },
  {
    slug: "digital-lutheran-church",
    name: "Digital Lutheran Church",
    shelf: "faith",
    kind: "Pray",
    description:
      "Daily prayer, the appointed readings for the day, and a library of Lutheran writing.",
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
      "Plain answers for the hard hours, local help in Flagstaff, and a verse for the moment you need one. Sorted by your baby's age.",
    audience: "For new mothers in Flagstaff, Arizona",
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
      "MOE stands for Mentally, Operationally, Efficient. A short quiz finds which of six profiles fits your child and what to ask any provider before you commit.",
    audience: "For parents of neurodivergent children",
    firstStep: "Start the quiz. Every answer is a right one.",
    seoTitle: "MOEx: a quiz for parents of neurodivergent kids",
    url: "ilovemoe.com",
    schemaType: "WebApplication",
    moment:
      "A diagnosis arrives, and then come months of phone calls, waitlists, and no map for what your child actually needs.",
    solution:
      "A few questions point to which of six profiles fits your child, what helps them, and the right questions to ask any provider before you commit.",
    why: "The systems that diagnose your child are built to name the condition, not to hand you a map of what to do next. MOEx gives you the map.",
    fieldNote:
      "The name comes from three words: Mentally, Operationally, Efficient. Your child processes deeper, questions longer, notices what everyone else scrolled past. That is not a deficit. That is a frequency most people cannot pick up. When the environment fits the mind, the output is extraordinary. Not despite how your child is built, but because of it. MOEx is a free first step toward finding the environment that fits. ABA is one of the most fraud-exposed categories in children's services. Families wait months for a diagnosis, then pay thousands, often with no clear way to tell a careful provider from a predatory one. Understand your child first, and learn the right questions before anyone asks for a deposit.",
    faqs: [
      {
        q: "What does MOE stand for?",
        a: "Mentally, Operationally, Efficient. The belief behind it is that your child is wired to function, just not on the world's factory settings. The quiz finds which of six profiles fits them and what questions to ask any provider.",
      },
      {
        q: "Is the quiz a diagnosis?",
        a: "No. It is a free first step to understand your child and prepare your questions before anyone asks for a deposit. A diagnosis comes from a qualified provider.",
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
      "Food, shelter, money help and health care in Flagstaff, each entry current and ready to call.",
    audience: "For people in Flagstaff",
    firstStep: "Pick what you need: food, shelter, money or health care.",
    seoTitle: "Shepherd Flagstaff: free local help",
    url: "shepherdflagstaff.com",
    schemaType: "WebApplication",
    moment:
      "In every town, the help exists. The problem is finding it before the need gets worse. In Flagstaff, this is where you start.",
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
      "Numerology has been around since ancient Greece. Most sites that teach it are built to keep you guessing, not to hand you the system. This one teaches you the whole thing, step by step, so you can read any chart yourself.",
    faqs: [
      {
        q: "Which numerology system does it use?",
        a: "The Pythagorean system, with the reasoning shown at each step.",
      },
      {
        q: "Is anything behind a paywall?",
        a: "Everything is there from the first click.",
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
      "We help you turn what you know into a book, podcast or course, and we do the work with you.",
    audience: "For anyone with something worth sharing",
    firstStep: "Tell us what you want to make.",
    seoTitle: "Sherwood Digital: publish a book or podcast free",
    url: "sherwooddigital.org",
    schemaType: "Organization",
    moment:
      "You have spent years learning something, and the only people who know it are the ones you have managed to tell in person.",
    solution:
      "We turn what you know into a book, a podcast, a course or a shop, and we do the technical work with you.",
    why: "Most publishing services are built for people who already have a platform and a budget. This one is for the person who has neither, but has something real to say.",
    faqs: [
      {
        q: "What can I make with Sherwood Digital?",
        a: "A book, a podcast, a course or a shop.",
      },
      {
        q: "How does Sherwood Digital work?",
        a: "You bring what you know. We help you shape it, build it, and get it out. The technical work is ours.",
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
    a: "A collection of websites for everyday American life. Each one has its own purpose and its own address, and each one opens in seconds.",
  },
  {
    q: "Why is everything on Hope for Americans free?",
    a: "We build from an old idea: ordinary work, done well for a neighbor, is worth doing on its own. A gift that costs the giver something and asks nothing back is what makes it a gift.",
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
    note: "Open it and start reading. Everything is there from the first click.",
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
    label: "I want to understand the basics of Christian faith",
    icon: "faith",
    tools: ["luthers-world"],
    note: "Short lessons on the Ten Commandments, the Creeds, and the Lord's Prayer. Works at any age, at any pace. Every church word explains itself.",
  },
  {
    id: "kids",
    label: "I want Bible stories for my kids",
    icon: "family",
    tools: ["fable-pixels"],
    note: "For ages 4 to 12. Kids choose what to do, then see what really happened. Every word is read aloud.",
  },
  {
    id: "baby",
    label: "I have a new baby",
    icon: "family",
    tools: ["mama-shepherd"],
    note: "Plain answers at any hour. Local help in Flagstaff. For anything urgent, call your doctor.",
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
