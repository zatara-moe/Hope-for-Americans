export type ToolStatus = "live" | "almost-ready";
export type VoteStatus = "leading" | "open";

export type Tool = {
  name: string;
  /** Renders the MOE superscript-x mark when true */
  wordmarkX?: boolean;
  /** Category pill shown above the name */
  pill: string;
  /** One hook line in the HfA voice: the mess, what we did, what you get */
  hook: string;
  url: string;
  /** Tabler icon name without the ti- prefix */
  icon: string;
  /** Accent color: stripe + icon glyph. One value brands the card. */
  accent: string;
  /** Soft tint behind the icon chip */
  tint: string;
  status: ToolStatus;
};

export type NextProject = {
  name: string;
  hook: string;
  accent: string;
  /** Illustrative vote share, 0-100 */
  share: number;
  status: VoteStatus;
  /** true while the hook is still being written */
  pending?: boolean;
};

/** Edit TOWN to fork the library to a new community. */
export const TOWN = "Flagstaff";
export const STATE = "Arizona";

export const TOOLS: Tool[] = [
  {
    name: "Mama Shepherd",
    pill: "For new mothers",
    hook: "We connected the two things that never talk to each other: the plain answer, and a verse for the hard moment. Pick the baby's age and topic, the local help is right there.",
    url: "mamashepherd.com",
    icon: "baby-carriage",
    accent: "#2d6a4f",
    tint: "#e7f1ec",
    status: "live",
  },
  {
    name: "MOE",
    wordmarkX: true,
    pill: "For parents",
    hook: "A diagnosis lands and the Googling never ends. We sorted the research into six profiles and built a 12-question quiz that names which one fits your child.",
    url: "ilovemoe.com",
    icon: "stars",
    accent: "#1f86b0",
    tint: "#e3f3fb",
    status: "live",
  },
  {
    name: "Free Scripture",
    pill: "Bible reader",
    hook: "Most Bible sites bury the words under ads and signup walls. We took all of it out. Three translations, and a way to find a verse for whatever you're carrying.",
    url: "freescripture.org",
    icon: "book",
    accent: "#7a4f02",
    tint: "#f6eed9",
    status: "live",
  },
  {
    name: "Free Constitution",
    pill: "Civic",
    hook: "We organized the founding documents so you can find what you need and read what they actually say.",
    url: "freeconstitution.org",
    icon: "scale",
    accent: "#1a5596",
    tint: "#e6edf7",
    status: "live",
  },
  {
    name: "Shepherd Flagstaff",
    pill: "Local help",
    hook: "Finding help here usually means a friend's text, or a page that died in 2019. We pulled every real free resource in the county into one tappable place.",
    url: "shepherdflagstaff.com",
    icon: "map-pin",
    accent: "#9a958e",
    tint: "#f0ece4",
    status: "almost-ready",
  },
];

export const NEXT_PROJECTS: NextProject[] = [
  {
    name: "Made in Flagstaff",
    hook: "Every locally owned kitchen's published menu, broken down by ingredient and allergen, so you know what's in it before you go.",
    accent: "#1a5596",
    share: 58,
    status: "leading",
  },
  {
    name: "NeighborTable",
    hook: "Most giving disappears the moment it leaves your hands. This one you get to watch land.",
    accent: "#b85c38",
    share: 31,
    status: "open",
  },
  {
    name: "Bless Americans",
    hook: "",
    accent: "#d4322b",
    share: 11,
    status: "open",
    pending: true,
  },
];
