import { z } from 'zod'
import { FREE_TRY_DEFAULTS } from '#/features/programs/free-try/defaults'
import type { FreeTryData } from '#/features/programs/free-try/types'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'
import { COMPARE_EVENTS } from './compare'

// /programs/free-try como bloques. Las props con datos de config['free-try'] (FreeTryData)
// tienen su misma forma; el texto que estaba fijo en los componentes también es editable.

const REGISTER_URL = 'https://www.seattlesynchrosst.com/page/system/classreg-shopping'
const HERO_IMAGE = '/images/programs/download.webp'
const LOCATION_IMAGE = '/images/piscina.webp'

const PARAGRAPHS = [
  'Artistic swimming is the only sport that asks an athlete to be a swimmer, a dancer and a gymnast at the same time. Our free trial is a short, welcoming introduction to what that actually feels like: sculling, basic figures, a first attempt at holding a position upside down, and a genuine sense of whether this is the sport your child has been looking for.',
  'Sessions are led by Seattle Synchro coaches, the same staff who train our competitive athletes, including former national team competitors. Groups are kept small so every swimmer gets real attention in the water instead of waiting in line at the wall.',
  'The trial is the easiest, lowest-risk way to find out if your swimmer belongs in the water with us, no experience required.',
]

const AMAZON_NOSE_CLIPS = 'https://www.amazon.com/Hurdilen-Swimming-Waterproof-Silica-Multi-Color/dp/B07HH4HQXW/ref=sr_1_5?th=1'
const noLink = { label: '', href: '' }

export const REQUIREMENT_ICONS = ['shirt', 'cap', 'goggles', 'noseClip', 'towel'] as const

export const freeTryHero = defineBlock({
  label: 'Free Try: hero',
  description: 'The big photo at the top, the green label, the page title, the sentence under it and the sign-up button.',
  schema: z.object({
    image: F.image('Photo'),
    badge: F.text('Green label'),
    title: F.text('Title'),
    description: F.textarea('Intro'),
    cta: F.link('Button', 'Opens in a new tab.'),
  }),
  defaults: {
    image: { src: HERO_IMAGE, alt: 'Artistic swimming coach training kids poolside' },
    badge: 'Open House',
    title: 'Free Artistic Swimming Trial in Bellevue',
    description: 'Join us for a free introduction to the world of artistic swimming',
    cta: { label: 'Sign Up for Free', href: REGISTER_URL },
  },
})

export const freeTryOverview = defineBlock({
  label: 'Free Try: details',
  description: 'The intro text on the left and, on the right, the ages and cost card, the date card and the location card with its photo.',
  schema: z.object({
    title: F.text('Title'),
    paragraphs: F.list('Paragraphs', F.textarea('Paragraph'), { itemLabel: 'Paragraph', max: 8 }),
    audience: F.group('Ages & cost card', {
      title: F.text('Card title'),
      agesLabel: F.text('Ages label'),
      ages: F.text('Ages'),
      costLabel: F.text('Cost label'),
      cost: F.text('Cost'),
    }),
    session: F.group('Date card', {
      title: F.text('Card title'),
      badge: F.text('Label'),
      date: F.text('Date'),
      time: F.text('Time'),
    }),
    location: F.group('Location card', {
      title: F.text('Card title'),
      name: F.text('Place'),
      address: F.textarea('Address', 'One line per row.'),
      image: F.optImage('Photo', 'Empty = no photo.'),
    }),
  }),
  defaults: {
    title: 'Come Try Artistic Swimming for Free',
    paragraphs: PARAGRAPHS,
    audience: { title: 'Designed for Future Champions', agesLabel: 'Ages', ages: '6 – 12 years old', costLabel: 'Cost', cost: 'Free, no card required' },
    session: { title: 'Upcoming Session', badge: 'Save the date', date: 'June 7th, 2026', time: '11:30 am – 12:00 pm' },
    location: {
      title: 'Location Details',
      name: 'Newport Hills',
      address: 'Swim and Tennis Club\nAthletic Excellence Center',
      image: { src: LOCATION_IMAGE, alt: 'Newport Hills' },
    },
  },
})

export const freeTrySafety = defineBlock({
  label: 'Free Try: safety + questions',
  description: 'The navy safety requirement card next to the “Got questions?” card with a contact button.',
  schema: z.object({
    requirementTitle: F.text('Safety card title'),
    requirement: F.textarea('Safety requirement'),
    contactTitle: F.text('Questions card title'),
    contactHeading: F.textarea('Questions card heading'),
    contactBody: F.textarea('Questions card text'),
    contact: F.optLink('Questions card button'),
  }),
  defaults: {
    requirementTitle: 'Critical Safety Requirement',
    requirement:
      'Safety is our priority. Participants MUST be able to swim a full lap of crawl stroke and breast stroke unassisted, without stopping and without a flotation device.',
    contactTitle: 'Got Questions?',
    contactHeading: 'Not sure if your swimmer meets the requirements, or want more details before signing up?',
    contactBody: 'Reach out and our coaches will help you figure out the best fit.',
    contact: { label: 'Contact Us', href: '/contact-us' },
  },
})

export const freeTryRequirements = defineBlock({
  label: 'Free Try: what to bring',
  description: '“What do you need?” — a title, a short intro and a card for each thing to bring.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.textarea('Intro'),
    items: F.list(
      'Things to bring',
      z.object({
        icon: F.select('Icon', REQUIREMENT_ICONS, { shirt: 'Swimsuit', cap: 'Cap', goggles: 'Goggles', noseClip: 'Nose clip', towel: 'Towel / bag' }),
        name: F.text('Name'),
        description: F.textarea('Description'),
        link: F.optLink('Link under the text', 'e.g. “Recommendations: View on Amazon”. Opens in a new tab. Leave both empty to hide.'),
      }),
      { itemLabel: 'Item', min: 1, max: 12 },
    ),
  }),
  defaults: {
    title: 'What Do You Need?',
    intro:
      'Everything on this list is easy to find, and nothing is expensive. If you are missing something on the day, tell a coach, we usually have spares.',
    items: [
      { icon: 'shirt', name: 'Swim Suit', description: 'A one-piece practice suit works best. Two-piece is accepted.', link: noLink },
      { icon: 'cap', name: 'Swim Cap', description: 'Silicone or latex, either is fine. It keeps hair out of the faces.', link: noLink },
      {
        icon: 'goggles',
        name: 'Goggles',
        description: 'Any comfortable pair. Coaches will show swimmers when to wear them and when to take them off.',
        link: noLink,
      },
      {
        icon: 'noseClip',
        name: 'Nose Clips',
        description: 'Essential for staying inverted comfortably. If you do not own one, we keep spares on deck.',
        link: { label: 'Recommendations: View on Amazon', href: AMAZON_NOSE_CLIPS },
      },
      { icon: 'towel', name: 'Towel', description: 'Plus something warm to change into afterwards.', link: noLink },
    ],
  },
})

export const freeTryFaq = defineBlock({
  label: 'Free Try: questions (FAQ)',
  description: 'Frequently asked questions that open to show the answer. They are also sent to Google.',
  schema: z.object({
    title: F.text('Title'),
    faq: F.list('Questions', z.object({ question: F.text('Question'), answer: F.textarea('Answer') }), { itemLabel: 'Question', max: 30 }),
  }),
  defaults: { title: 'Frequently Asked Questions', faq: FREE_TRY_DEFAULTS.faq },
})

export const FREE_TRY_BLOCKS = { freeTryHero, freeTryOverview, freeTrySafety, freeTryRequirements, freeTryFaq }
export type FreeTryBlockProps<T extends keyof typeof FREE_TRY_BLOCKS> = z.output<(typeof FREE_TRY_BLOCKS)[T]['schema']>

/** La página tal como está publicada hoy (datos de config['free-try']). */
export const freeTryLayout = (d: FreeTryData): LayoutDraft => [
  {
    type: 'freeTryHero',
    props: {
      image: { src: d.hero.image || HERO_IMAGE, alt: 'Artistic swimming coach training kids poolside' },
      badge: d.hero.badge,
      title: d.hero.title,
      description: d.hero.description,
      cta: { label: d.hero.ctaLabel, href: d.hero.ctaUrl },
    },
  },
  {
    type: 'freeTryOverview',
    props: {
      title: freeTryOverview.defaults.title,
      paragraphs: PARAGRAPHS,
      audience: { ...freeTryOverview.defaults.audience, ages: d.ages },
      session: { ...freeTryOverview.defaults.session, date: d.date, time: d.time },
      location: {
        title: 'Location Details',
        name: d.location.name,
        address: d.location.address,
        image: { src: d.location.image || LOCATION_IMAGE, alt: d.location.name },
      },
    },
  },
  {
    type: 'freeTrySafety',
    props: {
      requirementTitle: d.safety.requirementTitle,
      requirement: d.safety.requirement,
      contactTitle: d.safety.contactTitle,
      contactHeading: d.safety.contactHeading,
      contactBody: d.safety.contactBody,
      contact: { label: d.safety.contactLabel, href: '/contact-us' },
    },
  },
  { type: 'freeTryRequirements' },
  { type: 'programCompare', props: { events: COMPARE_EVENTS['free-try'] } },
  { type: 'freeTryFaq', props: { faq: d.faq } },
  {
    type: 'ctaBanner',
    props: {
      title: d.banner.heading,
      text: d.banner.description,
      primary: { label: d.banner.registerLabel, href: d.banner.registerUrl },
      secondary: { label: d.banner.contactLabel, href: '/contact-us' },
      image: d.banner.image,
    },
  },
]
