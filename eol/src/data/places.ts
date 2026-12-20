/* The world between earth and sky. Places are freely open, never stages or levels. `open: false` places
   still link somewhere useful today (`fallback`), so no door in the world is a dead end. */
export interface Place {
  id: string; name: string; plain: string; about: string; guide: string; guideNote: string;
  href: string; open: boolean; fallback?: { href: string; label: string }; scene: 'garden' | 'house' | 'workshop' | 'village' | 'sanctuary' | 'river' | 'memory' | 'sky';
}

export const PLACES: Place[] = [
  { id: 'welcome-garden', name: 'Welcome Garden', plain: 'Where to begin', about: 'Find a starting point that fits what you are going through today.', guide: 'The Lantern Keeper', guideNote: 'clarity, direction and finding help', href: '/world/', open: true, scene: 'garden' },
  { id: 'house-of-life', name: 'House of Life', plain: 'Learn about life and death', about: 'Short, honest lessons about life cycles, the body, feelings, myths and how people remember.', guide: 'The Steward', guideNote: 'life, preparation and responsibility', href: '/learn/', open: true, scene: 'house' },
  { id: 'workshop', name: 'Workshop', plain: 'Prepare your wishes', about: 'Wills, wishes and advance directives, one question at a time.', guide: 'The Steward', guideNote: 'life, preparation and responsibility', href: '/learn/who-would-speak-for-you/', open: false, fallback: { href: '/learn/who-would-speak-for-you/', label: 'Try the first activity: Who would speak for you?' }, scene: 'workshop' },
  { id: 'village', name: 'Village', plain: 'Caregiving and community help', about: 'A step-by-step path for caregivers, with checked national services.', guide: 'The Companion', guideNote: 'care, compassion and comfort', href: '/care/', open: true, scene: 'village' },
  { id: 'sanctuary', name: 'Sanctuary', plain: 'Serious illness and comfort', about: 'Hospice, palliative care, comfort and your rights as a patient.', guide: 'The Companion', guideNote: 'care, compassion and comfort', href: '/resources/?need=hospice', open: false, fallback: { href: '/resources/?need=hospice', label: 'Hospice and care resources' }, scene: 'sanctuary' },
  { id: 'crossing', name: 'Crossing', plain: 'After a death', about: 'The practical steps after someone dies, in order, without rushing you.', guide: 'The River Guide', guideNote: 'change, uncertainty and transitions', href: '/help-now/', open: false, fallback: { href: '/help-now/', label: 'What to do first after a death' }, scene: 'river' },
  { id: 'memory-garden', name: 'Memory Garden', plain: 'Grief and remembrance', about: 'Grief, healing, legacy and ways to remember someone.', guide: 'The Rememberer', guideNote: 'love, memories and legacy', href: '/resources/?need=grief', open: false, fallback: { href: '/learn/why-death-brings-feelings/', label: 'Lesson: Why death brings so many feelings' }, scene: 'memory' },
  { id: 'observatory', name: 'Observatory', plain: 'Beliefs and big questions', about: 'Spirituality, philosophy and culture, without telling you what to believe.', guide: 'The Stargazer', guideNote: 'curiosity, philosophy and mystery', href: '/learn/how-people-remember/', open: false, fallback: { href: '/learn/how-people-remember/', label: 'Lesson: How people around the world remember' }, scene: 'sky' },
];
