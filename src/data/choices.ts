/* The six reasons people come, shared by the landing (tree lanterns + list) and Your keepsakes. */
// Lantern i in the tree opens CHOICES[lamp == i]; a lantern stays lit once any page in `seen` has been read.
// The six reasons people come, most urgent first, each with its painted place and what waits inside.
export const CHOICES = [
  { lamp: 4, seen: ['/help-now/', '/after-a-death/'], href: '/help-now/', art: 'place-crossing', label: 'Someone has died', find: 'Who to call first, then the first day, week and month.', meta: '17 short steps' },
  { lamp: 5, seen: ['/grief/'], href: '/grief/', art: 'place-memory-garden', label: "I'm living with grief", find: 'What grief feels like, hard days, a child\'s grief and support.', meta: '8 short steps' },
  { lamp: 3, seen: ['/serious-illness/', '/bedside/'], href: '/serious-illness/', art: 'place-sanctuary', label: "I'm facing serious illness", find: 'Hospice, comfort care and what Medicare covers.', meta: '8 short steps' },
  { lamp: 2, seen: ['/care/'], href: '/care/', art: 'place-village', label: "I'm caring for someone", find: 'A path for family caregivers, with free local help.', meta: '8 short steps' },
  { lamp: 1, seen: ['/prepare/', '/learn/who-would-speak-for-you/'], href: '/prepare/', art: 'place-workshop', label: 'I want to prepare', find: 'Who would speak for you, your wishes, papers and pets.', meta: '8 short steps' },
  { lamp: 0, seen: ['/learn/'], href: '/learn/', art: 'place-house-of-life', label: "I'm curious about death", find: 'Five honest lessons, for any age, read simply or in depth.', meta: '5 lessons, about 4 minutes each' },
];
