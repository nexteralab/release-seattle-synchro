import { z } from 'zod'
import type { BeginnerData } from '#/features/programs/beginner/types'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/beginner como bloques. Las props tienen la misma forma que los datos de
// config['beginner'] (BeginnerData), así que la página arranca con lo que ya estaba publicado.

const lines = (label: string) => F.textarea(label, 'One line per row.')

const subProgram = (label: string) =>
  F.group(label, {
    id: F.select('Team', ['novice', 'intermediate'], { novice: 'Novice', intermediate: 'Intermediate' }),
    name: F.text('Name'),
    description: F.textarea('Description', 'Leave an empty line between paragraphs.'),
    ages: F.text('Ages'),
    coaches: lines('Coaches'),
    workout_days_times: lines('Workout days / times'),
    location: lines('Location & address'),
    dates: lines('Dates'),
    cost: lines('Cost'),
    registration: F.textarea('Registration', 'Empty = hidden.'),
    first_practice_date_time: lines('First practice: date & time'),
    first_practice_address: lines('First practice: address'),
  })

export const beginnerHero = defineBlock({
  label: 'Beginner: hero photo',
  description: 'The big rounded photo at the top of the Beginner page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/beginner.jpg', alt: 'Seattle Synchro beginner' } },
})

export const beginnerOverview = defineBlock({
  label: 'Beginner: title + intro',
  description: 'The centered page title and the sentence under it.',
  schema: z.object({ title: F.title('Title'), description: F.textarea('Intro') }),
  defaults: { title: 'Beginner Competitive\nPrograms', description: '' },
})

export const beginnerNovice = defineBlock({
  label: 'Beginner: Novice team',
  description: 'Novice details, tryout requirements, first practice and the note.',
  schema: z.object({
    program: subProgram('Team details'),
    tryouts: F.group('Tryout requirements', {
      swimming_skills: F.list('Swimming skills', F.text('Skill'), { itemLabel: 'Skill', max: 20 }),
      personal_qualities: F.list('Personal qualities', F.text('Quality'), { itemLabel: 'Quality', max: 20 }),
      before_you_join: F.textarea('Before you join'),
    }),
    first_practice: F.group('First practice', {
      what_to_bring: F.list('What to bring', F.text('Item'), { itemLabel: 'Item', max: 20 }),
      what_to_expect: F.textarea('What to expect'),
    }),
    note: F.textarea('Note at the end', 'Empty = hidden.'),
  }),
  defaults: {
    program: { id: 'novice', name: 'Novice', description: '', ages: '', coaches: '', workout_days_times: '', location: '', dates: '', cost: '', registration: '', first_practice_date_time: '', first_practice_address: '' },
    tryouts: { swimming_skills: [], personal_qualities: [], before_you_join: '' },
    first_practice: { what_to_bring: [], what_to_expect: '' },
    note: '',
  },
})

export const beginnerTeam = defineBlock({
  label: 'Beginner: team details',
  description: 'A team with its description and details (like Intermediate).',
  schema: z.object({ program: subProgram('Team details') }),
  defaults: {
    program: { id: 'intermediate', name: 'Intermediate', description: '', ages: '', coaches: '', workout_days_times: '', location: '', dates: '', cost: '', registration: '', first_practice_date_time: '', first_practice_address: '' },
  },
})

export const BEGINNER_BLOCKS = { beginnerHero, beginnerOverview, beginnerNovice, beginnerTeam }

/** La página tal como está publicada hoy (datos de config['beginner']). */
export const beginnerLayout = (d: BeginnerData): LayoutDraft => [
  { type: 'beginnerHero', props: { image: { src: d.hero.image || '/images/beginner.jpg', alt: 'Seattle Synchro beginner' } } },
  { type: 'beginnerOverview', props: d.overview },
  { type: 'beginnerNovice', props: { program: d.novice, tryouts: d.tryouts, first_practice: d.first_practice, note: d.note } },
  { type: 'beginnerTeam', props: { program: d.intermediate } },
  {
    type: 'ctaBanner',
    props: { title: d.banner.heading, text: d.banner.description, primary: { label: d.banner.contactLabel, href: '/contact-us' }, secondary: { label: '', href: '' }, image: d.banner.image },
  },
]
