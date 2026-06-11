export type ToolStatus = "live" | "almost-ready";
export type VoteStatus = "leading" | "open";

export type ToolTag = {
  /** Tabler icon name, e.g. "map-pin" -> ti-map-pin */
  icon: string;
  label: string;
};

/** Optional urgent affordance, shown as a red inline strip (e.g. crisis lines). */
export type ToolUrgent = {
  /** Tabler icon name for the strip, e.g. "urgent" */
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
  /** Tabler icon name for the logo tile, e.g. "baby-carriage" -> ti-baby-carriage */
  icon: string;
  /** One-line plain description on the card face */
  description: string;
  /** The situation, calm and recognizable (detail view) */
  problem: string;
  /** What it does (detail view) */
  solution: string;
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
    icon: "baby-carriage",
    description:
      "The plain answer, the local help, and a verse for the hard moment, sorted by your baby's age.",
    problem:
      "At 3 a.m. with a new baby, the answers you find are national, and they rarely point to anyone here in town.",
    solution:
      "The plain answer, the local Flagstaff help, and a verse for the hard moment, together on one screen, sorted by your baby's age.",
    tags: [
      { icon: "map-pin", label: "Flagstaff-local" },
      { icon: "clock-hour-4", label: "By baby's age" },
      { icon: "shield-lock", label: "No sign-up" },
    ],
    url: "mamashepherd.com",
    status: "live",
  },
  {
    name: "MOE",
    wordmarkX: true,
    audience: "For parents",
    icon: "puzzle",
    description:
      "A short quiz points to which of six profiles fits your child, and the questions to ask any provider.",
    problem:
      "A diagnosis arrives, and then come months of searching, calls, and waiting, with no map for what your child actually needs.",
    solution:
      "A short quiz points to which of six profiles fits your child, what helps them, and good questions to ask before you choose a provider.",
    tags: [
      { icon: "list-check", label: "6-profile quiz" },
      { icon: "message-circle", label: "Provider questions" },
    ],
    url: "ilovemoe.com",
    status: "live",
  },
  {
    name: "Free Scripture",
    audience: "Bible reader",
    icon: "book-2",
    description:
      "Just the text. Three translations, sorted by the kind of reading each book is.",
    problem:
      "Most Bible apps are crowded. Pop-ups, sign-ups, and trackers sit between you and the words you came to read.",
    solution:
      "This one is just the text. Three translations, sorted by the kind of reading each book is, so you read it the way it was written.",
    tags: [
      { icon: "language", label: "3 translations" },
      { icon: "search", label: "Full search" },
      { icon: "ad-off", label: "Ad-free" },
    ],
    url: "freescripture.org",
    status: "live",
  },
  {
    name: "Free Constitution",
    audience: "Civic",
    icon: "building-bank",
    description:
      "The founding documents in full, searchable and in plain order.",
    problem:
      "The founding documents shape a lot of conversations, and they can be hard to actually sit down and read.",
    solution:
      "Here they are in full, searchable and in plain order, so you can find a passage and read what it actually says.",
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
    audience: "For a loved one",
    icon: "video",
    description:
      "One link. Everyone records in their browser, you receive one woven-together blessing.",
    problem:
      "Gathering a video from everyone who loves her used to mean a group text, mismatched clips, and a long night of editing.",
    solution:
      "One link. Everyone records in their browser. You receive one woven-together blessing, her name rising on the screen before she presses play.",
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
    icon: "map-2",
    description:
      "Every free local resource gathered in one place: food, shelter, money help, health care.",
    problem:
      "When you need help in Flagstaff, the hardest part is often just finding where to start.",
    solution:
      "Every free local resource gathered in one place: food, shelter, money help, health care, and crisis lines, each one current and ready to tap.",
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
