import { z } from 'zod'
import { defineBlock } from './define'
import { F } from './fields'

// Componentes listos para cualquier página (Admin › Pages › Add section).
// Mismo diseño que las secciones del sitio: títulos navy en mayúsculas, pastilla verde, botones redondos.

const background = () => F.select('Background', ['white', 'gray', 'navy'], { white: 'White', gray: 'Light gray', navy: 'Navy' })

export const textImage = defineBlock({
  label: 'Image + text',
  description: 'A photo next to a title, text and up to two buttons. Like the Summer Camp section of the home.',
  schema: z.object({
    eyebrow: F.text('Green label', 'Small pill above the title. Empty = no label.'),
    title: F.title('Title'),
    text: F.rich('Text'),
    image: F.image('Photo'),
    imageSide: F.select('Photo side', ['right', 'left'], { right: 'Right', left: 'Left' }),
    frame: F.toggle('Gray frame around the photo'),
    primary: F.optLink('Main button'),
    secondary: F.optLink('Second button'),
    background: background(),
  }),
  defaults: {
    eyebrow: 'New',
    title: 'A new section',
    text: 'Tell visitors something important. Use **bold** for key words and [links](/contact-us) to other pages.',
    image: { src: '/images/team.webp', alt: 'Seattle Synchro team' },
    imageSide: 'right',
    frame: true,
    primary: { label: 'Learn more', href: '/programs' },
    secondary: { label: '', href: '' },
    background: 'white',
  },
})

export const cardGrid = defineBlock({
  label: 'Cards',
  description: 'A title and a row of cards with photo, text and link. Like “Our Programs” on the home.',
  schema: z.object({
    title: F.title('Title'),
    intro: F.textarea('Intro', 'Optional text under the title.'),
    seeAll: F.optLink('Link next to the title', 'e.g. “See all” → /programs. Leave empty to hide.'),
    cards: F.list(
      'Cards',
      z.object({ image: F.image('Photo'), title: F.text('Title'), text: F.textarea('Text'), link: F.optLink('Link') }),
      { itemLabel: 'Card', min: 1, max: 8 },
    ),
    background: background(),
  }),
  defaults: {
    title: 'Our\nHighlights',
    intro: '',
    seeAll: { label: '', href: '' },
    cards: [
      { image: { src: '/images/program_1.png', alt: '' }, title: 'Card title', text: 'A short description.', link: { label: 'Learn more', href: '/programs' } },
      { image: { src: '/images/program_2.jpg', alt: '' }, title: 'Card title', text: 'A short description.', link: { label: 'Learn more', href: '/programs' } },
      { image: { src: '/images/program_3.jpg', alt: '' }, title: 'Card title', text: 'A short description.', link: { label: 'Learn more', href: '/programs' } },
    ],
    background: 'gray',
  },
})

export const ctaBanner = defineBlock({
  label: 'Call to action banner',
  description: 'The navy “Ready to join?” banner with swimmers in the corner and up to two buttons.',
  schema: z.object({
    title: F.text('Title'),
    text: F.textarea('Text'),
    primary: F.optLink('White button'),
    secondary: F.optLink('Outline button'),
    image: F.select('Swimmers picture', ['1', '2', '3', '4'], { 1: 'Picture 1', 2: 'Picture 2', 3: 'Picture 3', 4: 'Picture 4' }),
  }),
  defaults: {
    title: 'Ready to join?',
    text: 'Come meet the team and try a practice with us.',
    primary: { label: 'Free Try', href: '/programs/free-try' },
    secondary: { label: 'Contact Us', href: '/contact-us' },
    image: '1',
  },
})

export const textBlock = defineBlock({
  label: 'Text',
  description: 'A title and paragraphs. For announcements, stories or extra information.',
  schema: z.object({
    eyebrow: F.text('Green label', 'Empty = no label.'),
    title: F.title('Title'),
    text: F.rich('Text', 'Leave an empty line between paragraphs. Link: [text](/contact-us). Bold: **text**.'),
    align: F.select('Alignment', ['left', 'center'], { left: 'Left', center: 'Center' }),
    button: F.optLink('Button'),
    background: background(),
  }),
  defaults: {
    eyebrow: '',
    title: 'A new section',
    text: 'Write your text here.\n\nLeave an empty line to start a new paragraph.',
    align: 'left',
    button: { label: '', href: '' },
    background: 'white',
  },
})

export const checklist = defineBlock({
  label: 'Checklist',
  description: 'A title and a list with check marks (what to bring, what we offer, requirements…).',
  schema: z.object({
    eyebrow: F.text('Green label', 'Empty = no label.'),
    title: F.title('Title'),
    intro: F.textarea('Intro', 'Optional.'),
    items: F.list('Items', z.object({ title: F.text('Item'), text: F.textarea('Detail', 'Optional.') }), { itemLabel: 'Item', min: 1, max: 20 }),
    columns: F.select('Columns', ['1', '2'], { 1: 'One column', 2: 'Two columns' }),
    background: background(),
  }),
  defaults: {
    eyebrow: '',
    title: 'What to bring',
    intro: '',
    items: [
      { title: 'Swimsuit', text: '' },
      { title: 'Swim cap', text: '' },
      { title: 'Goggles', text: '' },
      { title: 'Towel', text: '' },
    ],
    columns: '2',
    background: 'gray',
  },
})

export const steps = defineBlock({
  label: 'Steps',
  description: 'Numbered steps: how it works, how to register…',
  schema: z.object({
    title: F.title('Title'),
    items: F.list('Steps', z.object({ title: F.text('Step'), text: F.textarea('Text') }), { itemLabel: 'Step', min: 1, max: 6 }),
    background: background(),
  }),
  defaults: {
    title: 'How it\nworks',
    items: [
      { title: 'Register online', text: 'Pick your program and sign up.' },
      { title: 'First practice', text: 'Meet your coach and the team at the pool.' },
      { title: 'Keep growing', text: 'Train, perform and compete with us.' },
    ],
    background: 'white',
  },
})

export const statsBand = defineBlock({
  label: 'Numbers',
  description: 'Big numbers with a label on a navy band (years, athletes, medals…).',
  schema: z.object({
    title: F.text('Title', 'Optional.'),
    stats: F.list('Numbers', z.object({ value: F.text('Number', 'e.g. 24 or 15+'), label: F.text('Label') }), { itemLabel: 'Number', min: 1, max: 4 }),
  }),
  defaults: {
    title: '',
    stats: [
      { value: '24', label: 'National Championships' },
      { value: '8', label: 'International Medals' },
      { value: '5', label: 'Olympic Athletes' },
    ],
  },
})

export const faq = defineBlock({
  label: 'Questions (FAQ)',
  description: 'Questions that open to show the answer.',
  schema: z.object({
    title: F.title('Title'),
    items: F.list('Questions', z.object({ q: F.text('Question'), a: F.rich('Answer') }), { itemLabel: 'Question', min: 1, max: 20 }),
    background: background(),
  }),
  defaults: {
    title: 'Frequently asked\nquestions',
    items: [{ q: 'Do I need experience?', a: 'No. Our beginner programs start from the basics.' }],
    background: 'white',
  },
})

export const gallery = defineBlock({
  label: 'Photo gallery',
  description: 'A grid of photos with an optional title.',
  schema: z.object({
    title: F.text('Title', 'Optional.'),
    images: F.list('Photos', F.image('Photo'), { itemLabel: 'Photo', min: 1, max: 24 }),
    background: background(),
  }),
  defaults: {
    title: 'Gallery',
    images: [
      { src: '/images/team.webp', alt: 'Seattle Synchro team' },
      { src: '/images/program_2.jpg', alt: '' },
      { src: '/images/program_3.jpg', alt: '' },
    ],
    background: 'white',
  },
})

export const video = defineBlock({
  label: 'Video',
  description: 'A YouTube or Vimeo video with an optional title.',
  schema: z.object({
    title: F.text('Title', 'Optional.'),
    url: F.text('Video link', 'Paste the YouTube or Vimeo link.'),
    caption: F.text('Caption', 'Optional.'),
    background: background(),
  }),
  defaults: { title: '', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', caption: '', background: 'white' },
})

export const testimonial = defineBlock({
  label: 'Quote',
  description: 'One big quote from a parent, athlete or coach.',
  schema: z.object({
    quote: F.textarea('Quote'),
    name: F.text('Name'),
    role: F.text('Role', 'e.g. Synchro Parent.'),
    photo: F.optImage('Photo', 'Optional.'),
    background: background(),
  }),
  defaults: {
    quote: 'Seattle Synchro truly feels like family.',
    name: 'Synchro Parent',
    role: '',
    photo: { src: '', alt: '' },
    background: 'gray',
  },
})

export const reviews = defineBlock({
  label: 'Reviews',
  description: 'The “What Parents Say” slider with arrows.',
  schema: z.object({
    eyebrow: F.text('Small label'),
    title: F.text('Title'),
    items: F.list(
      'Reviews',
      z.object({ name: F.text('Name'), text: F.textarea('Review', 'Leave an empty line between paragraphs.'), photos: F.list('Photos', F.image('Photo'), { itemLabel: 'Photo', max: 2 }) }),
      { itemLabel: 'Review', min: 1, max: 12 },
    ),
    background: F.select('Background', ['white', 'gray'], { white: 'White', gray: 'Light gray' }),
  }),
  defaults: {
    eyebrow: 'Reviews',
    title: 'What Parents Say',
    items: [
      {
        name: 'Synchro Parent',
        text: 'My child joined Seattle Synchro at age 7, and now at 15, looking back on these eight years, I can say it has been one of the most rewarding experiences of our lives.\n\nWatching this team evolve has been incredible. I remember when making it to the finals was just a dream; today, the team consistently brings home medals every season. Seeing the program grow larger, stronger, and more competitive has been a point of immense pride for me as a long-term \'Synchro Mom.\'\n\nFor me as a parent, this journey taught me how to let go and trust my child to face her own challenges. If you are looking for a program that builds not just elite athletes, but strong, capable human beings, Seattle Synchro is the place to be.',
        photos: [
          { src: '/images/programs/reviewers/syncroparent0.webp', alt: 'First day of synchronized swimming, 2017' },
          { src: '/images/programs/reviewers/syncroparent1.webp', alt: 'Athlete in Seattle Synchro team jacket with a medal' },
        ],
      },
      {
        name: 'Synchro Parent',
        text: 'My kids (one is a boy!) have been in Seattle synchronized swimming team for four years. My daughter first found this team when she watched Olympic Games and fell in love with this sport.\n\nThis team has become an extended family to us, my kids make so many good friends, and I, as a parent, do too. Being kind, responsible, respectful, caring and working hard is the theme of this team!\n\nMy kids love this sport more than before, they learn to challenge themselves and take care of the teammates, all these come from the positive environment of the Seattle synchronized swimming team!',
        photos: [
          { src: '/images/programs/reviewers/natation_boy1.webp', alt: 'Athlete lifted out of the water at a USA Artistic Swimming meet' },
          { src: '/images/programs/reviewers/natation_girl.webp', alt: 'Athlete posing on the pool deck in competition suit' },
        ],
      },
      {
        name: 'Team Athlete',
        text: "I joined this team when I was seven years old in 2019. At first, I was unsure of this sport, but after seeing the amazing community the coaches have invested so much time and energy in, I eventually fell in love with this sport.\n\nThe coaches make sure that they act in a way that doesn't make us as athletes perceive them as robots but as humans with personality and emotion. They push us to improve while leaving space for us to have fun.\n\nOverall, I really enjoy artistic swimming and swimming with this team of amazing people!!",
        photos: [{ src: '/images/programs/reviewers/TeamAthlete.webp', alt: 'Teammates holding their Artistic Swimming National Championship medals' }],
      },
      {
        name: 'Synchro Family',
        text: "Seattle Synchro has been an incredible part of our daughter's life, and we're so grateful for the nine years our family spent in this community. From her first practices to her final competitions, the coaches and teammates created a supportive, disciplined, and inspiring environment. Seattle Synchro truly feels like family, and we're thankful for the memories and life lessons it gave her.",
        photos: [],
      },
    ],
    background: 'white',
  },
})

export const logoGrid = defineBlock({
  label: 'Logos (sponsors)',
  description: 'A title, a button and a grid of logos that link to each sponsor.',
  schema: z.object({
    title: F.title('Title'),
    button: F.optLink('Button'),
    logos: F.list('Logos', z.object({ image: F.image('Logo'), url: F.text('Website', 'Optional, https://…') }), { itemLabel: 'Logo', min: 1, max: 24 }),
    background: background(),
  }),
  defaults: {
    title: 'Our\nSponsors',
    button: { label: 'Donate', href: '/booster/donate' },
    logos: [{ image: { src: '/images/sponsor_1.png', alt: 'Sponsor' }, url: '' }],
    background: 'white',
  },
})

export const COMMON_BLOCKS = { textImage, cardGrid, ctaBanner, textBlock, checklist, steps, statsBand, faq, gallery, video, testimonial, reviews, logoGrid }
