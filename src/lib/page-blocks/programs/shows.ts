import { z } from 'zod'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/shows como bloques. Página sin datos en config: los defaults son el texto de hoy.

export const showsHero = defineBlock({
  label: 'Shows: hero photo',
  description: 'The big photo at the top of the Shows page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/shows_hero.jpg', alt: 'Seattle Synchro shows' } },
})

export const showsOverview = defineBlock({
  label: 'Shows: title + intro',
  description: 'The Shows title with its button on the right, and the paragraphs under it.',
  schema: z.object({
    title: F.title('Title'),
    button: F.optLink('Button'),
    text: F.textarea('Text', 'Leave an empty line between paragraphs.'),
  }),
  defaults: {
    title: 'Shows',
    button: { label: 'Contact Us', href: '/contact-us' },
    text: 'We offer artistic swimming shows ideal for sports events, celebrations, festivals, and special occasions.\n\nOur swimmers combine technique, music, and artistic expression to create a unique visual experience in the water, featuring synchronized choreography and a high athletic level.\n\nThe show can be adapted to different types of events and audiences, providing an elegant, dynamic, and entertaining performance.',
  },
})

export const showsOffer = defineBlock({
  label: 'Shows: what we offer',
  description: 'The navy box with a title, a checklist and a swimmer picture in the corner.',
  schema: z.object({
    title: F.text('Title'),
    items: F.list('Checklist', F.text('Item'), { itemLabel: 'Item', min: 1, max: 12 }),
    image: F.optImage('Picture in the corner', 'Empty = no picture.'),
  }),
  defaults: {
    title: 'What we offer',
    // Ojo: estos puntos parecen copiados del programa competitivo senior (se dejan igual que hoy).
    items: [
      '11 months of training per year',
      'Minimum of 8 meets per year',
      'Elite level training and competition',
      'Pathway to US National Teams',
      'Minimum age: 14 years old',
    ],
    image: { src: '/images/image_back.png', alt: 'Ready to Join' },
  },
})

export const SHOWS_BLOCKS = { showsHero, showsOverview, showsOffer }

/** La página tal como está hoy (sin banner final). */
export const showsLayout = (): LayoutDraft => [{ type: 'showsHero' }, { type: 'showsOverview' }, { type: 'showsOffer' }]
