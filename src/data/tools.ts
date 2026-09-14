export type ToolStatus = "live" | "almost-ready";
export type VoteStatus = "leading" | "open";

/** Theme buckets for the filter pills. Forkable: rename freely. */
export type ToolCategory = "family" | "faith" | "wellbeing" | "civic" | "discovery";

export const CATEGORIES: { id: ToolCategory; label: string }[] = [
  { id: "family", label: "Family" },
  { id: "faith", label: "Faith" },
  { id: "wellbeing", label: "Wellbeing" },
  { id: "civic", label: "Civic" },
  { id: "discovery", label: "Discovery" },
];

export type ToolTag = {
  /** Tabler icon name, e.g. "map-pin" -> ti-map-pin */
  icon: string;
  label: string;
};

/** Optional urgent affordance, shown as a red inline strip (e.g. crisis lines). */
export type ToolUrgent = {
  /** Tabler icon name for the strip, e.g. "alert-triangle" */
  icon: string;
  /** Short prompt, e.g. "In crisis right now? Connect to a live line." */
  text: string;
  /** Button label, e.g. "Crisis lines" */
  cta: string;
  /** Where the urgent button goes (defaults to the tool URL) */
  href?: string;
};

export type Tool = {
  name: string;
  /** Renders a small superscript "x" after the name (e.g. MOEx) */
  wordmarkX?: boolean;
  /** Who it's for / the category line under the name */
  audience: string;
  /** Theme bucket, drives the filter pills */
  category: ToolCategory;
  /** Tabler icon name for the logo tile, e.g. "baby-carriage" -> ti-baby-carriage */
  icon: string;
  /** Short line on the card face (the hook). Keep it scannable. */
  description: string;
  /**
   * Voice = the commons. Three calm beats, shown in the detail view:
   *  moment   = the harm, named in plain human terms (one moment, not a thesis)
   *  solution = the well reopened. what it does, stated as fact, never sold.
   *  why      = what the big institutions structurally cannot do here. the proof.
   * Rules: sentence case, one idea per sentence, no metaphor to decode, no em dashes.
   */
  moment: string;
  solution: string;
  /** The quiet proof line. Optional, but every live tool has one. */
  why?: string;
  /**
   * The field note. Analyst-insider voice: why this tool exists, the issue named
   * precisely. Shown in the detail view only, under a "Why we built this" header.
   * Weight varies on purpose: some tools answer a real systemic problem, others
   * honestly admit they are just a cleaner experience. That honesty is what makes
   * the heavy ones believable. Observe the mechanism, never name a villain.
   */
  fieldNote?: string;
  /**
   * Optional hard evidence behind the field note. Only use a real, citable figure.
   * Never fabricate precision. If there is no defensible number, omit this and let
   * the field note carry the qualitative observation instead.
   */
  evidence?: { stat: string; source: string; sourceUrl?: string };
  /** Two or three scannable facts shown as pills */
  tags: ToolTag[];
  url: string;
  status: ToolStatus;
  /** Optional red urgent strip (crisis resources only) */
  urgent?: ToolUrgent;
};

export type NextProject = {
  name: string;
  hook: string;
  share: number;
  status: VoteStatus;
};

/** Edit TOWN to fork the library to a new community. */
export const TOWN = "Flagstaff";
export const STATE = "Arizona";

export const TOOLS: Tool[] = [
  {
    name: "Mama Shepherd",
    audience: "For new mothers",
    category: "family",
    icon: "baby-carriage",
    description:
      "The plain answer, the local help, and a verse for the hard moment, sorted by your baby's age.",
    moment:
      "At 3 in the morning with a new baby, the answers you find are written for everyone and meant for no one.",
    solution:
      "The plain answer, the help that is actually here in town, and a verse for the hard moment. Sorted by your baby's age.",
    why: "A national parenting app cannot point you to the lactation nurse two miles away, and it makes its money off knowing you are awake.",
    tags: [
      { icon: "map-pin", label: "Flagstaff-local" },
      { icon: "clock-hour-4", label: "By baby's age" },
    ],
    url: "mamashepherd.com",
    status: "live",
  },
  {
    name: "MOE",
    wordmarkX: true,
    audience: "For parents",
    category: "family",
    icon: "puzzle",
    description:
      "A short quiz points to which of six profiles fits your child, and the questions to ask any provider.",
    moment:
      "A diagnosis arrives, and then come months of phone calls, waitlists, and no map for what your child actually needs.",
    solution:
      "A few questions point to which of six profiles fits your child, what helps them, and the right questions to ask any provider before you commit.",
    why: "The systems that diagnose your child are not built to hand you a plain map afterward. We are.",
    fieldNote:
      "ABA is one of the most fraud-exposed categories in children's services. Families wait months for a diagnosis, then pay thousands, often with no clear way to tell a careful provider from a predatory one. MOEx is a free first step: understand your child and learn the right questions before anyone asks for a deposit. It is the tipping point of a larger free-resource project, not the end of it.",
    tags: [
      { icon: "list-check", label: "6-profile quiz" },
      { icon: "message-circle", label: "Provider questions" },
    ],
    url: "ilovemoe.com",
    status: "live",
  },
  {
    name: "Free Scripture",
    audience: "A place to read",
    category: "faith",
    icon: "book-2",
    description:
      "Just the text. Three translations, sorted by the kind of reading each book is.",
    moment:
      "You open a Bible app to read, and first you have to get past the pop-ups, the sign-up, and the trackers.",
    solution:
      "Just the text. Three translations, sorted by the kind of reading each book is, so you read it the way it was written.",
    why: "Most Bible apps make money from your attention, so they are built to keep you tapping, not reading.",
    fieldNote:
      "No deep reason here, just a better room to read in. Most Bible apps are built to keep you tapping. This one is built to let you read, and then put the phone down.",
    tags: [
      { icon: "language", label: "3 translations" },
      { icon: "search", label: "Full search" },
    ],
    url: "freescripture.org",
    status: "live",
  },
  {
    name: "Free Constitution",
    audience: "The founding documents",
    category: "civic",
    icon: "building-bank",
    description:
      "The founding documents in full, searchable and in plain order.",
    moment:
      "The founding documents shape a lot of arguments, and almost no one has actually sat down and read them.",
    solution:
      "The full text, searchable and in plain order, so you can find a passage and read what it really says for yourself.",
    why: "The text stands on its own here. You read the documents and decide what they say, with nothing steering you.",
    tags: [
      { icon: "file-text", label: "Full text" },
      { icon: "search", label: "Searchable" },
      { icon: "list-numbers", label: "Plain order" },
    ],
    url: "freeconstitution.org",
    status: "live",
  },
  {
    name: "Bless Americans",
    audience: "For someone you love",
    category: "civic",
    icon: "video",
    description:
      "One link. Everyone records in their browser, you receive one woven-together blessing.",
    moment:
      "You want a video from everyone who loves her for her ninetieth, and it turns into a group text, mismatched clips, and a long night of editing.",
    solution:
      "One link. Everyone records right in their browser, and you receive a single woven-together blessing, her name rising on the screen before she presses play.",
    why: "The big platforms want her birthday to become content. This is just for her, and then it is yours to keep.",
    tags: [
      { icon: "link", label: "One link" },
      { icon: "browser", label: "Records in-browser" },
      { icon: "gift", label: "Woven together" },
    ],
    url: "blessamericans.com",
    status: "live",
  },
  {
    name: "Shepherd Flagstaff",
    audience: "Local help",
    category: "wellbeing",
    icon: "map-2",
    description:
      "Every free local resource gathered in one place: food, shelter, money help, health care.",
    moment:
      "When you need help in Flagstaff, the hardest part is often just knowing where to start.",
    solution:
      "Every free local resource in one place. Food, shelter, money help, health care, and crisis lines, each one current and ready to call.",
    why: "A search engine sells the top spot to whoever pays. This list answers to the town, not to advertisers.",
    fieldNote:
      "As benefits like SNAP tighten, the help that remains gets harder to find, and the top search results are often whoever paid to be there. This is a plain list of what is actually available in town, each entry carrying the date it was last checked. No ranking for sale.",
    tags: [
      { icon: "basket", label: "Food & shelter" },
      { icon: "heart-handshake", label: "Health care" },
    ],
    url: "shepherdflagstaff.com",
    status: "live",
    urgent: {
      icon: "alert-triangle",
      text: "In crisis right now? Connect to a live line.",
      cta: "Crisis lines",
      href: "shepherdflagstaff.com",
    },
  },
  {
    name: "Numbers World",
    audience: "Pythagorean numerology",
    category: "discovery",
    icon: "numbers",
    description:
      "Build your birth chart, explore the nine numbers, decode any date. The whole system, sourced and explained.",
    moment:
      "You look up numerology and land in a maze of pop-ups, paywalls, and vague one-liners designed to keep you clicking.",
    solution:
      "The full Pythagorean system in one place. Enter your birth date and watch the chart build itself, step by step, with the reasoning visible.",
    why: "Most numerology sites are built to sell readings. This one is built to teach you the system so you can read it yourself.",
    fieldNote:
      "No systemic issue here. Just a subject people are curious about, buried under ad-heavy sites that gate the interesting parts behind paywalls. We built a cleaner room for it.",
    tags: [
      { icon: "chart-dots-3", label: "Birth chart" },
      { icon: "compass", label: "Nine numbers" },
      { icon: "calendar-event", label: "Date decoder" },
    ],
    url: "numbersworld.org",
    status: "live",
  },
];

export const NEXT_PROJECTS: NextProject[] = [
  {
    name: "Made in Flagstaff",
    hook: "Locally owned kitchens, every dish broken down by ingredient and allergen.",
    share: 62,
    status: "leading",
  },
  {
    name: "NeighborTable",
    hook: "See what a neighbor needs, send it, and watch it land.",
    share: 38,
    status: "open",
  },
];

export type FaqItem = {
  q: string;
  a: string;
};

/** Plain answers in the commons voice. Edit freely when forking. */
export const FAQ: FaqItem[] = [
  {
    q: "Who builds these?",
    a: "A small group of people in Flagstaff who believe the skills they were given were never meant to stay locked away for pay alone. We have built for large companies and for the shops down the street, and we wanted that same craft put toward something a town can keep.",
  },
  {
    q: "How do you choose what to build next?",
    a: "We watch for the places where people keep hitting the same wall, then build the tool that clears it. Each one carries a note on why it exists.",
  },
  {
    q: "How is this paid for?",
    a: "By the people who find a tool worth keeping. We do not run ads and we do not sell what we learn about you, so support from the people we build for is what keeps the work going.",
  },
];
