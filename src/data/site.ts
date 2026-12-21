/* Everything the whole site shares: name, promise, navigation, contact. Change words here, not in pages. */
export const SITE = {
  name: 'Hope for Americans',
  url: 'https://hopeforamericans.net',
  tagline: 'A companion for life, death and remembrance.',
  promise: 'For every generation and every belief.',
  description:
    'A free, illustrated guide to death, caregiving and grief for every age and belief: steps after a loss, help for caregivers and checked free U.S. resources.',
  corrections: 'hello@hopeforamericans.net',
  maker: { name: 'David Zatara', url: 'https://davidzatara.com/' },
  /** The date the slice's resource links were last checked by hand. */
  checked: '2026-12-20',
};

/** The main menu. Plain words, always visible; nothing essential hides behind the illustrated world. */
export const NAV = [
  { href: '/grief/', label: 'Grief' },
  { href: '/serious-illness/', label: 'Illness' },
  { href: '/care/', label: 'Caregiving' },
  { href: '/learn/', label: 'Learn' },
  { href: '/resources/', label: 'Find help' },
  { href: '/my-journey/', label: 'Keepsakes' },
];

/** The phone menu: every chapter by need, then the quieter places. Plain words, no place names. */
export const MENU = [
  { title: 'Start with what you need', items: [
    { href: '/after-a-death/', label: 'Someone has died' },
    { href: '/grief/', label: 'Grief' },
    { href: '/serious-illness/', label: 'Serious illness' },
    { href: '/care/', label: 'Caregiving' },
    { href: '/prepare/', label: 'Prepare your wishes' },
    { href: '/learn/', label: 'Learn about death' },
  ] },
  { title: 'More', items: [
    { href: '/resources/', label: 'Find help near you' },
    { href: '/stories/', label: 'Stories that help' },
    { href: '/lake/', label: 'The lake of lights' },
    { href: '/my-journey/', label: 'Your keepsakes' },
    { href: '/world/', label: 'Explore the valley' },
  ] },
];

/** "What brings you here today?" Every door is an ordinary link, so it works without script. */
export const PATHS = [
  { href: '/learn/', label: "I'm curious about death", sub: 'Short, honest lessons for any age', place: 'House of Life' },
  { href: '/learn/who-would-speak-for-you/', label: 'I want to prepare', sub: 'Start with one question', place: 'Workshop' },
  { href: '/care/', label: "I'm caring for someone", sub: 'A step-by-step caregiver path', place: 'Village' },
  { href: '/resources/?need=hospice', label: "I'm facing serious illness", sub: 'Hospice, comfort and your rights', place: 'Sanctuary' },
  { href: '/help-now/', label: 'Someone has died', sub: 'What to do first, in plain steps', place: 'Crossing' },
  { href: '/resources/?need=grief', label: "I'm living with grief", sub: 'Support, and you are not alone', place: 'Memory Garden' },
];
