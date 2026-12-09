import { z } from 'zod'
import { TRY_OUT_DEFAULTS } from '#/features/programs/try-out/defaults'
import type { TryOutData } from '#/features/programs/try-out/types'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'
import { COMPARE_EVENTS } from './compare'

// /programs/try-out como bloques. Edades, fecha y lugar salen de config['try-out'] (TryOutData)
// si existen; el resto estaba fijo en los componentes y ahora es editable.

const REGISTER_URL = 'https://www.seattlesynchrosst.com/page/system/classreg-shopping'
const AMAZON_NOSE_CLIPS = 'https://www.amazon.com/Hurdilen-Swimming-Waterproof-Silica-Multi-Color/dp/B07HH4HQXW/ref=sr_1_5?th=1'
const noLink = { label: '', href: '' }
const D = TRY_OUT_DEFAULTS

export const tryOutHero = defineBlock({
  label: 'Try Out: hero',
  description: 'The big photo, the page title and intro, ages and dates, the navy safety note and the location card with its photo.',
  schema: z.object({
    image: F.image('Top photo'),
    title: F.text('Title'),
    subtitle: F.text('Second line of the title'),
    intro: F.textarea('Intro'),
    details: F.list('Details', z.object({ label: F.text('Label'), value: F.text('Text') }), { itemLabel: 'Detail', max: 6 }),
    noticeTitle: F.text('Navy note title'),
    notice: F.textarea('Navy note text'),
    location: F.group('Location card', {
      title: F.text('Card title'),
      name: F.text('Place'),
      address: F.textarea('Address'),
      image: F.optImage('Photo', 'Empty = no photo.'),
    }),
  }),
  defaults: {
    image: { src: '/images/programs/tryout.webp', alt: 'Seattle Synchro swimmers at a tryout session' },
    title: 'Tryouts',
    subtitle: 'How to join the team!',
    intro:
      'Attending a tryout is how your athlete joins the team. It is a short evaluation session where our coaches determine her/his level.',
    details: [
      { label: 'Ages', value: D.ages },
      { label: 'When', value: D.when },
    ],
    noticeTitle: "Join Seattle Synchro's Novice Team",
    notice:
      '"Safety is our priority. Participants MUST be able to swim 4 laps of crawl stroke, breaststroke and backstroke unassisted. See the full requirements below."',
    location: { title: 'Location Details', name: D.location.name, address: D.location.address, image: { src: D.heroImage, alt: D.location.name } },
  },
})

export const tryOutRequirements = defineBlock({
  label: 'Try Out: requirements',
  description: '“Tryout requirements” — a title, a short intro and two lists of skills side by side.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.textarea('Intro'),
    swimmingTitle: F.text('First list title'),
    swimmingSkills: F.list('First list', F.text('Skill'), { itemLabel: 'Skill', max: 20 }),
    waterTitle: F.text('Second list title'),
    waterSkills: F.list('Second list', F.text('Skill'), { itemLabel: 'Skill', max: 20 }),
  }),
  defaults: {
    title: 'Tryout Requirements',
    intro: 'To be evaluated, your athlete must be able to complete the following.',
    swimmingTitle: 'Swimming Skills',
    swimmingSkills: ['4 laps of crawl', '4 laps of breaststroke (with the appropriate kick)', '4 laps of backstroke', '1 lap of butterfly'],
    waterTitle: 'Water Skills',
    waterSkills: [
      'Must be able to independently float on back for 30 seconds',
      'Must be able to tread water for 30 seconds',
      'Must be able to follow instructions',
    ],
  },
})

export const tryOutGear = defineBlock({
  label: 'Try Out: what to bring',
  description: '“What do you need?” — a checklist of things to bring, each with an optional note and link.',
  schema: z.object({
    title: F.text('Title'),
    items: F.list(
      'Things to bring',
      z.object({
        name: F.text('Name'),
        note: F.text('Note', 'Optional text under the name.'),
        link: F.optLink('Link after the note', 'Opens in a new tab. Leave both empty to hide.'),
      }),
      { itemLabel: 'Item', min: 1, max: 12 },
    ),
  }),
  defaults: {
    title: 'What Do You Need?',
    items: [
      { name: 'Swim Suit', note: '', link: noLink },
      { name: 'Nose Clips', note: 'Recommendations', link: { label: 'View on Amazon', href: AMAZON_NOSE_CLIPS } },
      { name: 'Swim Cap', note: '', link: noLink },
      { name: 'Towel', note: '', link: noLink },
      { name: 'Goggles', note: '', link: noLink },
    ],
  },
})

export const tryOutAlternatives = defineBlock({
  label: 'Try Out: not ready yet',
  description: '“Not ready for the tryout?” — a title, intro and cards pointing to other programs.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.textarea('Intro'),
    cards: F.list('Cards', z.object({ title: F.text('Title'), body: F.textarea('Text'), link: F.optLink('Link') }), {
      itemLabel: 'Card',
      min: 1,
      max: 6,
    }),
  }),
  defaults: {
    title: 'Not Ready for the Tryout?',
    intro: 'Every athlete starts somewhere. If your swimmer does not meet the requirements yet, these two programs are built exactly for that.',
    cards: [
      {
        title: 'Summer Camp',
        body: 'No prior experience needed. Kids learn sculling, floating and simple group routines set to music, and the week ends with a low stakes showcase for family and friends.',
        link: { label: 'Explore Summer Camp', href: '/programs/summer-camp' },
      },
      {
        title: 'Recreational Programs',
        body: 'Non competitive classes for ages 5 to 10. No judges and no scores, just movement, music and teamwork. Many athletes build their skills here first, then try out.',
        link: { label: 'See Recreational Programs', href: '/programs/recreational' },
      },
    ],
  },
})

export const tryOutFaq = defineBlock({
  label: 'Try Out: questions (FAQ)',
  description: 'Frequently asked questions that open to show the answer, with a photo on the side. They are also sent to Google.',
  schema: z.object({
    title: F.text('Title'),
    faq: F.list('Questions', z.object({ question: F.text('Question'), answer: F.textarea('Answer') }), { itemLabel: 'Question', max: 30 }),
    image: F.optImage('Photo', 'Empty = no photo.'),
  }),
  defaults: {
    title: 'Frequently Asked Questions',
    faq: [
      {
        question: 'Is the tryout the same as signing up for the team?',
        answer:
          "No. The tryout is a separate event that you register for and attend. It is how our coaches determine your athlete's level. Team enrollment happens afterward, once her placement is confirmed.",
      },
      { question: 'How much does the tryout cost?', answer: 'Nothing. Tryouts are free to attend.' },
      {
        question: 'Do I have to register in advance?',
        answer: 'Yes, please register beforehand so our coaches know how many swimmers to expect. There is no fee and no limit on spots.',
      },
      {
        question: 'When do we find out her level?',
        answer: 'The same day. Coaches share the level placement with you at the pool right after the session, so you leave knowing where she stands.',
      },
      { question: 'Can parents watch?', answer: 'Yes. Parents are welcome to stay on the pool deck during the tryout.' },
      {
        question: 'Does she need previous artistic swimming experience?',
        answer: 'No. The tryout evaluates swimming ability only. Everything specific to artistic swimming is taught once she joins the team.',
      },
      {
        question: 'What if my daughter does not meet all the requirements?',
        answer:
          'She has two good options. Our Summer Camp welcomes swimmers with no prior experience, and our recreational programs are non competitive classes where she can build the skills she needs. Many athletes take one of those paths and try out later.',
      },
      {
        question: 'Where are tryouts held?',
        answer:
          'At Triangle Pool, 1919 108th Ave SE, Bellevue, WA. We welcome families from across the Eastside and Seattle, including Kirkland, Redmond, Issaquah, Sammamish, Mercer Island and Newcastle.',
      },
      {
        question: 'How often are tryouts held?',
        answer: 'Several times a year. Check the dates above, and if none of them work, contact us and we will let you know when the next one is scheduled.',
      },
    ],
    image: { src: '/images/programs/try-out/frequently.webp', alt: 'Team training session' },
  },
})

export const TRY_OUT_BLOCKS = { tryOutHero, tryOutRequirements, tryOutGear, tryOutAlternatives, tryOutFaq }
export type TryOutBlockProps<T extends keyof typeof TRY_OUT_BLOCKS> = z.output<(typeof TRY_OUT_BLOCKS)[T]['schema']>

/** La página tal como está publicada hoy (lo guardado en config['try-out'], si existe). */
export const tryOutLayout = (d: TryOutData = D): LayoutDraft => [
  {
    type: 'tryOutHero',
    props: {
      details: [
        { label: 'Ages', value: d.ages },
        { label: 'When', value: d.when },
      ],
      location: { title: 'Location Details', name: d.location.name, address: d.location.address, image: { src: d.heroImage, alt: d.location.name } },
    },
  },
  { type: 'programCompare', props: { events: COMPARE_EVENTS['try-out'] } },
  { type: 'tryOutRequirements' },
  { type: 'tryOutGear' },
  { type: 'tryOutAlternatives' },
  { type: 'reviews', props: { background: 'gray' } },
  { type: 'tryOutFaq' },
  {
    type: 'ctaBanner',
    props: {
      title: 'Ready to Try Out?',
      text: 'Free to attend, results the same day. Register for the next tryout at Triangle Pool in Bellevue, WA.',
      primary: { label: 'See Tryout Dates', href: REGISTER_URL },
      secondary: { label: 'Contact Us', href: '/contact-us' },
      image: '4',
    },
  },
]
