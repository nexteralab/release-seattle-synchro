import { z } from 'zod'
import { defineBlock } from './define'
import { F } from './fields'

const bg = () => F.select('Background', ['white', 'gray'], { white: 'White', gray: 'Light gray' })

// Secciones del home que no son componentes comunes. Los defaults son el texto y las fotos
// de hoy: sin ediciones, la página se ve igual que antes del constructor.

export const homeHero = defineBlock({
  label: 'Home hero',
  description: 'Full-screen photo with the big title, a label, a sentence, a button and the swimmers picture.',
  schema: z.object({
    eyebrow: F.text('Label above the title'),
    title: F.title('Big title'),
    text: F.text('Sentence under the title'),
    button: F.optLink('Button'),
    background: F.image('Background photo'),
    sideImage: F.optImage('Picture on the right', 'Optional. A transparent PNG looks best.'),
  }),
  defaults: {
    eyebrow: 'Washington - est 2001',
    title: 'Seattle Synchro',
    text: "The Northwest's Premier Artistic Swimming Team.",
    button: { label: 'Contact Us', href: '/contact-us' },
    background: { src: '/images/header.png', alt: 'Seattle Synchro olympic pool' },
    sideImage: { src: '/images/hader_people.png', alt: 'Seattle Synchro artistic swimmers in competition' },
  },
})

export const latestNews = defineBlock({
  label: 'Latest news',
  description: 'The 3 newest published news (they come from Admin › News).',
  schema: z.object({ title: F.title('Title'), seeAll: F.optLink('Link next to the title'), background: bg() }),
  defaults: { title: 'Latest\nNews', seeAll: { label: 'See All', href: '/team/news' }, background: 'white' },
})

export const latestPosts = defineBlock({
  label: 'Latest blog posts',
  description: 'The 3 newest published posts (they come from Admin › Blogs).',
  schema: z.object({ title: F.title('Title'), seeAll: F.optLink('Link next to the title'), background: bg() }),
  defaults: { title: 'Latest from\nOur Blog', seeAll: { label: 'View All', href: '/team/blog' }, background: 'gray' },
})

export const coachesSpotlight = defineBlock({
  label: 'Coaches spotlight',
  description: 'Title, a sentence and the coaches carousel (coaches come from Admin › Coaches).',
  schema: z.object({ title: F.title('Title'), text: F.textarea('Text'), background: bg() }),
  defaults: {
    title: 'Meet Our\nCoaches',
    text: 'Our coaching staff brings decades of elite experience — Olympic competitors, national team coaches, and lifelong artists of the water.',
    background: 'gray',
  },
})

export const HOME_BLOCKS = { homeHero, latestNews, latestPosts, coachesSpotlight }

/** Composición actual del home (lo que se ve hasta que alguien lo edita, y "Reset to design"). */
export const homeLayout = [
  { type: 'homeHero' },
  {
    type: 'textImage',
    props: {
      eyebrow: 'Limited Spots Available',
      title: 'Summer Camp',
      text: 'Experience the magic of artistic swimming this summer. Our intensive camp offers world-class coaching for all skill levels in the beautiful Pacific Northwest.',
      image: { src: '/images/image_summer_camp.jpg', alt: 'Artistic swimming summer camp' },
      imageSide: 'right',
      frame: true,
      primary: { label: 'Learn More', href: '/programs/summer-camp' },
      secondary: { label: 'Register Now', href: 'https://www.seattlesynchrosst.com/page/system/classreg-shopping' },
      background: 'white',
    },
  },
  {
    type: 'cardGrid',
    props: {
      title: 'Our\nPrograms',
      intro: '',
      seeAll: { label: 'see all', href: '/programs' },
      cards: [
        { image: { src: '/images/program_1.png', alt: 'Beginner artistic swimming program' }, title: 'Beginners', text: 'Introduction to artistic swimming for young athletes building foundational skills.', link: { label: 'Learn More', href: '/programs/beginner' } },
        { image: { src: '/images/program_2.jpg', alt: 'Recreational artistic swimming program' }, title: 'Recreational', text: 'For swimmers with fundamental skills looking to advance their technique and artistry.', link: { label: 'Learn More', href: '/programs/recreational' } },
        { image: { src: '/images/program_3.jpg', alt: 'Competitive artistic swimming program' }, title: 'Competitive', text: 'Elite training for competitive swimmers aiming for national and international competitions.', link: { label: 'Learn More', href: '/programs/competitive' } },
      ],
      background: 'gray',
    },
  },
  { type: 'latestNews' },
  { type: 'coachesSpotlight' },
  {
    type: 'logoGrid',
    props: {
      title: 'Our\nSponsors',
      button: { label: 'Donate', href: 'https://www.seattlesynchrosst.com/page/donate' },
      logos: [
        { image: { src: '/images/sponsor_1.png', alt: 'SwimOutlet.com' }, url: 'https://www.swimoutlet.com/' },
        { image: { src: '/images/sponsor_2.png', alt: 'Ooshirts' }, url: 'https://ooshirts.com/' },
        { image: { src: '/images/sponsor_5.png', alt: 'Grey Coast CrossFit' }, url: 'https://www.greycoastcrossfit.com/' },
        { image: { src: '/images/sponsor_3.png', alt: 'PNA Synchro' }, url: 'https://www.pnasynchro.org/' },
        { image: { src: '/images/sponsor_4.png', alt: 'Dished by Rachel' }, url: 'https://www.dishedbyrachel.com/' },
        { image: { src: '/images/sponsor_6.png', alt: 'Thrive' }, url: 'https://www.thrivesp.com/' },
      ],
      background: 'white',
    },
  },
  { type: 'latestPosts' },
  { type: 'reviews' },
] as const
