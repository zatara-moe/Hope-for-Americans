/**
 * "A word for today": one short verse per day, New Revised Standard Version
 * (NRSV). Up to 500 words may be quoted for free in nonprofit use. Chosen for
 * comfort, courage and the neighbor-first idea behind these websites. Add or
 * reorder freely; the day picks by position.
 */
export type Verse = { ref: string; text: string };

export const VERSE_TRANSLATION = "New Revised Standard Version";

export const VERSES: Verse[] = [
  { ref: "Psalm 46:1", text: "God is our refuge and strength, a very present help in trouble." },
  { ref: "Matthew 11:28", text: "Come to me, all you that are weary and are carrying heavy burdens, and I will give you rest." },
  { ref: "Psalm 23:1", text: "The Lord is my shepherd, I shall not want." },
  { ref: "John 14:27", text: "Peace I leave with you; my peace I give to you. I do not give to you as the world gives. Do not let your hearts be troubled, and do not let them be afraid." },
  { ref: "1 Peter 5:7", text: "Cast all your anxiety on him, because he cares for you." },
  { ref: "Psalm 118:24", text: "This is the day that the Lord has made; let us rejoice and be glad in it." },
  { ref: "Proverbs 3:5", text: "Trust in the Lord with all your heart, and do not rely on your own insight." },
  { ref: "Psalm 121:1–2", text: "I lift up my eyes to the hills— from where will my help come? My help comes from the Lord, who made heaven and earth." },
  { ref: "Micah 6:8", text: "He has told you, O mortal, what is good; and what does the Lord require of you but to do justice, and to love kindness, and to walk humbly with your God?" },
  { ref: "Galatians 6:2", text: "Bear one another's burdens, and in this way you will fulfill the law of Christ." },
  { ref: "Ephesians 2:8–9", text: "For by grace you have been saved through faith, and this is not your own doing; it is the gift of God— not the result of works, so that no one may boast." },
  { ref: "Psalm 139:14", text: "I praise you, for I am fearfully and wonderfully made. Wonderful are your works; that I know very well." },
  { ref: "Isaiah 40:31", text: "But those who wait for the Lord shall renew their strength, they shall mount up with wings like eagles, they shall run and not be weary, they shall walk and not faint." },
  { ref: "Lamentations 3:22–23", text: "The steadfast love of the Lord never ceases, his mercies never come to an end; they are new every morning; great is your faithfulness." },
  { ref: "John 3:16", text: "For God so loved the world that he gave his only Son, so that everyone who believes in him may not perish but may have eternal life." },
  { ref: "Hebrews 13:2", text: "Do not neglect to show hospitality to strangers, for by doing that some have entertained angels without knowing it." },
  { ref: "Psalm 34:18", text: "The Lord is near to the brokenhearted, and saves the crushed in spirit." },
  { ref: "Philippians 4:13", text: "I can do all things through him who strengthens me." },
  { ref: "Joshua 1:9", text: "Be strong and courageous; do not be frightened or dismayed, for the Lord your God is with you wherever you go." },
  { ref: "Romans 8:28", text: "We know that all things work together for good for those who love God, who are called according to his purpose." },
  { ref: "Matthew 5:9", text: "Blessed are the peacemakers, for they will be called children of God." },
];

/** Same verse for everyone on the same calendar day. */
export function verseForDate(d: Date): Verse {
  const start = Date.UTC(d.getFullYear(), 0, 0);
  const today = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const dayOfYear = Math.floor((today - start) / 86_400_000);
  return VERSES[dayOfYear % VERSES.length];
}
