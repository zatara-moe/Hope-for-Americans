/* Everything the whole site shares: name, promise, navigation, contact. Change words here, not in pages. */
export const SITE = {
  name: 'Hope for Americans',
  url: 'https://hopeforamericans.net',
  tagline: 'A companion for life, death and remembrance.',
  promise: 'Free for everyone. Every generation. Every belief.',
  description:
    'Hope for Americans is a free guide to life, death and remembrance: plain lessons about death, help for caregivers, practical steps after a loss and a checked directory of free U.S. resources. No ads, no accounts.',
  corrections: 'hello@hopeforamericans.net',
  maker: { name: 'David Zatara', url: 'https://davidzatara.com/' },
  /** The date the slice's resource links were last checked by hand. */
  checked: '2026-12-20',
};

/** The main menu. Plain words, always visible; nothing essential hides behind the illustrated world. */
export const NAV = [
  { href: '/learn/', label: 'Learn' },
  { href: '/care/', label: 'Caregiving' },
  { href: '/resources/', label: 'Find help' },
  { href: '/world/', label: 'Explore' },
  { href: '/my-journey/', label: 'My journey' },
];

/** "What brings you here today?" Every door is an ordinary link, so it works without script. */
export const PATHS = [
  { href: '/learn/', label: "I'm curious about death", sub: 'Short, honest lessons for any age' },
  { href: '/learn/who-would-speak-for-you/', label: 'I want to prepare', sub: 'Start with one question' },
  { href: '/care/', label: "I'm caring for someone", sub: 'A step-by-step caregiver path' },
  { href: '/resources/?need=hospice', label: "I'm facing serious illness", sub: 'Hospice, comfort and your rights' },
  { href: '/help-now/', label: 'Someone has died', sub: 'What to do first, in plain steps' },
  { href: '/resources/?need=grief', label: "I'm living with grief", sub: 'Support, and you are not alone' },
];
