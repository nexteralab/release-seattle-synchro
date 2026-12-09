import { z } from 'zod'
import { defineBlock } from '../define'
import { F } from '../fields'

// Comparativa Free Try vs Try Out: la usan /programs/free-try y /programs/try-out.
// La primera tarjeta es la de la página actual (destacada, sin botón).

const FREE_TRY_EVENT = {
  title: 'Try Synchro — Free!',
  tagline: 'A fun, no-pressure introduction',
  link: { label: 'See Try Synchro', href: '/programs/free-try' },
  rows: [
    { label: 'Who', value: 'Kids ages 6–12 who want to give artistic swimming a try.' },
    { label: 'Goal', value: 'Come for one day, have fun, and see what synchro is like.' },
    { label: 'Safety minimum', value: 'Swim 1 lap of crawl and breaststroke and float independently on their back.' },
    { label: 'Commitment', value: 'None. This is simply a chance to try it!' },
    { label: 'Date', value: 'Same day as our end of the season show (June).' },
  ],
}

const TRY_OUT_EVENT = {
  title: 'Team Tryouts — Free!',
  tagline: 'For swimmers interested in joining the team',
  link: { label: 'See Team Tryouts', href: '/programs/try-out' },
  rows: [
    { label: 'Who', value: 'Kids ages 6–11 who want to give artistic swimming a try.' },
    { label: 'Goal', value: 'Evaluate swim readiness and find the appropriate team placement.' },
    { label: 'Skills', value: '4 laps crawl, 4 breaststroke, 4 backstroke, 1 butterfly, back float and treading water.' },
    { label: 'Commitment', value: 'Successful tryouts can lead to formal team enrollment year-round.' },
    { label: 'Date', value: 'Second week of August.' },
  ],
}

/** Tarjetas en el orden de cada página: la de la página actual primero. */
export const COMPARE_EVENTS = {
  'free-try': [FREE_TRY_EVENT, TRY_OUT_EVENT],
  'try-out': [TRY_OUT_EVENT, FREE_TRY_EVENT],
}

export const programCompare = defineBlock({
  label: 'Free events comparison',
  description: 'Two cards side by side comparing Try Synchro (free try) and Team Tryouts. The first card is the one for this page.',
  schema: z.object({
    eyebrow: F.text('Small label'),
    title: F.text('Title'),
    highlightFirst: F.toggle('Highlight the first card', 'Green border and the “You are here” label; the first card hides its button.'),
    badge: F.text('Highlight label'),
    events: F.list(
      'Cards',
      z.object({
        title: F.text('Title'),
        tagline: F.text('Tagline'),
        rows: F.list('Rows', z.object({ label: F.text('Label'), value: F.textarea('Text') }), { itemLabel: 'Row', max: 10 }),
        link: F.optLink('Button'),
      }),
      { itemLabel: 'Card', min: 1, max: 4 },
    ),
  }),
  defaults: {
    eyebrow: 'Two free events',
    title: 'Which One Is for Your Swimmer?',
    highlightFirst: true,
    badge: 'You are here',
    events: COMPARE_EVENTS['free-try'],
  },
})

export const COMPARE_BLOCKS = { programCompare }
export type ProgramCompareProps = z.output<typeof programCompare.schema>
