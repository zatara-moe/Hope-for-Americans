export type ToolStatus = "live" | "almost-ready";
export type VoteStatus = "leading" | "open";

export type Tool = {
  name: string;
  wordmarkX?: boolean;
  /** Category, shown on the cover and in the detail hero */
  pill: string;
  /** One short line on the cover (the hook) */
  tagline: string;
  /** The situation, calm and recognizable (detail view) */
  problem: string;
  /** What it does (detail view) */
  solution: string;
  url: string;
  /** Accent color: brands the cover and detail hero */
  accent: string;
  status: ToolStatus;
};

export type NextProject = {
  name: string;
  hook: string;
  accent: string;
  share: number;
  status: VoteStatus;
};

/** Edit TOWN to fork the library to a new community. */
export const TOWN = "Flagstaff";
export const STATE = "Arizona";

export const TOOLS: Tool[] = [
  {
    name: "Mama Shepherd",
    pill: "For new mothers",
    tagline: "The early weeks, with the local help in one place.",
    problem:
      "At 3am with a new baby, the answers you find are national, and they rarely point to anyone here in town.",
    solution:
      "The plain answer, the local Flagstaff help, and a verse for the hard moment, together on one screen, sorted by your baby's age.",
    url: "mamashepherd.com",
    accent: "#2d6a4f",
    status: "live",
  },
  {
    name: "MOE",
    wordmarkX: true,
    pill: "For parents",
    tagline: "Understand how your child learns, and where the good help is.",
    problem:
      "A diagnosis arrives, and then come months of searching, calls, and waiting, with no map for what your child actually needs.",
    solution:
      "A short quiz points to which of six profiles fits your child, what helps them, and good questions to ask before you choose a provider.",
    url: "ilovemoe.com",
    accent: "#15607f",
    status: "live",
  },
  {
    name: "Free Scripture",
    pill: "Bible reader",
    tagline: "A clean place to read, just the text.",
    problem:
      "Most Bible apps are crowded. Pop-ups, sign-ups, and trackers sit between you and the words you came to read.",
    solution:
      "This one is just the text. Three translations, sorted by the kind of reading each book is, so you read it the way it was written.",
    url: "freescripture.org",
    accent: "#7a4f02",
    status: "live",
  },
  {
    name: "Free Constitution",
    pill: "Civic",
    tagline: "The founding documents, in plain order.",
    problem:
      "The founding documents shape a lot of conversations, and they can be hard to actually sit down and read.",
    solution:
      "Here they are in full, searchable and in plain order, so you can find a passage and read what it actually says.",
    url: "freeconstitution.org",
    accent: "#1a5596",
    status: "live",
  },
  {
    name: "Bless Americans",
    pill: "For a loved one",
    tagline: "A video blessing from everyone who loves them.",
    problem:
      "Eleanor turned ninety. Gathering a video from everyone who loves her used to mean a group text, mismatched clips, and a long night of editing.",
    solution:
      "Now it is one link. Everyone records in their browser, you receive one woven-together blessing, her name rising on the screen before she presses play.",
    url: "blessamericans.com",
    accent: "#9333ea",
    status: "live",
  },
  {
    name: "Shepherd Flagstaff",
    pill: "Local help",
    tagline: "Every local resource, gathered in one place.",
    problem:
      "When you need help in Flagstaff, the hardest part is often just finding where to start.",
    solution:
      "Every free local resource gathered in one place: food, shelter, money help, health care, and crisis lines, each one current and ready to tap.",
    url: "shepherdflagstaff.com",
    accent: "#6b655c",
    status: "live",
  },
];

export const NEXT_PROJECTS: NextProject[] = [
  {
    name: "Made in Flagstaff",
    hook: "Locally owned kitchens, every dish broken down by ingredient and allergen.",
    accent: "#1a5596",
    share: 62,
    status: "leading",
  },
  {
    name: "NeighborTable",
    hook: "See what a neighbor needs, send it, and watch it land.",
    accent: "#b85c38",
    share: 38,
    status: "open",
  },
];
