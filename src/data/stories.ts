/* Stories that help: films, shows and books that talk about death, grief and remembering.
   Every description is our own words; we never reproduce a scene or a line, and we are not connected to any studio,
   network or author. Ratings are the official ones (MPA for films, TV Parental Guidelines for shows) as of Dec 2026.
   Ages are a gentle guide, not a rule: a parent knows their child. */
export type Story = { id: string; title: string; year: number; kind: 'Film' | 'TV episode' | 'TV series' | 'Picture book' | 'Book' | 'Game'; by: string;
  rating?: string; for: string; art: string; why: string; offers: string; know: string; ask: string };
export type Shelf = { id: string; title: string; line: string; stories: Story[] };

/* Shelves by what you need right now; who it suits is a label on each story. `know` is the same plain content note
   on every story, so nobody is surprised. Ratings checked Dec 21 2026 (MPA, TV Parental Guidelines, ESRB);
   Common Sense Media ages used where a show has no US rating. */
export const SHELVES: Shelf[] = [
  { id: 'child', title: 'To explain it to a child', line: 'Gentle, short and honest. Watch or read together and stay close afterwards.', stories: [
    { id: 'hooper', title: 'Sesame Street: "Goodbye, Mr. Hooper"', year: 1983, kind: 'TV episode', by: "Children's Television Workshop", for: 'Young children', art: 'dove-listen',
      why: 'The grown-ups tell Big Bird the truth, kindly.', offers: 'Big Bird learns that Mr. Hooper has died and will not come back. The adults answer his questions plainly and lovingly, and admit what they do not know.',
      know: 'A death is talked about; nothing is shown.', ask: 'What do you remember about someone we miss?' },
    { id: 'copycat', title: 'Bluey: "Copycat"', year: 2018, kind: 'TV episode', by: 'Ludo Studio', rating: 'TV-Y', for: 'Young children', art: 'grief-making',
      why: 'Shows that play is how children grieve.', offers: 'Bluey and her dad find a hurt bird, and Bluey works through what happened by playing it out.',
      know: 'A bird dies off screen, and a pet\'s death is mentioned.', ask: 'When you feel sad, what do you like to play?' },
    { id: 'lifetimes', title: 'Lifetimes', year: 1983, kind: 'Picture book', by: 'Bryan Mellonie and Robert Ingpen', for: 'Young children', art: 'trad-tree',
      why: 'Calm and factual, with no belief attached.', offers: 'Plants, animals and people all have a beginning, a living in between, and an ending.',
      know: 'Explains that every living thing dies. No story or characters.', ask: 'What living things have you watched grow?' },
    { id: 'string', title: 'The Invisible String', year: 2000, kind: 'Picture book', by: 'Patrice Karst', for: 'Young children', art: 'star-3',
      why: 'Love still connects us when we are apart.', offers: 'An invisible string of love joins us to the people we love, wherever they are. For children missing someone who has died or moved away.',
      know: 'No death is shown. About missing someone.', ask: 'Who is on the other end of your strings?' },
    { id: 'badger', title: "Badger's Parting Gifts", year: 1984, kind: 'Picture book', by: 'Susan Varley', for: 'Young children', art: 'trad-quilt',
      why: 'What someone taught us stays with us.', offers: 'After old Badger dies, his friends find that each of them still carries something he taught them.',
      know: 'An old badger dies peacefully in his sleep.', ask: 'What did they teach you that you still do?' },
    { id: 'charlotte', title: "Charlotte's Web", year: 1952, kind: 'Book', by: 'E. B. White (also a 1973 film, rated G)', for: 'Ages 8 and up', art: 'grief-window',
      why: 'Sadness and joy can sit side by side.', offers: 'A spider saves her friend, then dies at the end of her season and leaves her children behind.',
      know: 'A main character dies of old age at the end.', ask: "How did Charlotte keep being part of Wilbur's life?" },
    { id: 'lion-king', title: 'The Lion King', year: 1994, kind: 'Film', by: 'Disney', rating: 'G', for: 'Families', art: 'star-1',
      why: 'The people we lose live on in who we become.', offers: 'A young lion loses his father, runs from his grief, and comes home to himself.',
      know: 'A parent is killed on screen, and the child believes it was his fault. Watch this part together.', ask: 'What part of someone you love do you see in yourself?' },
  ] },
  { id: 'alone', title: 'When you want to feel less alone', line: 'Stories about missing someone, and finding them again in memory.', stories: [
    { id: 'coco', title: 'Coco', year: 2017, kind: 'Film', by: 'Pixar', rating: 'PG', for: 'Families', art: 'trad-altar',
      why: 'Remembering is an act of love.', offers: 'A boy travels into the Land of the Dead during Día de Muertos and learns why families keep photographs, stories and songs.',
      know: 'The dead appear as friendly skeletons. A character begins to fade as he is forgotten, and an old killing is revealed.', ask: 'Whose photo would you put on a remembrance table, and what story goes with it?' },
    { id: 'up', title: 'Up', year: 2009, kind: 'Film', by: 'Pixar', rating: 'PG', for: 'Families', art: 'step-photo',
      why: 'The life you shared was the adventure.', offers: 'An old man who has lost his wife sets off on the trip they always planned, and finds a new friend on the way.',
      know: "His wife's illness and death happen in the first ten minutes.", ask: 'What ordinary days with someone you love would you call an adventure?' },
    { id: 'inside-out', title: 'Inside Out', year: 2015, kind: 'Film', by: 'Pixar', rating: 'PG', for: 'Families', art: 'grief-rocking',
      why: 'Sadness is how others know to come close.', offers: 'Not about death, but about why sadness matters. A good way to give children words for big feelings.',
      know: 'No death. A family moves, and a girl feels lost.', ask: 'When you were sad, who came close to you?' },
    { id: 'kubo', title: 'Kubo and the Two Strings', year: 2016, kind: 'Film', by: 'Laika', rating: 'PG', for: 'Ages 10 and up', art: 'trad-river-lanterns',
      why: 'Memories are the strongest thing we have.', offers: 'A boy on a quest learns how stories keep his family with him. It ends with a lantern festival for the dead.',
      know: 'Family members die, and some spirit battles are frightening.', ask: 'Which memory would you want to keep forever?' },
    { id: 'violet', title: 'Violet Evergarden', year: 2018, kind: 'TV series', by: 'Kyoto Animation', rating: 'TV-14', for: 'Teens and adults', art: 'step-envelope',
      why: 'Letters that say what we never said out loud.', offers: 'A young woman back from war writes letters for other people, and slowly understands the last words someone said to her. Several episodes are about saying goodbye.',
      know: 'War violence in flashbacks, and the loss of someone she loved.', ask: 'If you could write one letter to someone you miss, what would the first line be?' },
    { id: 'spiritfarer', title: 'Spiritfarer', year: 2020, kind: 'Game', by: 'Thunder Lotus Games', rating: 'T (ESRB)', for: 'Teens and adults', art: 'lantern-float',
      why: 'You care for friends, then help them let go.', offers: 'You sail a boat for spirits, cook for them, hear their stories, and walk with each one to the end of their journey.',
      know: 'Characters face illness, dementia and dying. Every goodbye is gentle, and you choose when to say it.', ask: 'Whose goodbye would you want to have more time for?' },
  ] },
  { id: 'cry', title: 'When you need a good cry', line: 'Honest about how much loss hurts. Have someone, or something soft, nearby.', stories: [
    { id: 'april', title: 'Your Lie in April', year: 2014, kind: 'TV series', by: 'A-1 Pictures', rating: 'TV-PG', for: 'Teens and adults', art: 'grief-headphones',
      why: 'Music, first love and finding your way back to life.', offers: 'A young pianist who stopped playing after his mother died meets a violinist who brings music back into his life.',
      know: "A mother's death, a young character's serious illness, and a sad ending.", ask: 'What brings colour back into your days when they feel grey?' },
    { id: 'tfios', title: 'The Fault in Our Stars', year: 2014, kind: 'Film', by: 'based on the novel by John Green', rating: 'PG-13', for: 'Teens and adults', art: 'step-candle',
      why: 'A short life can still be a whole one.', offers: 'Two teenagers with cancer fall in love and decide what a meaningful life looks like when time is short.',
      know: 'Teenagers with cancer; a main character dies.', ask: 'What makes a life meaningful to you, whatever its length?' },
    { id: 'terabithia', title: 'Bridge to Terabithia', year: 2007, kind: 'Film', by: 'based on the novel by Katherine Paterson (1977)', rating: 'PG', for: 'Ages 10 and up', art: 'grief-walking',
      why: 'Grief often comes with guilt. You are not to blame.', offers: 'A friendship and a sudden loss, seen through a child\'s eyes.',
      know: 'A child dies suddenly in an accident.', ask: 'What would you tell someone who thinks a loss was their fault?' },
    { id: 'monster', title: 'A Monster Calls', year: 2016, kind: 'Film', by: 'based on the novel by Patrick Ness', rating: 'PG-13', for: 'Teens and adults', art: 'trad-empty-chair',
      why: 'It is all right to have mixed feelings.', offers: 'A boy whose mother is dying is visited by a monster who makes him face the truth he is most afraid to say.',
      know: 'A mother dies of cancer; scenes of anger, fear and bullying.', ask: 'Is there something you feel that you have been afraid to say out loud?' },
    { id: 'big-fish', title: 'Big Fish', year: 2003, kind: 'Film', by: 'Tim Burton', rating: 'PG-13', for: 'Teens and adults', art: 'jar-full',
      why: 'The stories we leave behind.', offers: 'A son sits with his dying father and finally understands the tall tales the man told all his life.',
      know: 'A father dies of illness, told with fantasy and humour.', ask: 'What story about you would you want people to keep telling?' },
  ] },
  { id: 'afraid', title: 'When you are afraid of dying', line: 'For your own fear, or fear for someone you love.', stories: [
    { id: 'rotk', title: 'The Lord of the Rings: The Return of the King', year: 2003, kind: 'Film', by: 'New Line Cinema', rating: 'PG-13', for: 'Teens and adults', art: 'dove-moon',
      why: 'Death may be another path, not the end.', offers: 'Trapped in a besieged city, Pippin fears this is the end. Gandalf tells him that death is another path, one we all must take.',
      know: 'Battle violence. Gandalf speaks from the world of the story; people of every belief find comfort in the scene.', ask: 'What helps you when you are afraid?' },
    { id: 'soul', title: 'Soul', year: 2020, kind: 'Film', by: 'Pixar', rating: 'PG', for: 'Families', art: 'star-2',
      why: 'A life is made of ordinary moments.', offers: 'A musician gets a second look at his life and discovers its meaning was never one big purpose, but the small moments he kept rushing past.',
      know: 'A man seems to die in an accident at the start; the afterlife is shown as playful and abstract.', ask: 'What small moment today was worth living for?' },
    { id: 'morrie', title: 'Tuesdays with Morrie', year: 1997, kind: 'Book', by: 'Mitch Albom', for: 'Adults', art: 'dove-note',
      why: 'How to live, from someone who is dying.', offers: 'A former student visits his dying teacher each week, and they talk about love, work, regret and forgiveness.',
      know: 'A man dies slowly of ALS, with honest talk about his body.', ask: 'Whose visits would you want, and what would you ask them?' },
    { id: 'farewell', title: 'The Farewell', year: 2019, kind: 'Film', by: 'Lulu Wang', rating: 'PG', for: 'Teens and adults', art: 'trad-petals',
      why: 'Families and cultures talk about dying in different ways.', offers: 'A family gathers around a grandmother who has not been told how ill she is. Funny and tender.',
      know: 'A serious diagnosis kept secret; no death is shown.', ask: 'In your family, how is dying talked about, or not talked about?' },
  ] },
];
export const ALL_STORIES = SHELVES.flatMap((s) => s.stories);

/* A light for today: words that are free to share (published long enough ago to be in the public domain),
   always named. Some days the dove's own words. */
export type Light = { text: string; who?: string; from?: string };
export const LIGHTS: Light[] = [
  { text: '"Hope" is the thing with feathers,\nthat perches in the soul.', who: 'Emily Dickinson', from: 'about 1861' },
  { text: 'Love does not end when a life does. It changes shape, and keeps going.' },
  { text: 'To live in hearts we leave behind\nis not to die.', who: 'Thomas Campbell', from: 'Hallowed Ground, 1825' },
  { text: 'You do not have to be strong today. You only have to be here.' },
  { text: 'Our dead are never dead to us, until we have forgotten them.', who: 'George Eliot', from: 'Adam Bede, 1859' },
  { text: 'Small things still count: a glass of water, a short walk, one message back.' },
  { text: 'The smallest sprout shows there is really no death.', who: 'Walt Whitman', from: 'Song of Myself, 1855' },
  { text: 'Say their name. Tell one story. That is how memory stays warm.' },
  { text: '\'Tis better to have loved and lost\nthan never to have loved at all.', who: 'Alfred Tennyson', from: 'In Memoriam, 1850' },
  { text: 'Rest is not giving up. Rest is how you keep going.' },
  { text: 'Unable are the Loved to die,\nfor Love is Immortality.', who: 'Emily Dickinson', from: 'about 1865' },
  { text: 'It is all right to laugh again. It does not mean you have forgotten.' },
  { text: 'Better by far you should forget and smile\nthan that you should remember and be sad.', who: 'Christina Rossetti', from: 'Remember, 1862' },
  { text: 'For we are very lucky, with a lamp before the door,\nand Leerie stops to light it as he lights so many more.', who: 'Robert Louis Stevenson', from: 'The Lamplighter, 1885' },
  { text: 'You are not walking this alone. Someone walked it before you and left a light.' },
  { text: 'So long as men can breathe, or eyes can see,\nso long lives this, and this gives life to thee.', who: 'William Shakespeare', from: 'Sonnet 18, 1609' },
];
