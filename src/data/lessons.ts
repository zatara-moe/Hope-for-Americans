/* House of Life lessons. Each lesson is written three ways (Simply, Explore, In depth) so a visitor picks the
   depth without telling us their age. All three are in the page HTML; script only turns them into tabs.
   Medical lines follow the National Institute on Aging; nothing here is medical or legal advice. */

export interface Lesson {
  slug: string; meta?: string; also?: { href: string; label: string }; title: string; question: string; star: string; minutes: number; summary: string;
  simply: string[]; explore: string[]; deep: string[];
  reflect: string; review?: string; resources: string[]; sources: { label: string; url: string }[]; next: string[];
}

const NIA = { label: 'National Institute on Aging: End of life', url: 'https://www.nia.nih.gov/health/end-of-life' };

export const LESSONS: Lesson[] = [
  {
    slug: 'why-living-things-die', meta: 'A gentle explanation of why living things die, for children and adults: life cycles, what death means for the body, and why questions are good.', star: 'life', minutes: 4,
    title: 'Why do living things die?', question: 'Why does everything that lives also end?',
    summary: 'Every living thing has a life cycle. Understanding it can make death less frightening and life more precious.',
    simply: [
      'Every living thing has a life cycle. Living things are born, grow, change and, one day, die.',
      'When a person dies, their body stops working, and it does not start again. They no longer breathe, eat, feel pain or feel cold.',
      'It is natural to have questions and feelings about this. Asking them is a good thing.',
    ],
    explore: [
      'A tree grows from a seed, gives shade and seeds of its own for many years, and then dies. Its fallen wood feeds the soil that new trees grow from. Nothing in nature lasts forever, and nothing is wasted.',
      'Our bodies are made of trillions of cells. Cells repair themselves and are replaced, but over a long life that repair slowly becomes less complete. Illness or injury can also stop the body from working sooner.',
      'Death is permanent. Using clear words such as "died" and "dead", instead of "went to sleep" or "we lost her", helps children and adults understand what has happened.',
    ],
    deep: [
      'Biologists describe aging (senescence) as the gradual decline in how well a body repairs and maintains itself. Different species age at very different rates, and scientists are still studying why.',
      'In medicine, death is the permanent end of circulation and breathing, or of all brain function. Doctors use agreed tests to confirm it, and laws in each state describe how death is declared.',
      'Many thinkers have argued that knowing life is limited is what gives our days their weight. The ancient Stoics practiced remembering death to live more fully; many faiths and cultures hold their own teachings on what life and death mean. You can explore those in the lesson on how people remember.',
    ],
    reflect: 'What is something in nature you have watched change over time?',
    resources: ['nia-eol'], sources: [NIA], next: ['what-happens-near-the-end', 'how-people-remember'],
  },
  {
    slug: 'what-happens-near-the-end', also: { href: '/bedside/', label: 'What to say when someone is dying' }, meta: 'What happens in the body near the end of life: sleep, eating, breathing and other common changes, how families can comfort, and when to call for help.', star: 'body', minutes: 5,
    title: 'What happens in the body near the end of life?', question: 'What changes can a family expect when someone is dying?',
    summary: 'Knowing the common changes near the end of life helps families stay calm, offer comfort and know when to ask for help.',
    simply: [
      'When someone is close to dying, their body slowly gets ready to stop. They may sleep a lot, eat and drink very little, and talk less.',
      'These changes are usually a natural part of dying, not a sign that something is going wrong.',
      'Being nearby, holding a hand and speaking gently can be a comfort. Many people believe hearing stays for a long time, so it is good to keep talking kindly.',
    ],
    explore: [
      'In the last days and hours, many people sleep more, eat and drink less, and may not want food at all. Forcing food or fluids can cause discomfort, so let them lead. Moistening the lips and mouth can help.',
      'Breathing often changes. It may slow down, speed up, or pause for a while. A rattling sound can happen when the person can no longer clear their throat. It is usually more upsetting for the family than for the person.',
      'Hands and feet may feel cool and look blotchy or bluish as circulation slows. Some people become restless or confused; others become very calm.',
      'A hospice or palliative care team can explain each change and help with comfort. If you are not sure whether something is normal, call them, any time of day.',
    ],
    deep: [
      'The National Institute on Aging lists common signs in the final days: more sleep, less appetite and thirst, changes in breathing, cool skin, confusion, and loss of bladder or bowel control.',
      'Comfort care focuses on pain, shortness of breath, skin care, anxiety and spiritual needs. Medicines such as opioids, used carefully by a care team, ease pain and breathlessness; they are a normal part of hospice care.',
      'Every death is different. Some people rally briefly and seem stronger shortly before death. Others decline quietly. There is no right way for it to unfold, and families who miss the final moment have not failed.',
    ],
    reflect: 'If someone you love were dying, what would you most want them to feel?',
    resources: ['nia-eol', 'medicare-hospice'], sources: [NIA, { label: 'Medicare.gov: Hospice care', url: 'https://www.medicare.gov/coverage/hospice-care' }], next: ['why-death-brings-feelings', 'who-would-speak-for-you'],
  },
  {
    slug: 'why-death-brings-feelings', meta: 'Why grief brings sadness, anger, numbness and even relief, why it has no right order or deadline, and when to reach out for support.', star: 'grief', minutes: 4,
    title: 'Why does death bring so many feelings?', question: 'Why does grief feel the way it does?',
    summary: 'Grief is how love continues after a loss. It has no right order, no deadline and no score.',
    simply: [
      'When someone dies, we can feel sad, angry, scared, numb, or even relieved. Sometimes all on the same day.',
      'All of these feelings are normal. Grief is a sign of how much someone mattered.',
      'Talking with someone you trust can help. You do not have to feel better by a certain day.',
    ],
    explore: [
      'Grief affects the whole person: sleep, appetite, focus, energy and memory. Feeling foggy or forgetful after a loss is common.',
      'You may have heard of "five stages of grief". They were first described in 1969 for people who were themselves dying, and most people do not move through them in order. Grief often comes in waves, and an anniversary, a song or a smell can bring it back.',
      'People also grieve before a death, while caring for someone who is very ill. This is sometimes called anticipatory grief.',
    ],
    deep: [
      'Researchers describe grief as moving back and forth between facing the loss and rebuilding daily life. Both are part of healthy grieving.',
      'Many people keep a "continuing bond" with someone who died: talking to them, keeping traditions, carrying their values. This is not a failure to let go.',
      'For some people, intense grief stays for a long time and makes daily life very hard. If that is happening to you, a doctor, counselor or grief support group can help. If you are in crisis, call or text 988 at any hour.',
    ],
    reflect: 'Who is someone you could talk to when a feeling gets heavy?',
    resources: ['nia-eol', 'dougy', '988'], sources: [NIA, { label: 'Dougy Center: Grief resources', url: 'https://www.dougy.org/grief-resources/' }], next: ['myths-about-death', 'how-people-remember'],
  },
  {
    slug: 'myths-about-death', meta: 'Five common myths about death and dying, such as hospice meaning giving up, and what Medicare, the NIA and other sources say instead.', star: 'myths', minutes: 4,
    title: 'Common myths about death and dying', question: 'What do many people believe about death that is not quite true?',
    summary: 'Five things many people believe about death and dying, and what reviewed sources say instead.',
    simply: [
      'Some things people say about death are not quite true. Below are five of them. Guess first, then open each one to see what is known.',
    ],
    explore: [
      'Myths spread because death is hard to talk about. When nobody asks questions, guesses fill the silence. Checking a few common beliefs can make planning and caregiving much easier.',
    ],
    deep: [
      'Each answer below links to the source it comes from. Laws and benefits change, and they can differ by state, so treat these as a starting point for questions to ask a professional.',
    ],
    reflect: 'Was there a belief here you had heard before? Where did you first hear it?',
    resources: ['medicare-hospice', 'caringinfo-ad', 'ftc-funeral'],
    sources: [{ label: 'Medicare.gov: Hospice care', url: 'https://www.medicare.gov/coverage/hospice-care' }, { label: 'CaringInfo: Advance directives by state', url: 'https://caringinfo.org/planning/advance-directives/by-state/' }, { label: 'FTC: The Funeral Rule', url: 'https://consumer.ftc.gov/articles/ftc-funeral-rule' }, NIA],
    next: ['who-would-speak-for-you', 'why-death-brings-feelings'],
  },
  {
    slug: 'how-people-remember', star: 'beliefs', minutes: 5,
    title: 'How people around the world remember', question: 'How do different cultures and beliefs honor those who have died?',
    summary: 'Every culture has ways to say goodbye and remember. A few examples, offered with respect and without telling you what to believe.',
    simply: [
      'All over the world, people have special ways to say goodbye and to remember someone who died.',
      'Some light candles, share food, tell stories, visit graves or build a small table of photos and flowers.',
      'Families believe different things about what happens after death. It is good to be curious and kind about what others believe.',
    ],
    explore: [
      'In Mexico and many Mexican American families, Día de los Muertos (around November 1 and 2) welcomes the memory of loved ones with ofrendas: altars of photos, marigolds, candles and favorite foods.',
      'In Jewish tradition, close family often "sit shiva" for seven days after a burial, while friends visit, bring food and share memories.',
      'In China and in many Chinese families abroad, the Qingming Festival in early spring is a day to sweep and tend family graves. In Japan, the summer Obon season honors ancestors, often with lanterns.',
      'In Islamic tradition, burial usually happens quickly, often within a day. Many Christian traditions remember the dead on All Souls\' Day. Many people who are not religious hold a celebration of life.',
    ],
    deep: [
      'Practices vary widely inside every tradition, by country, family and person. The examples here are simplified; the best way to understand someone\'s tradition is to ask them with respect.',
      'Philosophers and faiths have answered "what happens after death?" in many ways: continued existence of the soul, resurrection, rebirth, union with something greater, living on in memory and in nature, or simply an end. Hope for Americans does not present any of these as established fact.',
      'What most traditions share is that remembering is done together. Ritual gives grief a shape, a time and a community.',
    ],
    reflect: 'Is there a way your family remembers people? What would you want to be part of how you are remembered?',
    resources: ['dougy'], sources: [],
    review: 'Each custom here is described in general terms. Practice varies between families and places, so the best guide is someone who lives it.',
    next: ['why-living-things-die', 'why-death-brings-feelings'],
  },
];

/** The five myths, shown as a guess-then-reveal activity in the myths lesson. */
export const MYTHS = [
  { claim: 'Choosing hospice means giving up.', verdict: 'Not true', answer: 'Hospice changes the goal from curing an illness to comfort and quality of life. Many people say it gave them better days with family. Under Medicare, a person can stop hospice and return to treatment aimed at a cure.', src: 'https://www.medicare.gov/coverage/hospice-care' },
  { claim: 'You need a lawyer to write an advance directive.', verdict: 'Usually not', answer: 'Every state has its own advance directive form, and most can be completed without a lawyer. States differ on whether witnesses or a notary are needed, so follow your state\'s instructions.', src: 'https://caringinfo.org/planning/advance-directives/by-state/' },
  { claim: 'Grief happens in five stages, in order.', verdict: 'Not quite', answer: 'The five stages were first described for people facing their own death, not as a checklist for mourners. Most people move back and forth between feelings, and grief often comes in waves.', src: 'https://www.nia.nih.gov/health/end-of-life' },
  { claim: 'The law requires embalming.', verdict: 'Not for routine deaths', answer: 'Under the FTC Funeral Rule, a funeral home must tell you that embalming is not required by law except in certain special cases. Direct cremation and immediate burial do not need it.', src: 'https://consumer.ftc.gov/articles/ftc-funeral-rule' },
  { claim: 'Talking about death makes it more likely or more frightening.', verdict: 'Not true', answer: 'Talking about death does not cause it. Families who talk early often feel more prepared and less alone when the time comes, and the people around them know what they would want.', src: 'https://theconversationproject.org/' },
];

export const getLesson = (slug: string) => LESSONS.find((l) => l.slug === slug);
