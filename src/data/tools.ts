export type ToolStatus = "live" | "building";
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
  icon: string;
  text: string;
  cta: string;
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
  why?: string;
  fieldNote?: string;
  evidence?: { stat: string; source: string; sourceUrl?: string };
  /** Two or three scannable facts shown as pills */
  tags: ToolTag[];
  url: string;
  status: ToolStatus;
  /**
   * For building tools only: the short, honest state line shown on the card
   * (e.g. "In build", "Coming to Flagstaff"). Never a fake date you can't keep.
   */
  buildNote?: string;
  /** Optional red urgent strip (crisis resources only) */
  urgent?: ToolUrgent;
};

/** Edit TOWN to fork the library to a new community. */
export const TOWN = "Flagstaff";
export const STATE = "Arizona";

/**
 * One shelf. Every tool is one object with the same rich shape.
 * `status` decides which section it shows in:
 *   live     -> "Live now"  (open it today)
 *   building -> "What we build next" (full story, honest in-build state, no Open)
 * To add a tool, add one object. To launch a building tool, change "building"
 * to "live" and give it a real url. That is the whole workflow.
 */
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
    icon: "math-symbols",
    description:
      "Build your birth chart, explore the nine numbers, decode any date. The whole system, sourced and explained.",
    moment:
      "You look up numerology and land in a maze of pop-ups, paywalls, and vague one-liners designed to keep you clicking.",
    solution:
      "The full Pythagorean system in one place. Enter your birth date and watch the chart build itself, step by step, with the reasoning visible.",
    why: "Most numerology sites are built to sell readings. This one is built to teach you the system so you can read it yourself.",
    fieldNote:
      "No systemic issue here. Just a subject people are curious about, buried under ad-heavy sites that gate the interesting parts behind paywalls. We built a cleaner room for it, and we show the traditions side by side rather than telling you which one is true.",
    tags: [
      { icon: "chart-dots-3", label: "Birth chart" },
      { icon: "compass", label: "Nine numbers" },
      { icon: "calendar-event", label: "Date decoder" },
    ],
    url: "numbersworld.org",
    status: "live",
  },

  // ── live, newest ───────────────────────────────────────────────────
  {
    name: "Fable Pixels",
    audience: "Puzzles for classic stories",
    category: "discovery",
    icon: "crossword",
    description:
      "Free word search and crosswords starring the classic characters you already know. A new puzzle every day.",
    moment:
      "You want a puzzle to wind down with, and every free site buries the grid under pop-ups, sign-ups, and a wall of ads.",
    solution:
      "Free word search and crosswords built around the public-domain stories you grew up on. A new one every day, a stamp to collect for each world, and nothing in the way of the grid.",
    why: "The big puzzle apps make their money from your attention, so they are built to interrupt you. This one is built to let you sit with the puzzle and then put it down.",
    fieldNote:
      "No systemic harm here, just a calmer room to play in. The stories are public domain, the type is set in a high-legibility face so it works for younger and older eyes alike, and there is nothing to dodge. Stewarded by Shepherd of the Hills here in Flagstaff.",
    tags: [
      { icon: "calendar-event", label: "Daily puzzle" },
      { icon: "stamp", label: "Collect stamps" },
      { icon: "accessible", label: "High-legibility" },
    ],
    url: "fablepixels.com",
    status: "live",
  },
  // ── what we build next ─────────────────────────────────────────────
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
    status: "building",
    buildNote: "In build",
  },
  {
    name: "Made in Flagstaff",
    audience: "Local kitchens, by the dish",
    category: "discovery",
    icon: "tools-kitchen-2",
    description:
      "Every locally owned kitchen in town, searchable down to the dish, the ingredient, and the allergen.",
    moment:
      "You have an allergy, or a kid who eats three things, and finding a safe meal in town means calling five restaurants to read you their menu.",
    solution:
      "Every locally owned kitchen in town, indexed down to the dish. Search by ingredient or allergen and find what is safe to eat before you leave the house.",
    why: "The big directories index the restaurant. We index the dish, because that is the thing you actually need to know about.",
    fieldNote:
      "Large directories rank the place and sell the top spot. The thing a person actually needs is the dish: what is in it, what it costs, whether it is safe for their kid. That data has to come from the kitchen, so it is the one thing the national sites cannot fake.",
    tags: [
      { icon: "map-pin", label: "Locally owned" },
      { icon: "salad", label: "By ingredient" },
      { icon: "alert-circle", label: "Allergen aware" },
    ],
    url: "madeinflagstaff.com",
    status: "building",
    buildNote: "In build",
  },
  {
    name: "NeighborTable",
    audience: "Give to a neighbor in need",
    category: "civic",
    icon: "gift",
    description:
      "See exactly what a neighbor needs, send that one thing, and watch it land. No fee skimmed off the top.",
    moment:
      "A family nearby is short on what they need this week, and the giving sites take a cut and turn it into a campaign.",
    solution:
      "See the exact thing a neighbor needs, send it directly, and watch it land. The money routes straight to the cause, with no platform fee taken out.",
    why: "Crowdfunding sites profit from the ask. This is a registry, not a campaign, so what you give is the thing that arrives.",
    fieldNote:
      "Most giving platforms are built around the campaign and take a percentage off the top. This is a plain registry: a specific need, a direct route to the charity's own account, and an Arizona tax-credit receipt at the end. Zero platform fee.",
    tags: [
      { icon: "building-bank", label: "Straight to charity" },
      { icon: "receipt", label: "AZ tax credit" },
      { icon: "circle-check", label: "No platform fee" },
    ],
    url: "neighbortable.org",
    status: "building",
    buildNote: "In build",
  },
];

/** Convenience views so pages and structured data stay in sync with one array. */
export const LIVE_TOOLS = TOOLS.filter((t) => t.status === "live");
export const BUILDING_TOOLS = TOOLS.filter((t) => t.status === "building");

export type FaqItem = {
  q: string;
  a: string;
};

/** Plain answers in the commons voice. Edit freely when forking. */
export const FAQ: FaqItem[] = [
  {
    q: "Who builds these?",
    a: "A small group of neurodivergent developers and marketers, working out of Flagstaff. We have built for large companies and for local shops, and we wanted to put that work toward something a town can keep.",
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
