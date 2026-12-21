/* The Crossing: the After a death chapter (Release 1). Three parts, each a short run of step cards.
   Every step is checked against the official source named in `checked`; nothing here claims a clinician or
   lawyer reviewed it. `who` names a Library of Hope record (resources.ts), so a fix there fixes it here. */

export interface Step {
  id: string;
  icon: string;            // /art/step-<icon>.webp
  title: string;
  body: string[];          // short plain paragraphs
  list?: string[];         // a short list after the first paragraph
  can_wait?: string;       // what can wait, said plainly
  script?: { label: string; text: string };  // words to copy, for a hard call or message
  who?: string[];          // resource ids
  checked: { name: string; url: string }[];
}

export interface Part {
  slug: string;
  n: number;
  title: string;
  short: string;
  when: string;            // time of day of the painting
  lede: string;
  art: string;             // first-24h | first-week | first-month
  mins: number;
  steps: Step[];
}

const USAGOV = { name: 'USAGov', url: 'https://www.usa.gov/death-loved-one' };
const NIA = { name: 'National Institute on Aging', url: 'https://www.nia.nih.gov/health/end-of-life' };
const FTC = { name: 'FTC Funeral Rule', url: 'https://consumer.ftc.gov/articles/ftc-funeral-rule' };
const SSA = { name: 'Social Security', url: 'https://www.ssa.gov/personal-record/when-someone-dies' };
const VA = { name: 'VA burials and memorials', url: 'https://www.va.gov/burials-memorials/' };
const CFPB = { name: 'Consumer Financial Protection Bureau', url: 'https://www.consumerfinance.gov/ask-cfpb/can-i-be-personally-responsible-for-paying-deceased-relatives-debts-can-debt-collector-contact-me-about-those-debts-en-1469/' };
const IDT = { name: 'New York Department of State', url: 'https://dos.ny.gov/key-steps-protecting-deceased-loved-ones-identity' };

/** Choose your door: where the person died decides the first call. Every answer is visible without script. */
export const DOORS = [
  { id: 'home-expected', short: 'call the hospice team if they had one. If not, call their doctor, or 911 and say the death was expected.', img: 'door-home', label: 'At home, and it was expected', first: 'If they were in hospice care, call the hospice team, not 911. A nurse will come, confirm the death and help with next steps. If there was no hospice, call their doctor or 911 and say the death was expected.' },
  { id: 'hospital', short: 'the staff will guide you.', img: 'door-hospital', label: 'In a hospital or care home', first: 'The staff will confirm the death and guide you. They will ask which funeral home to call. You can take time to say goodbye before anyone moves the person.' },
  { id: 'hospice', short: 'the hospice team is with you and will guide you.', img: 'door-hospice', label: 'In a hospice house', first: 'The hospice team is already with you. They will confirm the death, help you call family and contact the funeral home you choose.' },
  { id: 'sudden', short: 'call 911.', img: 'door-road', label: 'Suddenly, or you are not sure', first: 'Call 911. If you are not sure the person has died, the 911 operator will tell you what to do until help arrives. A sudden death may need a medical examiner or coroner, and the police may come. This is routine.' },
];

export const PARTS: Part[] = [
  {
    slug: 'first-day', n: 1, title: 'The first day', short: 'First day', when: 'early morning', art: 'first-24h', mins: 4,
    lede: 'Only a few things matter today. Everything else can wait.',
    steps: [
      {
        id: 'call', icon: 'phone', title: 'Make the first call',
        body: ['Who you call first depends on where they died.'],
        list: DOORS.map((d) => `${d.label}: ${d.short}`),
        can_wait: 'You do not need to call a funeral home in the first minutes. When a death was expected, there is usually no rush.',
        checked: [NIA, USAGOV],
      },
      {
        id: 'time', icon: 'candle', title: 'Take the time you need',
        body: ['When a death was expected, you can sit with the person, hold their hand, pray or simply be quiet. You can wait for family to arrive before the person is moved.', 'Some families wash or dress the person, or follow a custom from their faith or culture. Ask the nurse or funeral home if you want to.'],
        checked: [NIA],
      },
      {
        id: 'tell', icon: 'photo', title: 'Tell the people closest to them',
        body: ['Call two or three people first. Then ask one of them to tell everyone else, so you do not have to say it again and again.'],
        script: { label: 'Words you can use', text: "I have some sad news. [Name] died today. I wanted you to hear it from me. I don't have any plans to share yet. Could you help me tell [the family / their friends]?" },
        checked: [NIA],
      },
      {
        id: 'wishes', icon: 'document', title: 'Look for written wishes',
        body: ['A will, a prepaid funeral plan, or notes about burial, cremation or organ donation may be with their papers. Organ and tissue donation has to be decided quickly, and the hospital or hospice will ask.', 'If you find nothing, that is all right. You can decide together.'],
        checked: [NIA, USAGOV],
      },
      {
        id: 'home', icon: 'pet', title: 'Look after what they left at home',
        body: ['Feed any pets and find someone to care for them. Lock the home, and keep medicines and valuables out of sight. Throw out food that will spoil.'],
        checked: [IDT],
      },
      {
        id: 'rest', icon: 'rest', title: 'Rest, eat and drink water',
        body: ['Grief is hard on the body. Eat something small, drink water and lie down, even if you cannot sleep. Let someone stay with you tonight.', 'If you feel overwhelmed or have thoughts of harming yourself, call or text 988 at any hour.'],
        who: ['988'],
        checked: [{ name: '988 Lifeline', url: 'https://988lifeline.org/' }],
      },
    ],
  },
  {
    slug: 'first-week', n: 2, title: 'The first week', short: 'First week', when: 'late morning', art: 'first-week', mins: 5,
    lede: 'A few decisions, made at your own pace, with help from people around you.',
    steps: [
      {
        id: 'funeral-home', icon: 'wallet', title: 'Choose a funeral home or cremation provider',
        body: ['You do not have to use the first one you call. By law, funeral homes must give you prices on the phone and a written price list to keep. You can buy only the things you want, not a package.', 'You can bring a casket or urn bought somewhere else, and they cannot charge you a fee for it. No state requires routine embalming, and cremation does not need a casket.'],
        script: { label: 'A question to ask on the phone', text: 'Could you tell me your prices for direct cremation and for a simple burial, and send me your General Price List?' },
        who: ['ftc-funeral'],
        checked: [FTC],
      },
      {
        id: 'certificates', icon: 'document', title: 'Order certified death certificates',
        body: ['Banks, insurers, pension plans and agencies may each ask for a certified copy. The funeral home can usually order them for you. Ask how many to get; many families order several.', 'You can order more later from the vital records office in the state where the person died.'],
        checked: [USAGOV],
      },
      {
        id: 'goodbye', icon: 'calendar', title: 'Plan a goodbye that fits them',
        body: ['A funeral, a memorial later on, a small gathering at home or a walk somewhere they loved. There is no wrong way, and it does not have to happen this week.', 'If they served in the military, they may be eligible for burial in a VA national cemetery, a headstone and a burial allowance.'],
        who: ['va-burial'],
        checked: [VA],
      },
      {
        id: 'help', icon: 'soup', title: 'Let people help',
        body: ['People want to help but do not know how. Give each person one clear job: meals, rides, school pickups, walking the dog, answering the phone.'],
        script: { label: 'Words you can use', text: 'Thank you for offering. It would really help if you could [bring a meal on Thursday / pick up the kids / make calls to their friends].' },
        checked: [NIA],
      },
      {
        id: 'notice', icon: 'envelope', title: 'Share the news, if you want to',
        body: ['An obituary or a short notice online is a choice, not a rule. If you write one, leave out their home address, full birth date and mother\'s maiden name. Thieves look for them.'],
        checked: [IDT],
      },
    ],
  },
  {
    slug: 'first-month', n: 3, title: 'The first month', short: 'First month', when: 'dusk', art: 'first-month', mins: 6,
    lede: 'The paperwork can be done slowly, one call at a time. You can ask someone to sit with you.',
    steps: [
      {
        id: 'ssa', icon: 'phone', title: 'Tell Social Security',
        body: ['Funeral homes usually report the death for you. Ask yours to be sure. If not, call Social Security at 1-800-772-1213.', 'A spouse may get a one-time payment of $255, and some family members can get survivor benefits. Ask when you call.'],
        who: ['ssa-death'],
        checked: [SSA],
      },
      {
        id: 'agencies', icon: 'envelope', title: 'Tell the other agencies and businesses',
        body: ['USAGov keeps a list of who to tell: Medicare, the VA, the IRS, the DMV, the passport office and others. Then banks, insurers, the pension plan, utilities and phone companies.', 'Keep a simple notebook: who you called, the date and what they said.'],
        who: ['usagov-report'],
        checked: [USAGOV],
      },
      {
        id: 'identity', icon: 'laptop', title: 'Protect their identity',
        body: ['Send a copy of the death certificate to the three credit bureaus (Equifax, Experian and TransUnion) and ask them to mark the file as deceased. Close or memorialize email and social media accounts when you are ready.'],
        checked: [IDT],
      },
      {
        id: 'debts', icon: 'wallet', title: 'Do not pay their debts from your own money',
        body: ['Debts are paid from what the person left, called the estate. Generally, family members do not have to pay them. You may owe a debt if you co-signed it, held the account jointly, or in some states as a spouse.', 'A debt collector may contact you to find out who handles the estate, but should not ask you to pay.'],
        who: ['cfpb-debt'],
        checked: [CFPB],
      },
      {
        id: 'estate', icon: 'keys', title: 'Find out who handles the estate',
        body: ['If there is a will, it usually names an executor. If not, a court can appoint someone. The rules differ by state. The probate court clerk in their county, or a local legal aid office, can explain the steps.'],
        can_wait: 'Belongings can wait. There is no deadline for sorting clothes, photos or a room.',
        checked: [USAGOV, CFPB],
      },
      {
        id: 'grief', icon: 'candle', title: 'Let grief take its time',
        body: ['Grief does not follow a schedule, and it can look like tiredness, anger, numbness or busyness as well as tears. Talking with others who have lost someone can help.'],
        who: ['988', 'dougy'],
        checked: [NIA],
      },
    ],
  },
];

export const CHAPTER = { n: 6, name: 'The Crossing', plain: 'After a death', href: '/after-a-death/' };
