import { z } from 'zod'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/private-lessons como bloques. Página sin datos en config: los defaults son el texto de hoy.

export const privateLessonsHero = defineBlock({
  label: 'Private Lessons: hero photo',
  description: 'The big photo at the top of the Private Lessons page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/content.webp', alt: 'Seattle Synchro private lessons' } },
})

export const privateLessonsOverview = defineBlock({
  label: 'Private Lessons: title + intro',
  description: 'The page title with its button on the right, and the paragraphs under it.',
  schema: z.object({
    title: F.title('Title'),
    button: F.optLink('Button'),
    text: F.textarea('Text', 'Leave an empty line between paragraphs.'),
  }),
  defaults: {
    title: 'Private Lessons',
    button: { label: 'Request a Lesson', href: '/contact-us' },
    text: 'Coaches are available on a limited basis for private lessons. They are an excellent way to focus on specific skills, drills, and new movements without the distractions of a normal practice.\n\nPrivate lessons do not replace the benefits of scheduled practice, however, and should be used as supplements to proper training never a substitute.',
  },
})

export const privateLessonsSteps = defineBlock({
  label: 'Private Lessons: how it works',
  description: 'The gray section with white cards, each with a short title and text.',
  schema: z.object({
    steps: F.list('Cards', z.object({ title: F.text('Title'), body: F.textarea('Text') }), { itemLabel: 'Card', min: 1, max: 6 }),
  }),
  defaults: {
    steps: [
      {
        title: 'Scheduled outside SST hours',
        body: 'All private lessons must be scheduled outside of active Seattle Synchro Team (SST) practice hours so they never interfere with regular training.',
      },
      {
        title: "Priority to the swimmer's coach",
        body: "Whenever possible, private lessons should be taught by the swimmer's own coach to keep guidance consistent with their development plan.",
      },
      {
        title: 'Alternate coach when needed',
        body: 'If your coach is unavailable, another coach from our staff may be asked to teach the lesson, subject to availability.',
      },
    ],
  },
})

export const privateLessonsBenefits = defineBlock({
  label: 'Private Lessons: benefits',
  description: 'The navy box with a title, a checklist and a swimmer picture in the corner.',
  schema: z.object({
    title: F.text('Title'),
    items: F.list('Checklist', F.text('Item'), { itemLabel: 'Item', min: 1, max: 12 }),
    image: F.optImage('Picture in the corner', 'Empty = no picture.'),
  }),
  defaults: {
    title: 'Why private lessons work',
    items: [
      'Focused work on specific skills and drills',
      'Faster progress on new movements and figures',
      'Personalized feedback without group distractions',
      'Flexible scheduling around your week',
      'Complements — never replaces — regular practice',
    ],
    image: { src: '/images/image_back.png', alt: '' },
  },
})

export const PRIVATE_LESSONS_BLOCKS = { privateLessonsHero, privateLessonsOverview, privateLessonsSteps, privateLessonsBenefits }

/** La página tal como está hoy. */
export const privateLessonsLayout = (): LayoutDraft => [
  { type: 'privateLessonsHero' },
  { type: 'privateLessonsOverview' },
  { type: 'privateLessonsSteps' },
  { type: 'privateLessonsBenefits' },
  {
    type: 'ctaBanner',
    props: {
      title: 'Ready to book a private lesson?',
      text: "Reach out and we'll match you with the right coach and time slot.",
      primary: { label: 'Contact Us', href: '/contact-us' },
      secondary: { label: '', href: '' },
      image: '2',
    },
  },
]
