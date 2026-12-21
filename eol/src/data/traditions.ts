/* The Observatory's eight stars: one remembrance custom each, matched to the eight painted stars in
   observatory-wide.webp (x/y are percent of the painting). Written plainly, "many", never "all"; checked against
   the sources listed. Add or change words here, not in the page. */
export interface Tradition { id: string; star: [number, number]; short: string; title: string; from: string; body: string[]; src: [string, string] }
export const TRADITIONS: Tradition[] = [
  { id: 'altar', star: [3.6, 33], short: 'Marigolds and photos', title: 'An altar of marigolds and photos', from: 'Día de los Muertos, Mexico and many Latin American families, November 1 and 2',
    body: ['Families build an ofrenda, a home altar, with photos of people who have died, their favorite foods, water and bright orange marigolds.', 'Many believe the marigolds\u2019 color and scent help guide the dead home for a visit. It is a time of remembering with food, music and stories, not only sadness.'],
    src: ['Smithsonian Magazine', 'https://www.smithsonianmag.com/travel/meaning-behind-six-objects-dia-de-los-muertos-altars-180973442/'] },
  { id: 'river', star: [14, 11], short: 'Lanterns on water', title: 'Lanterns floating on a river', from: 'Obon, Japan, in July or August',
    body: ['During Obon, many Japanese families welcome the spirits of their ancestors home.', 'On the last day, some families float paper lanterns on rivers or the sea, or light a fire, to send the spirits gently back.'],
    src: ['Nippon.com', 'https://www.nippon.com/en/articles/-/16752'] },
  { id: 'candle', star: [22, 39], short: 'A candle all day', title: 'A candle that burns for a whole day', from: 'Yahrzeit, Jewish families, each year on the anniversary of a death',
    body: ['On the Hebrew date of the death, many Jewish families light a memorial candle at sundown. It burns for about 25 hours, until the next sunset.', 'Some families use an electric candle instead, for safety.'],
    src: ['My Jewish Learning', 'https://www.myjewishlearning.com/article/yahrzeit-remembering-on-the-anniversary-of-a-death/'] },
  { id: 'stones', star: [39.5, 21], short: 'Stones on a grave', title: 'A small stone left on a grave', from: 'Jewish families, when they visit a grave',
    body: ['Instead of flowers, many Jewish visitors leave a small stone on the headstone.', 'A flower fades, but a stone lasts. It quietly says: someone was here, and you are remembered.'],
    src: ['My Jewish Learning', 'https://www.myjewishlearning.com/article/putting-stones-on-jewish-graves/'] },
  { id: 'table', star: [52, 47], short: 'A place at the table', title: 'A place at the table', from: 'Qing Ming in Chinese families each April, and many families everywhere on holidays',
    body: ['At Qing Ming, many Chinese families visit and clean the graves of relatives, set out food, tea and flowers, and then take the food home to eat together.', 'Many families of every background set a place, or cook someone\u2019s favorite dish, on birthdays and holidays.'],
    src: ['Roots.sg, Singapore National Heritage Board', 'https://www.roots.gov.sg/ich-landing/ich/qing-ming-festival'] },
  { id: 'petals', star: [56, 6], short: 'Petals on a river', title: 'Ashes and petals in flowing water', from: 'Many Hindu families, after a cremation',
    body: ['After a cremation, many Hindu families place the ashes in flowing water, often a sacred river, sometimes with flowers.', 'The water should be moving, not still. Many see this as returning the body to the natural world it came from.'],
    src: ['USC Digital Folklore Archives', 'https://folklore.usc.edu/death-ash-rituals/'] },
  { id: 'tree', star: [82, 55], short: 'A tree that grows', title: 'A tree planted in their name', from: 'Families of many backgrounds',
    body: ['Some families plant a tree for someone who has died, in a garden, a park or a memorial forest.', 'Each year it grows, and visiting it becomes a way to sit with them for a while.'],
    src: ['', ''] },
  { id: 'quilt', star: [96.4, 39], short: 'A quilt of their clothes', title: 'A quilt made from their clothes', from: 'Families of many backgrounds',
    body: ['Some families sew a memory quilt from the shirts, dresses or blankets of someone who has died.', 'It turns things that are hard to give away into something warm to hold.'],
    src: ['', ''] },
];
/* Big questions: how many traditions understand death, side by side. "Many", never "all"; no tradition first by default. */
export const VIEWS: [string, string][] = [
  ['Many Christians', 'believe that after death a person can live on with God, and hope for resurrection.'],
  ['Many Muslims', 'believe the soul lives on after death and that God will judge each person, with paradise as the hope.'],
  ['Many Jewish people', 'focus most on living well and remembering, and hold a range of beliefs about a world to come.'],
  ['Many Hindus and Buddhists', 'believe in rebirth: life continues in new forms until the soul is freed or a person reaches enlightenment.'],
  ['Many Indigenous nations', 'have their own teachings about the spirit\u2019s journey, best learned from that community.'],
  ['Many people who are not religious', 'believe this life is the one we have, and that people live on through love, memory and what they leave behind.'],
  ['Many people', 'are simply not sure. That is an honest answer, and a common one.'],
];
