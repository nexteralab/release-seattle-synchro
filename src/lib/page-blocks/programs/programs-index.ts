import { z } from 'zod'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs como bloques. Página sin datos en config: los defaults son el texto de hoy.

const recreational = {
  eyebrow: 'Year-Round · 8 week sessions',
  title: 'Recreational',
  description:
    'Non-competitive programs for swimmers learning artistic swimming basics. Three age-based groups with rolling sessions throughout the year.',
  image: { src: '/images/recreational_hero.webp', alt: 'Recreational artistic swimming program' },
  link: { label: 'Learn More', href: '/programs/recreational' },
  chips: [{ label: 'Sharks & Mermaids', hash: 'sharks-mermaids' }],
  imageSide: 'right' as const,
  background: 'white' as const,
}

export const programsIndexHero = defineBlock({
  label: 'Programs: intro',
  description: 'The navy banner at the top of the Programs page: green label, big title and a short intro.',
  schema: z.object({
    eyebrow: F.text('Green label', 'Small pill above the title. Empty = no label.'),
    title: F.title('Title'),
    text: F.textarea('Intro'),
  }),
  defaults: {
    eyebrow: 'Pathways for every swimmer',
    title: 'Programs',
    text: 'From your first day in the water to elite competition. Year-round commitment programs, seasonal camps, and one-on-one coaching choose the path that fits.',
  },
})

export const programsIndexYearRound = defineBlock({
  label: 'Programs: year-round program',
  description: 'A big photo next to a program name, its description, buttons to its teams and a “Learn More” button. Add one per program.',
  schema: z.object({
    eyebrow: F.text('Green label', 'Small pill above the title (e.g. season or length). Empty = no label.'),
    title: F.title('Program name'),
    description: F.textarea('Description'),
    image: F.image('Photo'),
    link: F.link('“Learn More” button', 'The program page the button (and the team buttons) open.'),
    chips: F.list(
      'Team buttons',
      z.object({
        label: F.text('Text'),
        hash: F.text('Section on the program page', 'The part of the page it jumps to, e.g. novice. Empty = top of the page.'),
      }),
      { itemLabel: 'Team', max: 8, help: 'Small round buttons that open a team on the program page.' },
    ),
    imageSide: F.select('Photo side', ['right', 'left'], { right: 'Right', left: 'Left' }),
    background: F.select('Background', ['white', 'muted'], { white: 'White', muted: 'Light gray' }),
  }),
  defaults: recreational,
})

export const programsIndexSeasonal = defineBlock({
  label: 'Programs: seasonal & special',
  description: 'The gray section with a title, intro and a grid of program cards (photo, badge, title, text and link).',
  schema: z.object({
    eyebrow: F.text('Navy label', 'Small pill above the title. Empty = no label.'),
    title: F.title('Title'),
    intro: F.textarea('Intro', 'Empty = hidden.'),
    cards: F.list(
      'Cards',
      z.object({
        image: F.image('Photo'),
        badge: F.text('Badge', 'Small white label on the photo. Empty = no badge.'),
        title: F.text('Title'),
        description: F.textarea('Text'),
        link: F.link('Link', 'The whole card opens this page; the text is shown at the bottom of the card.'),
      }),
      { itemLabel: 'Card', min: 1, max: 12 },
    ),
  }),
  defaults: {
    eyebrow: 'Seasonal & Special',
    title: 'Camps, Clinics\n& One-on-One',
    intro:
      'Short-format programs and events that complement year-round training — perfect as a starting point or as a supplement to regular practice.',
    cards: [
      {
        image: { src: '/images/hero_summer.webp', alt: 'Seattle Synchro Summer Camp' },
        badge: 'Seasonal',
        title: 'Summer Camp',
        description: 'Intensive summer training for swimmers of all levels — world-class coaching in the Pacific Northwest.',
        link: { label: 'Learn More', href: '/programs/summer-camp' },
      },
      {
        image: { src: '/images/program_2.jpg', alt: 'Private artistic swimming lessons' },
        badge: 'One-on-One',
        title: 'Private Lessons',
        description: 'One-on-one coaching to sharpen specific skills, drills, and new movements. A supplement to regular training.',
        link: { label: 'Learn More', href: '/programs/private-lessons' },
      },
      {
        image: { src: '/images/elite-clinc.webp', alt: 'Seattle Synchro Elite Clinic' },
        badge: 'Clinic',
        title: 'Elite Clinic',
        description: 'Short-format clinics with elite coaches focused on specific technical and artistic skills.',
        link: { label: 'Learn More', href: '/programs/elite-clinic' },
      },
      {
        image: { src: '/images/shows_hero.jpg', alt: 'Seattle Synchro Shows performance' },
        badge: 'Event',
        title: 'Shows',
        description: 'Choreographed water performances combining technique, music, and artistic expression for events and celebrations.',
        link: { label: 'Learn More', href: '/programs/shows' },
      },
      {
        image: { src: '/images/image_free_try.webp', alt: 'Free Try class' },
        badge: 'Free',
        title: 'Free Try',
        description: "Curious about artistic swimming? Try a free introductory class and see if it's the right fit.",
        link: { label: 'Learn More', href: '/programs/free-try' },
      },
    ],
  },
})

export const PROGRAMS_INDEX_BLOCKS = { programsIndexHero, programsIndexYearRound, programsIndexSeasonal }

/** La página tal como está hoy. */
export const programsIndexLayout = (): LayoutDraft => [
  { type: 'programsIndexHero' },
  { type: 'programsIndexYearRound', props: recreational },
  {
    type: 'programsIndexYearRound',
    props: {
      eyebrow: 'Year-Round · Sept to June',
      title: 'Beginner',
      description:
        'Build foundations. Strokes, sculls, breath control and basic figures in a supportive group setting. Two paths depending on prior skill level.',
      image: { src: '/images/beginner_hero.jpg', alt: 'Beginner artistic swimming program' },
      link: { label: 'Learn More', href: '/programs/beginner' },
      chips: [
        { label: 'Novice', hash: 'novice' },
        { label: 'Intermediate', hash: 'intermediate' },
      ],
      imageSide: 'left',
      background: 'muted',
    },
  },
  {
    type: 'programsIndexYearRound',
    props: {
      eyebrow: 'Year-Round',
      title: 'Competitive',
      description:
        'Elite training for swimmers aiming at national and international competition. Four age groups, structured by USA Artistic Swimming age categories.',
      image: { src: '/images/competitive_hero.webp', alt: 'Competitive artistic swimming program' },
      link: { label: 'Learn More', href: '/programs/competitive' },
      chips: [
        { label: '12 & Under', hash: '12-under' },
        { label: 'Youth', hash: 'youth' },
        { label: 'Junior', hash: 'junior' },
        { label: 'Senior', hash: 'senior' },
      ],
      imageSide: 'right',
      background: 'white',
    },
  },
  { type: 'programsIndexSeasonal' },
  {
    type: 'ctaBanner',
    props: {
      title: 'Not sure where to start?',
      text: "Tell us about the swimmer and we'll help you pick the right program.",
      primary: { label: 'Contact Us', href: '/contact-us' },
      secondary: { label: '', href: '' },
      image: '1',
    },
  },
]
