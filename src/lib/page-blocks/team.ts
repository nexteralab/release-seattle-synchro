import { z } from 'zod'
import { defineBlock, type LayoutDraft } from './define'
import { F } from './fields'

// /team/* y /contact-us como bloques. Páginas sin datos en config: los defaults son el texto de hoy.

/** Íconos que se pueden elegir en Values / Vision (lucide, ver ICONS en site-blocks/team.tsx). */
export const TEAM_ICONS = ['heart', 'users', 'check', 'trending', 'zap', 'shield', 'smile', 'star', 'gift', 'leaf', 'chart', 'checkCircle'] as const
const icon = () =>
  F.select('Icon', TEAM_ICONS, {
    heart: 'Heart', users: 'People', check: 'Checkbox', trending: 'Arrow up', zap: 'Lightning', shield: 'Shield',
    smile: 'Smile', star: 'Star', gift: 'Gift', leaf: 'Leaf', chart: 'Bars', checkCircle: 'Check in a circle',
  })

// ── About Us ──────────────────────────────────────────────
export const aboutHero = defineBlock({
  label: 'About Us: hero photo',
  description: 'The big photo at the top of the About Us page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/about_us_hero.webp', alt: 'Seattle Synchro team at the pool' } },
})

export const aboutIntro = defineBlock({
  label: 'About Us: title + history',
  description: 'The page title, the history text and the logo on the right.',
  schema: z.object({ title: F.title('Title'), text: F.textarea('Text', 'Leave an empty line between paragraphs.'), image: F.optImage('Picture on the right') }),
  defaults: {
    title: 'About Seattle Synchro',
    text: 'The Seattle Synchro Team was founded by Charlotte Davis, 1984 Olympic coach, and has been in the Seattle Metro area for over 25 years. In that time, the Team has produced 5 Olympians - Jillian Penner in the 2008 Summer Olympics.Tracy Ruiz-Conforto and Candy Costie-Burke, who are the 1984 Olympic Gold Medalists. Keana Hunter and Audrey Kwon most recent silver medalists from Paris 2024. Charlotte Davis, 1984 Olympic coach, and Seattle alum was also recently inducted into the International Swimming Hall of Fame. Seattle Synchro has also seen several of its members receive multiple appointments to US National Teams, as well as elite varsity programs at universities across the country.',
    image: { src: '/images/logo.png', alt: 'Seattle Synchro logo' },
  },
})

export const aboutMission = defineBlock({
  label: 'About Us: mission',
  description: 'Gray section with a centered title and the text in a white box.',
  schema: z.object({ title: F.text('Title'), text: F.textarea('Text') }),
  defaults: {
    title: 'Mission',
    text: "Seattle Synchro's mission is to develop well-rounded and accomplished individuals through a competitive athletic environment in artistic swimming, while striving for excellence both in and out of the pool and cultivating respect and teamwork.",
  },
})

export const aboutVision = defineBlock({
  label: 'About Us: vision',
  description: 'A title, a short line and boxes with an icon and a sentence each.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.text('Line under the title'),
    items: F.list('Boxes', z.object({ icon: icon(), text: F.textarea('Text') }), { itemLabel: 'Box', min: 1, max: 8 }),
  }),
  defaults: {
    title: 'Vision',
    intro: 'Our vision is:',
    items: [
      { icon: 'chart', text: 'To provide an atmosphere that inspires athletes to achieve their maximum potential through strong work ethic, discipline, integrity, and sportsmanship.' },
      { icon: 'users', text: 'To develop team unity, where everyone encourages and takes pride in one another, both in and out of the pool.' },
      { icon: 'heart', text: "To instill a lifelong love for sport through enjoyment and accomplishment, throughout any level of the athlete's career." },
      { icon: 'checkCircle', text: 'To help athletes strengthen their mental fitness and emotional intelligence, so that they can grow both physically and mentally into strong individuals.' },
    ],
  },
})

export const aboutValues = defineBlock({
  label: 'About Us: values',
  description: 'Gray section with small white cards: icon, name and a short description.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.text('Line under the title'),
    items: F.list('Values', z.object({ icon: icon(), name: F.text('Name'), description: F.text('Description') }), { itemLabel: 'Value', min: 1, max: 16 }),
  }),
  defaults: {
    title: 'Values',
    intro: "Seattle Synchro's team values are:",
    items: [
      { icon: 'heart', name: 'Respect', description: 'for self and others' },
      { icon: 'users', name: 'Teamwork', description: 'work together to achieve a common goal' },
      { icon: 'check', name: 'Commitment', description: "abide by the club's codes of conduct" },
      { icon: 'trending', name: 'Perseverance', description: 'working hard, overcoming challenges, and finishing what is started' },
      { icon: 'zap', name: 'Proactivity', description: 'to take initiative' },
      { icon: 'shield', name: 'Courage', description: 'strength to handle challenges' },
      { icon: 'smile', name: 'Authenticity', description: 'intentional and kind connection' },
      { icon: 'star', name: 'Joy', description: 'contentment and enjoyment while practicing artistic swimming' },
      { icon: 'star', name: 'Pride', description: 'being proud of Seattle Synchro' },
      { icon: 'gift', name: 'Gratitude', description: 'appreciation for the opportunity to be a part of something bigger than yourself' },
      { icon: 'leaf', name: 'Stewardship', description: 'keeps our environment clean and neat; promotes good sportsmanship and social responsibility' },
    ],
  },
})

export const aboutWhatWeDo = defineBlock({
  label: 'About Us: what we do',
  description: 'Title, paragraphs with a photo on the right, and a checklist below.',
  schema: z.object({
    title: F.text('Title'),
    text: F.textarea('Text', 'Leave an empty line between paragraphs.'),
    image: F.optImage('Photo'),
    items: F.list('Checklist', F.text('Item'), { itemLabel: 'Item', max: 12 }),
  }),
  defaults: {
    title: 'What We Do',
    text: "We believe that the role of the Seattle Synchronized Swim Team is to enhance the physical, social and emotional development of the swimmers through participation in synchronized swimming. This can be achieved through the development of programs to meet the needs of swimmers with varied levels of ability and commitment. We provide a safe and secure environment in which individual swimmers can strive for personal bests. Synchronized swimming is a team sport and we promote team spirit through the involvement of all swimmers, coaches, and parents. Traveling, meeting athletes from across the United States and around the world, and making lifelong friends are all part of the experience. We train 10 months out of the year and compete locally, regionally and nationally year round.\n\nArtistic swimming is the ultimate team sport. Each individual member plays an integral part in the team's ultimate success. Seattle Artistic Swim Team.",
    image: { src: '/images/about.webp', alt: 'Artistic swimmer in the pool' },
    items: [
      'Trains and competes September through June.',
      'Competes locally, regionally and nationally.',
      'Offers Beginner to Advance instruction.',
      'Teams are created by age and skill level.',
      'All coaches have National and/or Olympic backgrounds.',
      'The coaching staff is CPR, First Aid and Safe-Sport Certified',
    ],
  },
})

// ── Coaches ───────────────────────────────────────────────
export const pageHeroPhoto = defineBlock({
  label: 'Hero photo',
  description: 'A full-width photo at the top of the page, no text.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/coaches/hero.webp', alt: 'Our Coaching Team' } },
})

export const centeredTitle = defineBlock({
  label: 'Big centered title',
  description: 'A big centered title with a line under it.',
  schema: z.object({ title: F.title('Title'), text: F.text('Line under the title') }),
  defaults: { title: 'Our Coaching\nTeam', text: 'Meet the dedicated professionals who guide our athletes to excellence' },
})

export const coachesList = defineBlock({
  label: 'Coaches: the coaches',
  description: 'Each coach with photo, bio, specialties and certifications. The coaches are edited in Admin › Coaches.',
  schema: z.object({}),
  defaults: {},
})

// ── Blog / News ───────────────────────────────────────────
export const listHero = defineBlock({
  label: 'Navy title banner',
  description: 'A navy gradient banner with a big white title and a line under it.',
  schema: z.object({ title: F.title('Title'), text: F.text('Line under the title') }),
  defaults: { title: 'Seattle Synchro\nBlog', text: 'Insights, stories, and updates from the world of artistic swimming' },
})

const listTexts = {
  featured: F.text('Label over the first one'),
  recentTitle: F.text('Title over the rest'),
  emptyTitle: F.text('Title when there is nothing yet'),
  emptyText: F.text('Text when there is nothing yet'),
}
export const blogPosts = defineBlock({
  label: 'Blog: the posts',
  description: 'The newest post big, then the rest in cards. The posts are edited in Admin › Blog.',
  schema: z.object(listTexts),
  defaults: { featured: 'Featured Article', recentTitle: 'Recent Articles', emptyTitle: 'Coming Soon', emptyText: "We're working on our first posts. Check back soon!" },
})
export const newsPosts = defineBlock({
  label: 'News: the news',
  description: 'The newest one big, then the rest in cards. The news are edited in Admin › News.',
  schema: z.object(listTexts),
  defaults: { featured: 'Latest News', recentTitle: 'Recent News', emptyTitle: 'Coming Soon', emptyText: "We're working on our first announcements. Check back soon!" },
})

export const newsletter = defineBlock({
  label: 'Newsletter sign-up',
  description: 'Dark band with a title, a text and the email box to subscribe.',
  schema: z.object({
    title: F.text('Title'),
    text: F.textarea('Text'),
    source: F.select('Subscribers get', ['blog', 'news', 'general'], { blog: 'New blog posts', news: 'New news', general: 'General updates' }),
  }),
  defaults: { title: 'Stay Updated', text: 'Subscribe to our newsletter for the latest articles, team updates, and artistic swimming news.', source: 'blog' },
})

// ── Contact ───────────────────────────────────────────────
export const contactHero = defineBlock({
  label: 'Contact: hero',
  description: 'Photo with a small label and the big title at the bottom left.',
  schema: z.object({ eyebrow: F.text('Small label'), title: F.title('Title'), image: F.image('Photo') }),
  defaults: { eyebrow: 'Seattle Synchro', title: 'Get in touch', image: { src: '/images/contact-us.jpg', alt: 'Seattle Synchro contact' } },
})

export const contactMain = defineBlock({
  label: 'Contact: details + form',
  description: 'Email, phone and office hours on the left; the contact form on the right.',
  schema: z.object({
    email: z.email('Use a valid email').meta({ kind: 'text', label: 'Email' }),
    phone: F.text('Phone'),
    hoursTitle: F.text('Office hours title'),
    hours: F.list('Office hours', z.object({ day: F.text('Days'), hours: F.text('Hours', 'Write "Closed" to show it in red.') }), { itemLabel: 'Row', max: 7 }),
    formTitle: F.text('Form title'),
  }),
  defaults: {
    email: 'info@seattlesynchro.com',
    phone: '(206) 596-1899',
    hoursTitle: 'Office Hours',
    hours: [
      { day: 'Monday – Friday', hours: '8:00 AM – 4:00 PM' },
      { day: 'Saturday', hours: 'Closed' },
      { day: 'Sunday', hours: 'Closed' },
    ],
    formTitle: 'Send Us a Message',
  },
})

export const TEAM_BLOCKS = {
  aboutHero, aboutIntro, aboutMission, aboutVision, aboutValues, aboutWhatWeDo,
  pageHeroPhoto, centeredTitle, coachesList, listHero, blogPosts, newsPosts, newsletter, contactHero, contactMain,
}

const contactCta = (title: string, text: string, slot: 'primary' | 'secondary', image: string) => ({
  type: 'ctaBanner',
  props: {
    title, text, image,
    primary: slot === 'primary' ? { label: 'Contact Us', href: '/contact-us' } : { label: '', href: '' },
    secondary: slot === 'secondary' ? { label: 'Contact Us', href: '/contact-us' } : { label: '', href: '' },
  },
})

/** Las páginas tal como están hoy. */
export const TEAM_LAYOUTS = {
  '/team/about-us': [
    { type: 'aboutHero' }, { type: 'aboutIntro' }, { type: 'aboutMission' }, { type: 'aboutVision' }, { type: 'aboutValues' }, { type: 'aboutWhatWeDo' },
    contactCta('Do you want to learn more about us?', 'Join the next generation of champions. Our proven coaching and training programs have developed countless medal-winning athletes.', 'primary', '1'),
  ],
  '/team/coaches': [
    { type: 'pageHeroPhoto' }, { type: 'centeredTitle' }, { type: 'coachesList' },
    contactCta('Train with the Best', 'Our coaching staff is committed to helping you reach your full potential in artistic swimming. Join our programs today.', 'secondary', '2'),
  ],
  '/team/blog': [{ type: 'listHero' }, { type: 'blogPosts' }, { type: 'newsletter' }],
  '/team/news': [
    { type: 'listHero', props: { title: 'Seattle Synchro\nNews', text: 'Competition results, events and the latest announcements from our team' } },
    { type: 'newsPosts' },
    { type: 'newsletter', props: { text: 'Never miss a competition result or team announcement. Subscribe to stay in the loop.', source: 'news' } },
  ],
  '/contact-us': [{ type: 'contactHero' }, { type: 'contactMain' }],
} satisfies Record<string, LayoutDraft>
