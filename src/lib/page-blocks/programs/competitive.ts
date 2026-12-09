import { z } from 'zod'
import { COMPETITIVE_DEFAULTS, COMPETITIVE_HERO_IMAGE, COMPETITIVE_JUNIOR_IMAGE, COMPETITIVE_LABELS } from '#/features/programs/competitive/defaults'
import type { CompetitiveData } from '#/features/programs/competitive/types'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/competitive como bloques. Las props de cada grupo tienen la forma de
// config['competitive'] (CompetitiveData) + las etiquetas que antes eran fijas.

const D = COMPETITIVE_DEFAULTS

const group = {
  title: F.text('Title'),
  description: F.textarea('Intro', 'Empty = hidden.'),
  coaches: F.textarea('Coaches', 'One coach per line.'),
  workoutDays: F.textarea('Workout days'),
}
const labels = () =>
  F.group('Card titles', { coaches: F.text('Coaches card title'), workoutDays: F.text('Workout days card title') })

export const competitiveHero = defineBlock({
  label: 'Competitive: hero photo',
  description: 'The big full-width photo at the top of the Competitive page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: COMPETITIVE_HERO_IMAGE, alt: D.hero.alt } },
})

export const competitiveOverview = defineBlock({
  label: 'Competitive: title + overview',
  description: 'The big centered page title, the “Program Overview” heading and its paragraphs.',
  schema: z.object({
    title: F.text('Page title'),
    heading: F.text('Heading'),
    body: F.textarea('Text', 'Leave an empty line between paragraphs.'),
  }),
  defaults: D.overview,
})

export const competitiveUnder12 = defineBlock({
  label: 'Competitive: 12 & Under group',
  description: 'The 12 & Under age group on a light gray background, with its coaches and workout days.',
  schema: z.object({ ...group, labels: labels() }),
  defaults: { ...D.under12, labels: COMPETITIVE_LABELS },
})

export const competitiveTeen = defineBlock({
  label: 'Competitive: 13–15 group',
  description: 'The 13–15 age group on a white background, with its coaches and workout days.',
  schema: z.object({ ...group, labels: labels() }),
  defaults: { ...D.teen, labels: COMPETITIVE_LABELS },
})

export const competitiveJunior = defineBlock({
  label: 'Competitive: Junior group',
  description: 'The Junior / 16–19 group: coaches, workout days and the navy “Program Highlights” card.',
  schema: z.object({
    ...group,
    labels: labels(),
    highlightsTitle: F.text('Highlights title'),
    highlights: F.list('Highlights', F.text('Highlight'), { itemLabel: 'Highlight', max: 12 }),
    image: F.optImage('Swimmers picture on the highlights card', 'Decorative picture in the corner. Empty = no picture.'),
  }),
  defaults: { ...D.junior, labels: COMPETITIVE_LABELS, image: { src: COMPETITIVE_JUNIOR_IMAGE, alt: '' } },
})

export const competitiveSenior = defineBlock({
  label: 'Competitive: Senior team',
  description: 'The Senior Team title and its description.',
  schema: z.object({ title: F.text('Title'), description: F.textarea('Text') }),
  defaults: D.senior,
})

export const COMPETITIVE_BLOCKS = { competitiveHero, competitiveOverview, competitiveUnder12, competitiveTeen, competitiveJunior, competitiveSenior }

/** La página tal como está publicada hoy (datos de config['competitive']). */
export const competitiveLayout = (d: CompetitiveData): LayoutDraft => [
  { type: 'competitiveHero', props: { image: { src: d.hero.image || COMPETITIVE_HERO_IMAGE, alt: d.hero.alt } } },
  { type: 'competitiveOverview', props: d.overview },
  { type: 'competitiveUnder12', props: { ...d.under12, labels: COMPETITIVE_LABELS } },
  { type: 'competitiveTeen', props: { ...d.teen, labels: COMPETITIVE_LABELS } },
  { type: 'competitiveJunior', props: { ...d.junior, labels: COMPETITIVE_LABELS, image: { src: COMPETITIVE_JUNIOR_IMAGE, alt: '' } } },
  { type: 'competitiveSenior', props: d.senior },
  {
    // Antes "Contact Us" era el botón outline (secondary), sin botón blanco.
    type: 'ctaBanner',
    props: { title: d.banner.heading, text: d.banner.description, primary: { label: '', href: '' }, secondary: { label: d.banner.contactLabel, href: '/contact-us' }, image: d.banner.image },
  },
]
