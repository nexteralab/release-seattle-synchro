import { z } from 'zod'
import type { RecreationalData } from '#/features/programs/recreational/types'
import { RECREATIONAL_DEFAULTS as D } from '#/features/programs/recreational/defaults'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/recreational como bloques. Las props tienen la misma forma que los datos de
// config['recreational'] (RecreationalData) + lo que antes estaba fijo en los componentes
// (fotos de sección, etiquetas, links), así que la página arranca con lo que ya estaba publicado.

const BOLD_HELP = 'Wrap words in **double stars** to make them bold.'

/** Ítem de las listas con check: arranque en negrita + resto. */
const leadItem = z.object({ lead: F.text('Bold start'), rest: F.text('Rest of the sentence') })
const leadList = (label: string, itemLabel: string) => F.list(label, leadItem, { itemLabel, min: 1, max: 12 })
const strings = (label: string, itemLabel: string, max = 20) => F.list(label, F.text(itemLabel), { itemLabel, max })

export const recreationalHero = defineBlock({
  label: 'Recreational: hero photo',
  description: 'The big rounded photo at the top of the Recreational page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/recreational_hero.webp', alt: D.hero.alt } },
})

export const recreationalOverview = defineBlock({
  label: 'Recreational: title + intro',
  description: 'The green ages label, the page title, the subtitle and the intro paragraph.',
  schema: z.object({
    badge: F.text('Green label', 'Small pill above the title, e.g. “Ages 5–10”. Empty = hidden.'),
    title: F.text('Title'),
    subtitle: F.text('Subtitle'),
    body: F.textarea('Intro', BOLD_HELP),
  }),
  defaults: { badge: `Ages ${D.program.ages}`, ...D.overview },
})

export const recreationalProgram = defineBlock({
  label: 'Recreational: class details',
  description: 'The class (Sharks & Mermaids): name, register button, description, details card and required swimming skills.',
  schema: z.object({
    name: F.text('Class name'),
    register: F.optLink('Register button'),
    description: F.textarea('Description'),
    ages: F.text('Ages'),
    coach: F.text('Coach'),
    workout_days_times: F.text('Workout days / times'),
    schedule_note: F.text('Schedule note', 'Small gray text under the schedule. Empty = hidden.'),
    duration: F.text('Duration', 'Empty = hidden.'),
    cost: F.text('Cost'),
    cost_note: F.textarea('Cost note', 'Small gray text under the cost. Empty = hidden.'),
    skills_title: F.text('Skills card title'),
    skills: strings('Required swimming skills', 'Skill'),
    labels: F.group('Card labels', {
      details: F.text('Details card title'),
      ages: F.text('“Ages” label'),
      coach: F.text('“Coach” label'),
      schedule: F.text('“Workout days / times” label'),
      duration: F.text('“Duration” label'),
      cost: F.text('“Cost” label'),
    }),
  }),
  defaults: {
    name: D.program.name,
    register: { label: D.program.register_label, href: D.program.register_url },
    description: D.program.description,
    ages: D.program.ages,
    coach: D.program.coach,
    workout_days_times: D.program.workout_days_times,
    schedule_note: D.program.schedule_note,
    duration: D.program.duration,
    cost: D.program.cost,
    cost_note: D.program.cost_note,
    skills_title: D.program.skills_title,
    skills: D.program.skills,
    labels: { details: 'Program Details', ages: 'Ages', coach: 'Coach', schedule: 'Workout Days / Times', duration: 'Duration', cost: 'Cost' },
  },
})

export const recreationalClassLook = defineBlock({
  label: 'Recreational: what a class looks like',
  description: 'Title, green pills, intro, checklist, gray callout and a photo on the right.',
  schema: z.object({
    title: F.text('Title'),
    pills: strings('Green pills', 'Pill', 8),
    intro: F.textarea('Intro'),
    items: leadList('Checklist', 'Item'),
    callout: F.textarea('Gray callout', 'Empty = hidden.'),
    image: F.image('Photo'),
  }),
  defaults: { ...D.classLook, image: { src: '/images/program_2.jpg', alt: 'Recreational class practicing sculling in the pool' } },
})

export const recreationalWhoFor = defineBlock({
  label: 'Recreational: who is it for',
  description: 'Title and a row of white cards with an icon (the icons repeat in order).',
  schema: z.object({ title: F.text('Title'), items: leadList('Cards', 'Card') }),
  defaults: D.whoFor,
})

export const recreationalGymnasticsFit = defineBlock({
  label: 'Recreational: gymnastics or dance',
  description: 'Photo on the left; small label, title, “Swimming + Dance + Gymnastics = …” pills, text and checklist.',
  schema: z.object({
    image: F.image('Photo'),
    kicker: F.text('Small label above the title'),
    title: F.text('Title'),
    inputs: strings('Outline pills', 'Pill', 6),
    result: F.text('Green pill (result)'),
    body: F.textarea('Text'),
    items: leadList('Checklist', 'Item'),
  }),
  defaults: { image: { src: '/images/content.webp', alt: 'Athlete in a vertical position during artistic swimming practice' }, ...D.gymnasticsFit },
})

export const recreationalComparison = defineBlock({
  label: 'Recreational: vs. competitive table',
  description: 'Title, intro and a comparison table (Recreational vs. Competitive) with an optional last row that spans both columns.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.textarea('Intro'),
    recreationalLabel: F.text('First column header'),
    competitiveLabel: F.text('Second column header'),
    rows: F.list('Rows', z.object({ label: F.text('Row label'), recreational: F.text('First column'), competitive: F.text('Second column') }), {
      itemLabel: 'Row',
      max: 20,
    }),
    footerLabel: F.text('Last row label', 'Empty = no last row.'),
    footerText: F.textarea('Last row text'),
  }),
  defaults: D.comparison,
})

export const recreationalSummerCampFit = defineBlock({
  label: 'Recreational: summer camp fit',
  description: 'Title, a gray box with intro, checklist, closing text and a button, and a photo on the right.',
  schema: z.object({
    title: F.text('Title'),
    intro: F.textarea('Intro'),
    highlights: strings('Checklist', 'Item'),
    outro: F.textarea('Closing text'),
    cta: F.optLink('Button'),
    image: F.image('Photo'),
  }),
  defaults: {
    title: D.summerCampFit.title,
    intro: D.summerCampFit.intro,
    highlights: D.summerCampFit.highlights,
    outro: D.summerCampFit.outro,
    cta: { label: D.summerCampFit.ctaLabel, href: '/programs/summer-camp' },
    image: { src: '/images/image_summer_camp.jpg', alt: 'Summer camp showcase for families' },
  },
})

export const recreationalFaq = defineBlock({
  label: 'Recreational: parent questions',
  description: 'Questions that open and close (also shown to Google as FAQ), plus a line with a link to the blog.',
  schema: z.object({
    title: F.text('Title'),
    items: F.list('Questions', z.object({ question: F.text('Question'), answer: F.textarea('Answer') }), { itemLabel: 'Question', max: 30 }),
    blogLead: F.text('Text before the blog link'),
    blog: F.optLink('Blog link'),
  }),
  defaults: { title: D.faq.title, items: D.faq.items, blogLead: D.faq.blogLead, blog: { label: D.faq.blogLabel, href: '/team/blog' } },
})

export const RECREATIONAL_BLOCKS = {
  recreationalHero,
  recreationalOverview,
  recreationalProgram,
  recreationalClassLook,
  recreationalWhoFor,
  recreationalGymnasticsFit,
  recreationalComparison,
  recreationalSummerCampFit,
  recreationalFaq,
}

/** La página tal como está publicada hoy (datos de config['recreational']). */
export const recreationalLayout = (d: RecreationalData): LayoutDraft => {
  const p = d.program
  return [
    { type: 'recreationalHero', props: { image: { src: d.hero.image || '/images/recreational_hero.webp', alt: d.hero.alt } } },
    { type: 'recreationalOverview', props: { badge: `Ages ${p.ages}`, ...d.overview } },
    {
      type: 'recreationalProgram',
      props: {
        name: p.name,
        register: { label: p.register_label, href: p.register_label ? p.register_url : '' },
        description: p.description,
        ages: p.ages,
        coach: p.coach,
        workout_days_times: p.workout_days_times,
        schedule_note: p.schedule_note,
        duration: p.duration,
        cost: p.cost,
        cost_note: p.cost_note,
        skills_title: p.skills_title,
        skills: p.skills,
      },
    },
    { type: 'recreationalClassLook', props: d.classLook },
    { type: 'recreationalWhoFor', props: d.whoFor },
    { type: 'recreationalGymnasticsFit', props: d.gymnasticsFit },
    { type: 'recreationalComparison', props: d.comparison },
    {
      type: 'recreationalSummerCampFit',
      props: {
        title: d.summerCampFit.title,
        intro: d.summerCampFit.intro,
        highlights: d.summerCampFit.highlights,
        outro: d.summerCampFit.outro,
        cta: { label: d.summerCampFit.ctaLabel, href: d.summerCampFit.ctaLabel ? '/programs/summer-camp' : '' },
      },
    },
    {
      type: 'recreationalFaq',
      props: { title: d.faq.title, items: d.faq.items, blogLead: d.faq.blogLead, blog: { label: d.faq.blogLabel, href: d.faq.blogLabel ? '/team/blog' : '' } },
    },
    { type: 'reviews', props: { background: 'white' } },
    {
      type: 'ctaBanner',
      props: {
        title: d.banner.heading,
        text: d.banner.description,
        primary: { label: '', href: '' },
        secondary: { label: d.banner.contactLabel, href: d.banner.contactLabel ? '/contact-us' : '' },
        image: d.banner.image,
      },
    },
  ]
}
