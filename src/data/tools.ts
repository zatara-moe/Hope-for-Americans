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
  | "soon"
  | "pray"
  | "learn";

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
    sub: "Wherever you are with faith, you are welcome here. Curious, coming back, or deep in it, come as you are and take your time. There is a door here for every age.",
    icon: "faith",
  },
  {
    id: "family",
    title: "Family",
    sub: "For the 3 a.m. questions, the new diagnosis, and the days when you are not sure where to turn. Written for mothers and parents anywhere in the U.S.",
    icon: "family",
  },
  {
    id: "help",
    title: "Help nearby",
    sub: "Free local help, starting in Flagstaff, Arizona, plus the national lines that work from anywhere.",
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
  /**
   * The site's own favicon, from /public/sites/<slug>/. Shown beside the name
   * so people recognise the site when it opens. Leave empty until we have one;
   * the tile then shows a plain first-letter badge.
   */
  icon?: string;
  /** The site's own 1200x630 share image, shown at the top of its page here. */
  shareImage?: string;
  /** What the share image says, for screen readers. */
  shareAlt?: string;
  /** Real screenshots of the site, from /public/sites/<slug>/. The first is the home page. */
  screens?: { src: string; alt: string }[];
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
    screens: [{"src": "/sites/free-scripture/screen-home.jpg", "alt": "Free Scripture home page: Bible stories, one scene at a time"}, {"src": "/sites/free-scripture/screen-read.jpg", "alt": "John 3 in the World English Bible, with the story told scene by scene beside it"}],

    icon: "/sites/free-scripture/icon.svg",
    shareImage: "/sites/free-scripture/share.svg",
    shareAlt: "Free Scripture: a free library of scripture, beautifully presented. Free forever, no ads, no account needed.",
    name: "Free Scripture",
    shelf: "faith",
    kind: "Read",
    description:
      "A calm Bible reader with three translations and full search. No ads, no sign-up. Just the words.",
    audience: "For anyone who wants to read, whatever you believe",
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
    slug: "luthers-world",
    screens: [{"src": "/sites/luthers-world/screen-home.jpg", "alt": "Luther's World home page: learn the faith, one short step at a time"}, {"src": "/sites/luthers-world/screen-lessons.jpg", "alt": "Lessons for confirmation and beyond"}],

    shareImage: "/sites/luthers-world/share.png",
    shareAlt: "Luther's World: learn the Lutheran faith at your own pace. Plain-language lessons, a built-in glossary that explains itself, and a Spanish edition.",
    icon: "/sites/luthers-world/icon.png",
    name: "Luther's World",
    shelf: "faith",
    kind: "Learn",
    description:
      "Gentle, plain lessons on the Lord's Prayer, the Creeds and the Small Catechism, from the Lutheran tradition. Tap any church word and it explains itself.",
    audience: "For anyone with questions: confirmation prep, adult study, or reading together as a family",
    firstStep: "Pick a lesson. Tap any word you don't know.",
    seoTitle: "Luther's World: learn the Small Catechism",
    url: "luthersworld.com",
    also: { label: "También en español", url: "luthersworld.com/es" },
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
        a: "No. You are welcome whatever you believe, or if you are still figuring that out. The lessons come from the Lutheran tradition and are written for anyone who wants to look: newcomers, people returning, and people studying with a church of their own.",
      },
    ],
  },
  {
    slug: "digital-lutheran-church",
    screens: [{"src": "/sites/digital-lutheran-church/screen-home.jpg", "alt": "Digital Lutheran Church home page: this hour's prayer and this Sunday's Gospel"}, {"src": "/sites/digital-lutheran-church/screen-pray.jpg", "alt": "Daily prayer: Matins, Vespers, Compline and Four Minutes"}, {"src": "/sites/digital-lutheran-church/screen-learn.jpg", "alt": "Learn: plain answers about the faith"}],

    icon: "/sites/digital-lutheran-church/icon.png",
    shareImage: "/sites/digital-lutheran-church/share.png",
    shareAlt: "Digital Lutheran Church: a church for the people the building doesn't reach. Daily prayer, the Word, and an open library.",
    name: "Digital Lutheran Church",
    shelf: "faith",
    kind: "Pray",
    description:
      "A quiet place to pray each day, with the day's readings and a library of writing from the Lutheran tradition.",
    audience: "For anyone who wants a daily moment of peace",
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

  {
    slug: "fable-pixels",
    screens: [{"src": "/sites/fable-pixels/screen-home.jpg", "alt": "Fable Pixels home page: pick a story and step inside"}, {"src": "/sites/fable-pixels/screen-story.jpg", "alt": "Daniel and the Lions: four choices, read aloud, calm mode"}, {"src": "/sites/fable-pixels/screen-stories.jpg", "alt": "Every story, in English and Spanish"}],

    name: "Fable Pixels",
    shelf: "faith",
    kind: "Kids 4 to 12",
    description:
      "Bible stories kids can step inside. Your child chooses what they would do, then hears what really happened. Read aloud, with puzzles after each story.",
    audience: "For kids about 4 to 12, and the grown-ups reading with them",
    firstStep: "Pick a story and let your child make the first choice.",
    seoTitle: "Fable Pixels: Bible stories kids step inside",
    url: "fablepixels.com",
    also: { label: "También en español", url: "fablepixels.com/es" },
    schemaType: "WebApplication",
    moment:
      "You want your child to know the big stories, and most of what is out there is either a cartoon with a shop attached or a wall of text they will not sit through.",
    solution:
      "Interactive Bible stories for kids. At each turn the child decides what they would do, then sees what really happened. Every line can be read aloud, there are puzzles after each story, and there is nothing to buy and no account to make.",
    why: "Kids' apps are built to keep a child tapping and a parent paying. Fable Pixels is built so a child can finish a story, feel good, and put the tablet down.",
    fieldNote:
      "Fable Pixels is the first step on the faith ladder here. When a child outgrows it, the stories hand them on to Luther's World, where the same Bible stories and the catechism are written for older readers. Nothing is sold along the way.",
    faqs: [
      {
        q: "What ages is Fable Pixels for?",
        a: "About 4 to 12. Younger kids can have every line read aloud. Older kids get a mode written for them, and a hand-off to Luther's World when they are ready for more.",
      },
      {
        q: "Does it cost anything?",
        a: "No. There are no ads, no purchases inside the stories, and no account to make.",
      },
      {
        q: "Is it only for church families?",
        a: "No. Any family can use it. The stories come from the Bible and are told plainly, and your child is never asked to join anything.",
      },
    ],
  },

  // ── Family ────────────────────────────────────────────
  {
    slug: "mama-shepherd",
    screens: [{"src": "/sites/mama-shepherd/screen-home.jpg", "alt": "Mama Shepherd home page: Good morning, mama. Free, plain help for mothers, sorted by your baby's age"}, {"src": "/sites/mama-shepherd/screen-school.jpg", "alt": "The school years"}],

    icon: "/sites/mama-shepherd/icon.svg",
    shareImage: "/sites/mama-shepherd/share.png",
    shareAlt: "Mama Shepherd: plain answers for mothers at any hour, sorted by your child's age, with help near you anywhere in the U.S. No account, no ads.",
    name: "Mama Shepherd",
    shelf: "family",
    kind: "Mothers",
    description:
      "Plain answers for the hard hours, from pregnancy through the school years, with a verse when you need one and help near you. Sorted by your child's age.",
    audience: "For mothers anywhere in the U.S., including mothers who think differently and mothers of kids who do",
    firstStep: "Choose your child's age, then your question.",
    seoTitle: "Mama Shepherd: plain answers for mothers",
    url: "mamashepherd.com",
    also: { label: "También en español", url: "mamashepherd.com/es" },
    schemaType: "WebApplication",
    moment:
      "At 3 in the morning with a new baby, or at the kitchen table with a school letter you did not expect, the answers you find are written for everyone and meant for no one.",
    solution:
      "The plain answer, the help that is actually near you, and a verse for the hard moment. Sorted by your child's age, from pregnancy to the school years, with pages for the mother herself, not only the child.",
    why: "A parenting app makes its money off knowing you are awake. Mama Shepherd has no ads and nothing to sell, so it can simply answer the question and point you to real help.",
    faqs: [
      {
        q: "Who is Mama Shepherd for?",
        a: "Mothers who want a plain answer at any hour, sorted by their child's age. That includes mothers who are neurodivergent themselves and mothers of kids with ADHD, dyslexia, or autism.",
      },
      {
        q: "Is it only for Flagstaff?",
        a: "No. It started in Flagstaff, Arizona, and now covers mothers anywhere in the U.S., with help lines and programs by state. Flagstaff still has its own local edition.",
      },
      {
        q: "Is it available in Spanish?",
        a: "Yes. Open mamashepherd.com/es to read it in Spanish.",
      },
      {
        q: "Does it replace my doctor?",
        a: "No. It gives plain answers and points to local help. For anything urgent about your baby's health, call your doctor.",
      },
    ],
  },
  {
    slug: "moex",
    screens: [{"src": "/sites/moex/screen-home.jpg", "alt": "MOEx home page: pick the sentence that fits, for my child or for me"}, {"src": "/sites/moex/screen-kids.jpg", "alt": "The parents' guide"}, {"src": "/sites/moex/screen-diagnosis.jpg", "alt": "We just got a diagnosis: the next steps"}],

    icon: "/sites/moex/icon.svg",
    shareImage: "/sites/moex/share.png",
    shareAlt: "MOEx: free guides for parents of neurodivergent kids and for autistic adults. Two paths, no account, no cost.",
    name: "MOE",
    wordmarkX: true,
    shelf: "family",
    kind: "Parents & adults",
    description:
      "Two free guides in one place. For parents: early signs, diagnosis, and what your child needs. For adults: late diagnosis, burnout, and what to do next.",
    audience: "For parents of neurodivergent kids and for autistic adults",
    firstStep: "Choose your door: for your child, or for yourself.",
    seoTitle: "MOEx: guides for neurodivergent kids and adults",
    url: "ilovemoe.com",
    also: { label: "También en español", url: "ilovemoe.com/es" },
    schemaType: "WebApplication",
    moment:
      "A parent handed a diagnosis and no map for what to do next. An adult who just found out, or finally suspects, that they are autistic.",
    solution:
      "Two paths on one site. Parents get a quiz, provider questions, and a guide to their child's strengths. Adults get plain answers: what late diagnosis looks and feels like, what burnout is, and what to do in the first 30 days.",
    why: "The systems that diagnose your child are built to name the condition, not hand you a map. And most resources for autistic adults assume you already knew. MOEx starts where people actually are.",
    fieldNote:
      "The name comes from three words: Mentally, Operationally, Efficient. Your child processes deeper, questions longer, notices what everyone else scrolled past. That is not a deficit. That is a frequency most people cannot pick up. When the environment fits the mind, the output is extraordinary. That is not despite how your child is built. It is because of it.\n\nThe adults section exists because most late-diagnosed adults describe the same moment: a long list of things that suddenly make sense. MOEx does not diagnose anyone. It gives plain language for what the experience is, what to do next, and how to find a path forward.\n\nABA is one of the most fraud-exposed categories in children's services. Families wait months for a diagnosis, then pay thousands, often with no clear way to tell a careful provider from a predatory one. Understand your child first, and learn the right questions before anyone asks for a deposit.",
    faqs: [
      {
        q: "What does MOE stand for?",
        a: "Mentally, Operationally, Efficient. The belief behind it is that your child, or you, is wired to work well, just not on the world's factory settings. The small x is what sets one MOE apart from another, the way e to the x does in math.",
      },
      {
        q: "Is there something here for adults, not just kids?",
        a: "Yes. The adults section covers late diagnosis, burnout, getting assessed, and what the first 30 days after a diagnosis can look like. Open ilovemoe.com and choose the adults door.",
      },
      {
        q: "Is any of this a diagnosis?",
        a: "No. It is a free first step to understand your child or yourself, and to prepare the right questions before anyone asks for a deposit. A diagnosis comes from a qualified provider.",
      },
      {
        q: "Is MOEx available in Spanish?",
        a: "Yes. Open ilovemoe.com/es for the Spanish edition, written with Mexican-American families in mind.",
      },
    ],
  },
  {
    slug: "road-trip-games",
    // Add icon, shareImage and screens from /public/sites/road-trip-games/ once the page is live.
    name: "Road Trip Games",
    shelf: "family",
    kind: "Backseat",
    description:
      "Classic car games on one tablet: road trip bingo, the license plate game, would you rather, and more. No ads, no account, and they work with no signal.",
    audience: "For families on a long drive, ages 4 to grown-up",
    firstStep: "Open it once while you still have Wi-Fi. Then hand the tablet back.",
    seoTitle: "Road Trip Games: free car games, no ads, offline",
    url: "ilovemoe.com/roadtrip",
    also: { label: "También en español", url: "ilovemoe.com/es/viaje" },
    schemaType: "WebApplication",
    moment:
      "Hour three. The kids are done with the movie, there is no signal, and every free game on the tablet is an ad with a game attached.",
    solution:
      "The games families already play in the car, built for one shared tablet. Bingo gets eyes out the window. The license plate game saves between stops. Would you rather and 20 questions pass around the back seat. Open it once with Wi-Fi and it keeps working for the whole drive.",
    why: "Free kids' games make money from ads and tracking, so they are built to interrupt, not to pass the time. There is no business reason to make a calm, honest car game. We made it anyway.",
    fieldNote:
      "Built on the same engine as the calm games at MOEx: nothing loads from another site, nothing leaves the device, and no game has a timer or a streak. Big buttons for a bumpy road, and the games that matter most ask your child to look out the window, not at the screen.",
    faqs: [
      {
        q: "Does it work without a signal?",
        a: "Yes. Open the page once with Wi-Fi or data, and every game keeps working after that, even where there is no service at all.",
      },
      {
        q: "Are there really no ads?",
        a: "None. No ads, no in-app purchases, no account, no tracking. Nothing on the page comes from another company.",
      },
      {
        q: "Which games are there?",
        a: "Road trip bingo, the license plate game, I spy, 20 questions, would you rather, a silly story maker, hangman, tic-tac-toe, dots and boxes, memory match and family trivia. More are added over time.",
      },
      {
        q: "Can more than one child play on the same tablet?",
        a: "Yes. The games are made to pass around. Bingo gives each child their own card, and the two-player games take turns on one screen.",
      },
    ],
  },

  // ── Help nearby ───────────────────────────────────────
  {
    slug: "shepherd-flagstaff",
    screens: [{"src": "/sites/shepherd-flagstaff/screen-home.jpg", "alt": "Shepherd Flagstaff home page: pick one need and get a real place, its hours and a number to call"}, {"src": "/sites/shepherd-flagstaff/screen-food.jpg", "alt": "Food: pantries and meals in Flagstaff, with hours"}],

    shareImage: "/sites/shepherd-flagstaff/share.png",
    shareAlt: "Shepherd Flagstaff: free help in Flagstaff, all in one place. Food, shelter, money help and health care.",
    icon: "/sites/shepherd-flagstaff/icon.png",
    name: "Shepherd Flagstaff",
    shelf: "help",
    kind: "Flagstaff, Arizona",
    description:
      "Food, shelter, money help and health care in Flagstaff. Each entry is current and ready to call.",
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
    screens: [{"src": "/sites/free-constitution/screen-home.jpg", "alt": "Free Constitution home page: read your Constitution, know your rights"}, {"src": "/sites/free-constitution/screen-amendments.jpg", "alt": "The First Amendment, with a plain-English version beside it"}],

    shareImage: "/sites/free-constitution/share.png",
    shareAlt: "Free Constitution: the founding documents, in full. Searchable, in plain order, no commentary.",
    icon: "/sites/free-constitution/icon.png",
    name: "Free Constitution",
    shelf: "explore",
    kind: "Read",
    description:
      "The founding documents in full, searchable and in plain order.",
    audience: "For anyone curious, for civics class, and for anyone studying for citizenship",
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
    screens: [{"src": "/sites/numbers-world/screen-home.jpg", "alt": "Numbers World home page: what does that number mean?"}, {"src": "/sites/numbers-world/screen-calculator.jpg", "alt": "The calculator, with every step of the reduction shown"}, {"src": "/sites/numbers-world/screen-blueprint.jpg", "alt": "Your blueprint: where your Life Path meets the year you are in"}],

    icon: "/sites/numbers-world/icon.png",
    shareImage: "/sites/numbers-world/share.png",
    shareAlt: "Numbers World: free numerology, with the math shown. A mirror, not an oracle. No sign-up, no ads, no prediction.",
    name: "Numbers World",
    shelf: "explore",
    kind: "Explore",
    description:
      "Build your birth chart, explore the nine numbers and decode any date. The whole Pythagorean system, every step explained. A way to learn it, not a fortune.",
    audience: "For the curious. Not a prediction, and separate from the faith sites",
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
    screens: [{"src": "/sites/sherwood-digital/screen-home.jpg", "alt": "Sherwood Digital home page: Most people have something worth sharing."}, {"src": "/sites/sherwood-digital/screen-start.jpg", "alt": "Tell us what you have: how a project starts"}],

    shareImage: "/sites/sherwood-digital/share.png",
    shareAlt: "Sherwood Digital: turn what you know into a book, podcast or course. You bring the knowledge, we do the technical work.",
    icon: "/sites/sherwood-digital/icon.png",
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
    q: "Is this site friendly for people who are dyslexic, have ADHD, or learn differently?",
    a: "Yes. Use the \"A\" buttons at the top of any page to make text bigger, and the \"Aa+\" button to turn on extra spacing between letters and lines. Everything works at your own pace with no account, no timer, and no progress to lose. Luther's World has a \"How I learn best\" setting inside the app with a focus mode and easy reading that goes further.",
  },
  {
    q: "I'm not sure which site I need. Where do I start?",
    a: "If you recognize a site, tap its icon under \"Our websites\" at the top. If not, use \"Help me choose\" just below it. Pick the sentence that sounds most like you, and we will point you to one site and tell you the first thing to do there.",
  },
  {
    q: "Do I have to be religious, or share a certain faith, to use these?",
    a: "No. Everyone is welcome here, whatever you believe or don't. The faith sites grow out of the Lutheran branch of the Christian tradition, and each one says so plainly. Nobody will ask you to join anything, and nobody keeps score. The other sites have nothing to do with religion. They are for every neighbor.",
  },
  {
    q: "What is Hope for Americans?",
    a: "A family of free websites for everyday American life, built by volunteers. Bible stories for kids, help for new mothers, a map for parents of neurodivergent children, the founding documents, a plain Bible reader, and more. Each one has its own purpose and its own address, and each one opens in seconds.",
  },
  {
    q: "Why is everything on Hope for Americans free?",
    a: "We build from an old idea: ordinary work, done well for a neighbor, is worth doing on its own. What makes a gift a gift is that the giver asks nothing back. So there are no ads, no subscriptions, and no plan to add them later.",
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
  // ── Visible by default (first 5) ─────────────────────
  {
    id: "bible",
    label: "I want to read the Bible",
    icon: "faith",
    tools: ["free-scripture"],
    note: "Open it and start anywhere. Many people begin with the Psalms or the Gospel of John.",
  },
  {
    id: "baby",
    label: "I have a new baby",
    icon: "family",
    tools: ["mama-shepherd"],
    note: "Plain answers at any hour, sorted by your baby's age, with help near you wherever you live. For anything urgent, call your doctor.",
  },
  {
    id: "new-citizen",
    label: "I'm new to this country or studying for citizenship",
    icon: "explore",
    tools: ["free-constitution"],
    note: "The founding documents in full. Plain text, no commentary, no account. Many new citizens are asked to know these, and here you can read them for yourself.",
  },
  {
    id: "curious",
    label: "I'm curious and want to learn something",
    icon: "explore",
    tools: ["free-constitution", "numbers-world"],
    note: "Two very different rabbit holes. Pick the one that sounds more fun today.",
  },
  {
    id: "confirmation",
    label: "I'm in confirmation or studying on my own",
    icon: "learn",
    tools: ["luthers-world"],
    note: "Start anywhere. Tap any word you don't know and it explains itself. You don't need a pastor or a schedule to work through it.",
  },
  // ── Show more ─────────────────────────────────────────
  {
    id: "pray",
    label: "I want a quiet moment to pray",
    icon: "pray",
    tools: ["digital-lutheran-church"],
    note: "A short prayer for each day. Five minutes is enough, and there is no wrong way to begin.",
  },
  {
    id: "learn-faith",
    label: "I have questions about faith",
    icon: "learn",
    tools: ["luthers-world"],
    note: "Short, gentle lessons from the Lutheran tradition. No question is too basic, and you don't need to belong anywhere to start.",
  },
  {
    id: "help",
    label: "I need food, housing or bill help",
    icon: "help",
    tools: ["shepherd-flagstaff"],
    note: "This list covers Flagstaff, Arizona. Anywhere else in the U.S., call or text 211 for free local help.",
  },
  {
    id: "family-together",
    label: "I want something my family can read or do together",
    icon: "family",
    tools: ["luthers-world", "fable-pixels"],
    note: "Luther's World works at any age and has no wrong place to start. Free Scripture is a clean reader with no ads, which makes it good for reading aloud together. For little ones, try Fable Pixels.",
  },
  {
    id: "little-kids",
    label: "I have a young child who loves a story",
    icon: "family",
    tools: ["fable-pixels"],
    note: "Bible stories your child can step inside, read aloud, for ages about 4 to 12. When they outgrow it, it hands them on to Luther's World.",
  },
  {
    id: "road-trip",
    label: "We have a long drive ahead",
    icon: "family",
    tools: ["road-trip-games", "fable-pixels"],
    note: "Road Trip Games has the car classics on one tablet, with no ads and no signal needed. Fable Pixels is good for a quiet stretch with a story.",
  },
  {
    id: "child",
    label: "My child thinks or learns differently",
    icon: "family",
    tools: ["moex"],
    note: "Guides, a quiz, and a toolkit for parents, all before you talk to any provider. It helps you see your child's strengths and prepares the right questions before anyone asks for a deposit.",
  },
  {
    id: "nd-myself",
    label: "I think or learn differently",
    icon: "learn",
    tools: ["luthers-world", "free-scripture"],
    note: "Luther's World lets you choose how you learn: one step at a time, extra spacing, or with someone beside you. Free Scripture is a quiet reader with no ads or timers.",
  },
  {
    id: "nd-adult",
    label: "I'm an adult wondering if I might be autistic",
    icon: "explore",
    tools: ["moex"],
    note: "MOEx's adults section was built for this moment. \"Am I autistic?\" walks through what it actually looks and feels like. No quiz and no score, just plain answers you can sit with.",
  },
  {
    id: "share",
    label: "I have something I want to share",
    icon: "share",
    tools: ["sherwood-digital"],
    note: "A book, a podcast or a course. You bring what you know, and we do the technical work with you.",
  },
];
