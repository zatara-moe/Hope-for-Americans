/* The Library of Hope: one record per resource. Lessons, the caregiver path and the directory all read from
   here, so a fix in one place fixes it everywhere. Every link was opened and read by hand on `verified`.
   Only national, free (or free-to-use) services are in the first slice. */

export type Need = 'caregiver' | 'financial' | 'legal' | 'hospice' | 'grief' | 'learn' | 'planning' | 'after-death' | 'crisis' | 'near-me';
export type Kind = 'Government' | 'Nonprofit';

export interface Resource {
  id: string;
  name: string;
  by: string;
  kind: Kind;
  summary: string;
  needs: Need[];
  cost: string;
  coverage: string;
  url: string;
  phone?: string;
  hours?: string;
  languages?: string;
  eligibility?: string;
  note?: string;
  verified: string;
}

export const NEEDS: { id: Need; label: string }[] = [
  { id: 'caregiver', label: 'Caregiver support' },
  { id: 'financial', label: 'Financial help' },
  { id: 'legal', label: 'Legal and planning' },
  { id: 'hospice', label: 'Hospice and care' },
  { id: 'grief', label: 'Grief support' },
  { id: 'after-death', label: 'After a death' },
  { id: 'near-me', label: 'Help near me' },
  { id: 'crisis', label: 'Crisis support' },
];

export const RESOURCES: Resource[] = [
  {
    id: 'eldercare-locator', name: 'Eldercare Locator', by: 'U.S. Administration for Community Living', kind: 'Government',
    summary: 'Connects older adults and caregivers with their local Area Agency on Aging for meals, rides, in-home help, respite and benefits counseling.',
    needs: ['caregiver', 'near-me', 'financial'], cost: 'Free', coverage: 'Nationwide',
    url: 'https://eldercare.acl.gov/', phone: '1-800-677-1116', hours: 'Monday to Friday, 8 a.m. to 9 p.m. Eastern. Text chat in the same hours.',
    languages: 'English, Spanish and more than 150 languages by phone', verified: '2026-12-20',
  },
  {
    id: 'respite-locator', name: 'National Respite Locator', by: 'ARCH National Respite Network', kind: 'Nonprofit',
    summary: 'Search for respite care near you: short breaks for family caregivers, from in-home help to adult day programs.',
    needs: ['caregiver', 'near-me'], cost: 'Free to search', coverage: 'Nationwide',
    url: 'https://archrespite.org/caregiver-resources/respitelocator/',
    note: 'The locator lists providers but does not check them. Ask each provider about licensing and references.', verified: '2026-12-20',
  },
  {
    id: 'va-caregiver', name: 'VA Caregiver Support Program', by: 'U.S. Department of Veterans Affairs', kind: 'Government',
    summary: 'Support, training and a local Caregiver Support Team for people caring for a Veteran, including a national support line.',
    needs: ['caregiver', 'financial'], cost: 'Free', coverage: 'Nationwide', eligibility: 'Caregivers of Veterans',
    url: 'https://www.caregiver.va.gov/', phone: '1-855-260-3274', verified: '2026-12-20',
  },
  {
    id: 'fca', name: 'Family Caregiver Alliance', by: 'Family Caregiver Alliance (National Center on Caregiving)', kind: 'Nonprofit',
    summary: 'Plain fact sheets, videos and the CareNav tool for family caregivers: dementia, stroke, burnout, hiring help, end-of-life care.',
    needs: ['caregiver', 'learn'], cost: 'Free information', coverage: 'Nationwide (some local services in the San Francisco Bay Area)',
    url: 'https://www.caregiver.org/', verified: '2026-12-20',
  },
  {
    id: 'medicare-hospice', name: 'Medicare hospice coverage', by: 'Medicare.gov', kind: 'Government',
    summary: 'Who qualifies for hospice under Medicare, what it covers, and what it costs. For most people on Medicare, hospice care itself costs $0.',
    needs: ['hospice', 'financial'], cost: 'Free information', coverage: 'Nationwide', eligibility: 'People with Medicare Part A',
    url: 'https://www.medicare.gov/coverage/hospice-care',
    note: 'A doctor must certify a life expectancy of six months or less, and the person chooses comfort care instead of treatment to cure the illness.', verified: '2026-12-20',
  },
  {
    id: 'caringinfo-ad', name: 'Advance directive forms by state', by: 'CaringInfo, National Alliance for Care at Home', kind: 'Nonprofit',
    summary: "Free advance directive forms for every state, with each state's instructions for witnesses and notarization.",
    needs: ['legal', 'planning', 'hospice'], cost: 'Free', coverage: 'All 50 states and D.C.',
    url: 'https://caringinfo.org/planning/advance-directives/by-state/', verified: '2026-12-20',
  },
  {
    id: 'conversation-project', name: 'The Conversation Project', by: 'Institute for Healthcare Improvement', kind: 'Nonprofit',
    summary: 'Conversation starter guides for talking with family about what matters most at the end of life, including choosing a health care proxy.',
    needs: ['planning', 'learn'], cost: 'Free guides', coverage: 'Nationwide', languages: 'Guides in several languages',
    url: 'https://theconversationproject.org/', verified: '2026-12-20',
  },
  {
    id: 'usagov-death', name: 'Dealing with the death of a loved one', by: 'USAGov', kind: 'Government',
    summary: 'Which government agencies to notify, how to get death certificates, and survivor and burial benefits.',
    needs: ['after-death', 'financial'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://www.usa.gov/death-loved-one',
    // The note changes by itself on the first build after USAGov's phone and chat help ends.
    note: new Date() < new Date('2026-12-30T00:00:00-08:00') ? 'USAGov has announced that its phone and chat help ends on December 29, 2026. The website stays available.' : 'USAGov no longer offers help by phone or chat. Everything on the website is still available.', verified: '2026-12-20',
  },
  {
    id: 'usagov-report', name: 'Agencies to notify when someone dies', by: 'USAGov', kind: 'Government',
    summary: 'A checklist of who to tell: Social Security, the IRS, the DMV, Veterans Affairs and others.',
    needs: ['after-death'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://www.usa.gov/report-a-death', verified: '2026-12-20',
  },
  {
    id: 'ftc-funeral', name: 'The FTC Funeral Rule', by: 'Federal Trade Commission', kind: 'Government',
    summary: 'Your rights when buying funeral services: itemized prices, prices by phone, and buying only what you want.',
    needs: ['after-death', 'financial', 'legal'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://consumer.ftc.gov/articles/ftc-funeral-rule', verified: '2026-12-20',
  },
  {
    id: 'ssa-death', name: 'When someone dies', by: 'Social Security Administration', kind: 'Government',
    summary: 'How a death is reported to Social Security, survivor benefits for family, and the one-time $255 death payment for a spouse or some children.',
    needs: ['after-death', 'financial'], cost: 'Free', coverage: 'Nationwide',
    url: 'https://www.ssa.gov/personal-record/when-someone-dies', phone: '1-800-772-1213',
    note: 'Funeral homes usually report the death for you. TTY: 1-800-325-0778.', verified: '2026-12-21',
  },
  {
    id: 'va-burial', name: 'Burials and memorials', by: 'U.S. Department of Veterans Affairs', kind: 'Government',
    summary: 'Burial in a VA national cemetery, a headstone or marker, a Presidential Memorial Certificate, and a burial allowance toward funeral and burial costs.',
    needs: ['after-death', 'financial'], cost: 'Free', coverage: 'Nationwide', eligibility: 'Veterans and some family members',
    url: 'https://www.va.gov/burials-memorials/', phone: '1-800-827-1000', verified: '2026-12-21',
  },
  {
    id: 'cfpb-debt', name: 'Debts of a relative who has died', by: 'Consumer Financial Protection Bureau', kind: 'Government',
    summary: 'Whether you have to pay a relative\'s debts (usually not), the exceptions, and what debt collectors may and may not say to you.',
    needs: ['after-death', 'financial', 'legal'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://www.consumerfinance.gov/ask-cfpb/can-i-be-personally-responsible-for-paying-deceased-relatives-debts-can-debt-collector-contact-me-about-those-debts-en-1469/', verified: '2026-12-21',
  },
  {
    id: 'nia-eol', name: 'End of life', by: 'National Institute on Aging (NIH)', kind: 'Government',
    summary: 'Plain, reviewed articles: what end-of-life care is, what happens when someone dies, what to do after, and getting help for grief.',
    needs: ['learn', 'hospice', 'grief'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://www.nia.nih.gov/health/end-of-life', verified: '2026-12-20',
  },
  {
    id: 'dougy', name: 'Dougy Center', by: 'The National Grief Center for Children & Families', kind: 'Nonprofit',
    summary: 'Grief resources for children, teens, young adults and the adults who care for them.',
    needs: ['grief', 'learn'], cost: 'Free resources', coverage: 'Nationwide (in-person groups in Portland, Oregon)',
    url: 'https://www.dougy.org/grief-resources/', verified: '2026-12-20',
  },
  {
    id: 'nia-grief', name: 'Coping with grief and loss', by: 'National Institute on Aging (NIH)', kind: 'Government',
    summary: 'What grief can feel like, ways to cope day to day, and the signs that grief has become too heavy to carry alone.',
    needs: ['grief', 'learn'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://www.nia.nih.gov/health/grief-and-mourning/coping-grief-and-loss', verified: '2026-12-21',
  },
  {
    id: 'compassionate-friends', name: 'The Compassionate Friends', by: 'The Compassionate Friends (nonprofit)', kind: 'Nonprofit',
    summary: 'Peer support for parents, grandparents and siblings after the death of a child of any age, from any cause. Local chapters, online chat and groups.',
    needs: ['grief', 'near-me'], cost: 'Free', coverage: 'Over 500 chapters in every state, D.C. and Puerto Rico',
    url: 'https://www.compassionatefriends.org/when-a-child-dies/', phone: '877-969-0010', verified: '2026-12-21',
  },
  {
    id: 'taps', name: 'TAPS', by: 'Tragedy Assistance Program for Survivors', kind: 'Nonprofit',
    summary: 'Care for anyone grieving someone who served in the U.S. armed forces: family, friends and fellow service members.',
    needs: ['grief', 'crisis'], cost: 'Free', coverage: 'Nationwide', hours: '24 hours a day, every day', eligibility: 'Anyone grieving a military or Veteran death',
    url: 'https://www.taps.org/faq/', phone: '800-959-8277', verified: '2026-12-21',
  },
  {
    id: 'nia-palliative', name: 'What are palliative care and hospice care?', by: 'National Institute on Aging (NIH)', kind: 'Government',
    summary: 'The difference between palliative care, which can start at diagnosis alongside treatment, and hospice, which focuses on comfort.',
    needs: ['hospice', 'learn'], cost: 'Free information', coverage: 'Nationwide',
    url: 'https://www.nia.nih.gov/health/hospice-and-palliative-care/what-are-palliative-care-and-hospice-care', verified: '2026-12-21',
  },
  {
    id: 'palliative-directory', name: 'Palliative Care Provider Directory', by: 'Center to Advance Palliative Care', kind: 'Nonprofit',
    summary: 'Search for palliative care teams near you, in hospitals, nursing homes, clinics or at home.',
    needs: ['hospice', 'near-me'], cost: 'Free to search', coverage: 'Nationwide',
    url: 'https://getpalliativecare.org/howtoget/find-a-palliative-care-team/', verified: '2026-12-21',
  },
  {
    id: '988', name: '988 Suicide & Crisis Lifeline', by: 'SAMHSA and local crisis centers', kind: 'Government',
    summary: 'Call or text 988, or chat online, any time. For emotional distress of any kind, including overwhelming grief, not only thoughts of suicide.',
    needs: ['crisis', 'grief'], cost: 'Free', coverage: 'Nationwide', hours: '24 hours a day, every day', languages: 'English and Spanish, interpreters by phone',
    url: 'https://988lifeline.org/', phone: '988', verified: '2026-12-20',
  },
];

export const byId = (id: string) => {
  const r = RESOURCES.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown resource: ${id}`);
  return r;
};
