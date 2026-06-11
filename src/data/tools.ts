export type ToolStatus = "live" | "almost-ready";
export type VoteStatus = "leading" | "open";

export type Tool = {
  name: string;
  wordmarkX?: boolean;
  pill: string;
  /** The frustration the visitor recognizes (muted, leads the card) */
  problem: string;
  /** What we did / what they get (confident, closes the card) */
  solution: string;
  url: string;
  /** Accent color: drives kicker, dot, hover border, save button */
  accent: string;
  status: ToolStatus;
};

export type NextProject = {
  name: string;
  hook: string;
  accent: string;
  share: number;
  status: VoteStatus;
  pending?: boolean;
};

/** Edit TOWN to fork the library to a new community. */
export const TOWN = "Flagstaff";
export const STATE = "Arizona";

export const TOOLS: Tool[] = [
  {
    name: "Mama Shepherd",
    pill: "For new mothers",
    problem:
      "Search one question at 3am and you get 40 tabs. The clinical sites are national and cold; the church pages never say where the help actually is.",
    solution:
      "The plain answer, the verified Flagstaff help, and a verse for the hard moment, on one screen, organized by the baby's age.",
    url: "mamashepherd.com",
    accent: "#2d6a4f",
    status: "live",
  },
  {
    name: "MOE",
    wordmarkX: true,
    pill: "For parents",
    problem:
      "A diagnosis lands, then months of Googling and intake calls that go nowhere, and no way to tell a good provider from one billing your insurance.",
    solution:
      "A 12-question quiz names which of six profiles fits your child, what they need, and the red flags to watch before you sign anything.",
    url: "ilovemoe.com",
    accent: "#15607f",
    status: "live",
  },
  {
    name: "Free Scripture",
    pill: "Bible reader",
    problem:
      "The world's most popular Bible app is owned by a gaming company in Beijing. It asks for 33 permissions and shows an ad when you press \u201cAmen.\u201d",
    solution:
      "So we built a reader where the only thing between you and the text is the text. Three translations, organized by the kind of reading it is.",
    url: "freescripture.org",
    accent: "#7a4f02",
    status: "live",
  },
  {
    name: "Free Constitution",
    pill: "Civic",
    problem:
      "People argue about the founding documents far more than they actually read them.",
    solution:
      "Organized and searchable, so you can find what you need and read what it actually says, in plain words, with nothing added.",
    url: "freeconstitution.org",
    accent: "#1a5596",
    status: "live",
  },
  {
    name: "Bless Americans",
    pill: "For a loved one",
    problem:
      "Eleanor turned ninety. Getting 40 people to record a video meant a group text, mismatched clips, and someone editing in iMovie at midnight.",
    solution:
      "Now it's one link. Everyone records in their browser, we weave it into one blessing, her name fading in before she presses play.",
    url: "blessamericans.com",
    accent: "#9333ea",
    status: "live",
  },
  {
    name: "Shepherd Flagstaff",
    pill: "Local help",
    problem:
      "Finding help here usually means a friend's text, or a county page that died in 2019.",
    solution:
      "Every real free resource in the county, food, shelter, money, health care, crisis lines, pulled into one place and made tappable.",
    url: "shepherdflagstaff.com",
    accent: "#6b655c",
    status: "almost-ready",
  },
];

export const NEXT_PROJECTS: NextProject[] = [
  {
    name: "Made in Flagstaff",
    hook: "Every locally owned kitchen's published menu, broken down by ingredient and allergen, so you know what's in it before you go.",
    accent: "#1a5596",
    share: 62,
    status: "leading",
  },
  {
    name: "NeighborTable",
    hook: "Most giving disappears the moment it leaves your hands. This one you get to watch land.",
    accent: "#b85c38",
    share: 38,
    status: "open",
  },
];
