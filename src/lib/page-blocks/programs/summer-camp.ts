import { z } from 'zod'
import type { SummerCampContent } from '#/features/programs/summer-camp/types'
import { SUMMER_CAMP_DEFAULTS as D } from '#/features/programs/summer-camp/defaults'
import { LOCATIONS, REGISTER_URL, SHARED } from '#/features/programs/summer-camp/locations/data'
import { reviews } from '../common'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/summer-camp y sus 6 landings por ciudad como bloques. La página principal arranca
// de config['summer-camp'] (SummerCampContent); las ciudades, de locations/data.ts.

const strings = (label: string, itemLabel: string, max = 20) => F.list(label, F.text(itemLabel), { itemLabel, max })

// ============================ /programs/summer-camp ============================

const HERO_IMG = '/images/hero_summer.webp'
const HERO_ALT = 'Artistic swimming coach training kids poolside'

export const summerCampHero = defineBlock({
  label: 'Summer Camp: hero',
  description: 'The big rounded photo with the badge, the title and the Register button on top.',
  schema: z.object({
    badge: F.text('Badge', 'The small pill above the title.'),
    kicker: F.text('Small line above the title'),
    title: F.text('Title'),
    subtitle: F.text('Line under the title'),
    cta: F.link('Button'),
    image: F.image('Photo'),
  }),
  defaults: {
    badge: D.hero.badge,
    kicker: D.hero.kicker,
    title: D.hero.title,
    subtitle: D.hero.subtitle,
    cta: { label: D.hero.ctaLabel, href: D.hero.ctaUrl },
    image: { src: HERO_IMG, alt: HERO_ALT },
  },
})

const overviewSession = z.object({ name: F.text('Name'), dates: F.text('Dates'), address: F.textarea('Address') })

export const summerCampOverview = defineBlock({
  label: 'Summer Camp: about + details',
  description: 'The “About the Camp” text and the gray box with ages, skill level, schedule and locations.',
  schema: z.object({
    heading: F.text('Title'),
    body: F.textarea('Text', 'Leave an empty line between paragraphs.'),
    detailsHeading: F.text('Box title'),
    details: F.group('Details', {
      agesLabel: F.text('Ages: label'),
      ages: F.text('Ages'),
      skillLabel: F.text('Skill level: label'),
      skill_level: F.textarea('Skill level'),
      scheduleLabel: F.text('Schedule: label'),
      schedule: F.text('Daily schedule'),
      locationsLabel: F.text('Locations: label'),
      datesPrefix: F.text('Text before the dates', 'E.g. “Dates:”.'),
    }),
    sessions: F.list('Locations', overviewSession, { itemLabel: 'Location', max: 6 }),
  }),
  defaults: {
    heading: D.overview.heading,
    body: D.overview.body,
    detailsHeading: D.overview.detailsHeading,
    details: {
      agesLabel: 'Ages',
      ages: D.details.ages,
      skillLabel: 'Skill Level',
      skill_level: D.details.skill_level,
      scheduleLabel: 'Daily Schedule',
      schedule: D.details.schedule,
      locationsLabel: 'Locations',
      datesPrefix: 'Dates:',
    },
    sessions: D.sessions.map(({ name, dates, address }) => ({ name, dates, address })),
  },
})

export const summerCampDates = defineBlock({
  label: 'Summer Camp: sessions + price',
  description: 'The navy section with one card per session (dates, place, Register button) and the price.',
  schema: z.object({
    kicker: F.text('Green label'),
    heading: F.textarea('Title', 'Each new line breaks the title on desktop only.'),
    sessionLabel: F.text('Card label', 'Shown as “Session 1”, “Session 2”…'),
    registerLabel: F.text('Button text'),
    schedule: F.text('Daily schedule', 'Shown on every card.'),
    sessions: F.list(
      'Sessions',
      z.object({
        name: F.text('Name'),
        dates: F.text('Dates', 'The first word (the month) is shown small above the rest.'),
        address: F.textarea('Address'),
        register_url: F.text('Register link', 'https://…'),
      }),
      { itemLabel: 'Session', max: 6 },
    ),
    investmentLabel: F.text('Price label'),
    price_per_week: F.text('Price'),
  }),
  defaults: {
    kicker: D.dates.kicker,
    heading: D.dates.heading,
    sessionLabel: 'Session',
    registerLabel: D.dates.registerLabel,
    schedule: D.details.schedule,
    sessions: D.sessions,
    investmentLabel: D.dates.investmentLabel,
    price_per_week: D.price_per_week,
  },
})

export const summerCampRequirements = defineBlock({
  label: 'Summer Camp: what you need',
  description: 'The checklist of things campers need (with an optional link per item).',
  schema: z.object({
    heading: F.text('Title'),
    items: F.list(
      'Items',
      z.object({
        name: F.text('Item'),
        note: F.text('Note', 'Optional.'),
        link: F.text('Link', 'Optional. https://…'),
        linkLabel: F.text('Link text', 'Empty = shows the link itself.'),
      }),
      { itemLabel: 'Item', max: 20 },
    ),
  }),
  defaults: D.requirements,
})

/** Reviews guardadas (vacío = las de siempre) → bloque común `reviews`. */
const reviewItems = (list: SummerCampContent['reviews']) =>
  list.length
    ? list.slice(0, 12).map((r) => ({ name: r.name, text: r.paras.join('\n\n'), photos: (r.photos ?? []).filter((p) => p.src).slice(0, 2) }))
    : reviews.defaults.items

/** La página tal como está publicada hoy (datos de config['summer-camp']). */
export const summerCampLayout = (d: SummerCampContent): LayoutDraft => [
  {
    type: 'summerCampHero',
    props: {
      badge: d.hero.badge,
      kicker: d.hero.kicker,
      title: d.hero.title,
      subtitle: d.hero.subtitle,
      cta: { label: d.hero.ctaLabel, href: d.hero.ctaUrl },
      image: { src: d.hero.image || HERO_IMG, alt: HERO_ALT },
    },
  },
  {
    type: 'summerCampOverview',
    props: {
      heading: d.overview.heading,
      body: d.overview.body,
      detailsHeading: d.overview.detailsHeading,
      details: { ...summerCampOverview.defaults.details, ages: d.details.ages, skill_level: d.details.skill_level, schedule: d.details.schedule },
      sessions: d.sessions.map(({ name, dates, address }) => ({ name, dates, address })),
    },
  },
  {
    type: 'summerCampDates',
    props: {
      kicker: d.dates.kicker,
      heading: d.dates.heading,
      sessionLabel: 'Session',
      registerLabel: d.dates.registerLabel,
      schedule: d.details.schedule,
      sessions: d.sessions,
      investmentLabel: d.dates.investmentLabel,
      price_per_week: d.price_per_week,
    },
  },
  { type: 'summerCampRequirements', props: { heading: d.requirements.heading, items: d.requirements.items } },
  { type: 'reviews', props: { eyebrow: 'Reviews', title: 'What Parents Say', items: reviewItems(d.reviews), background: 'white' } },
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

// ==================== /programs/summer-camp/<ciudad> (6 landings) ====================

const B = LOCATIONS.bellevue
const bigTitle = F.title('Title', 'Wrap words in *stars* to highlight them in green. Press Enter for a new line.')
const weekLines = (w: (typeof B.weeks)[number]) => `${w.dates} · ${w.locationName}\n${w.address}`

export const campCityHero = defineBlock({
  label: 'Camp city: hero',
  description: 'Top of a summer camp city page: label, title, intro, Register button, numbers and the tilted photo.',
  schema: z.object({
    pill: F.text('Navy label'),
    title: bigTitle,
    subtitle: F.textarea('Intro'),
    cta: F.link('Button'),
    stats: F.list('Numbers', z.object({ value: F.text('Number'), label: F.text('Label') }), { itemLabel: 'Number', max: 4 }),
    image: F.image('Photo'),
    badge: F.text('White tag on the photo', 'Empty = hidden.'),
  }),
  defaults: {
    pill: 'Ages 6–11 · Beginners Welcome',
    title: `${B.heroTitle}\n${B.heroTitle1}\nIn *Bellevue*`,
    subtitle: B.heroSubtitle,
    cta: { label: 'Register Now', href: REGISTER_URL },
    stats: [
      { value: '5', label: 'Fun mornings' },
      { value: String(B.weeks.length), label: 'Pools' },
    ],
    image: { src: '/images/program_1.png', alt: 'Kids at synchronized swimming summer camp in Bellevue' },
    badge: '🌊 9–11am daily',
  },
})

export const campCityWhy = defineBlock({
  label: 'Camp city: why kids love it',
  description: 'Four white cards with an icon, a title and a sentence.',
  schema: z.object({
    kicker: F.text('Green label'),
    title: F.text('Title'),
    cards: F.list(
      'Cards',
      z.object({
        icon: F.text('Icon', 'A symbol or emoji, e.g. ♪ ★ ✦'),
        tone: F.select('Color', ['teal', 'green'], { teal: 'Teal', green: 'Green' }),
        title: F.text('Title'),
        text: F.textarea('Text'),
      }),
      { itemLabel: 'Card', max: 8 },
    ),
  }),
  defaults: { kicker: 'Why Kids Love It', title: 'A Week of Splashy Fun', cards: SHARED.whyCards as { icon: string; tone: 'teal' | 'green'; title: string; text: string }[] },
})

export const campCityAbout = defineBlock({
  label: 'Camp city: about + details',
  description: 'The “About the Camp” text and the navy box with ages, swim level, schedule and locations.',
  schema: z.object({
    kicker: F.text('Green label'),
    title: F.text('Title'),
    body: F.textarea('Text', 'Leave an empty line between paragraphs.'),
    detailsTitle: F.text('Box title'),
    details: F.list('Details', z.object({ label: F.text('Label'), value: F.textarea('Value') }), { itemLabel: 'Detail', max: 6 }),
    locationsLabel: F.text('Locations: label'),
    locations: F.list('Locations', z.object({ title: F.text('Title'), text: F.textarea('Text') }), { itemLabel: 'Location', max: 6 }),
  }),
  defaults: {
    kicker: 'About the Camp',
    title: 'Dive Into Artistic Swimming',
    body: B.aboutParagraphs.join('\n\n'),
    detailsTitle: 'Camp Details',
    details: [
      { label: 'Ages', value: SHARED.ages },
      { label: 'Swim Level', value: SHARED.swimLevel },
      { label: 'Daily Schedule', value: SHARED.schedule },
    ],
    locationsLabel: 'Bellevue Locations',
    locations: B.weeks.map((w) => ({ title: `${w.month} · ${w.area}`, text: weekLines(w) })),
  },
})

export const campCityPack = defineBlock({
  label: 'Camp city: what to bring',
  description: 'Small white cards with a check, one per thing to pack (optional link).',
  schema: z.object({
    kicker: F.text('Teal label'),
    title: F.text('Title'),
    items: F.list('Items', z.object({ label: F.text('Item'), link: F.text('Link', 'Optional. https://…') }), { itemLabel: 'Item', max: 10 }),
    linkLabel: F.text('Link text', 'Shown under items that have a link.'),
  }),
  defaults: { kicker: 'Pack Your Bag', title: 'What to Bring', items: SHARED.packItems.map((i) => ({ label: i.label, link: i.link ?? '' })), linkLabel: 'recommended pick' },
})

export const campCityPricing = defineBlock({
  label: 'Camp city: pick your week',
  description: 'One navy card per week with dates, price, what’s included and a Register button.',
  schema: z.object({
    kicker: F.text('Green label'),
    title: F.text('Title'),
    text: F.textarea('Text'),
    weeks: F.list(
      'Weeks',
      z.object({ title: F.text('Title'), dates: F.text('Dates'), price: F.text('Price'), featured: F.toggle('Highlight (shadow)') }),
      { itemLabel: 'Week', max: 4 },
    ),
    priceSuffix: F.text('Text after the price'),
    features: strings('Included (every card)', 'Line', 8),
    button: F.link('Button'),
  }),
  defaults: {
    kicker: 'Register',
    title: 'Pick Your Week in Bellevue',
    text: 'Five mornings of synchronized swimming, 9–11am, ending with a Friday show for family & friends.',
    weeks: B.weeks.map((w, i) => ({ title: `Week ${i + 1} · ${w.area}`, dates: w.dates, price: w.price, featured: !!w.featured })),
    priceSuffix: '/ camper',
    features: SHARED.pricingFeatures,
    button: { label: 'Register', href: REGISTER_URL },
  },
})

export const campCityMap = defineBlock({
  label: 'Camp city: pools + map',
  description: 'The pool cards with “Get Directions” and the map with both pools.',
  schema: z.object({
    kicker: F.text('Green label'),
    title: F.text('Title'),
    text: F.textarea('Text'),
    pools: F.list(
      'Pools',
      z.object({
        area: F.text('Title'),
        text: F.textarea('Name & address'),
        dates: F.text('Dates'),
        mapQuery: F.text('Google Maps search', 'What “Get Directions” searches for, e.g. the address.'),
      }),
      { itemLabel: 'Pool', max: 6 },
    ),
    directionsLabel: F.text('Directions link text'),
    mapLabel: F.text('Map description', 'Read by screen readers.'),
  }),
  defaults: {
    kicker: 'Find Us',
    title: B.locationHeading,
    text: B.locationBlurb,
    pools: B.weeks.map((w) => ({ area: w.area, text: `${w.locationName}\n${w.address}`, dates: w.dates, mapQuery: w.mapQuery })),
    directionsLabel: 'Get Directions →',
    mapLabel: 'Map of Bellevue, WA camp locations',
  },
})

const nearMe = (city: string) => ({
  q: `Is there a synchronized swimming camp near me in ${city}?`,
  a: `Yes. Our camp runs at two pools in Bellevue, Newport Hills and Somerset, a short drive for families in ${city} and across greater Seattle. It's a great "synchronized swimming near me" option for the 2026 summer.`,
})

export const campCityFaq = defineBlock({
  label: 'Camp city: questions',
  description: 'Parent questions that open to show the answer (also sent to Google).',
  schema: z.object({
    kicker: F.text('Green label'),
    title: F.text('Title'),
    items: F.list('Questions', z.object({ q: F.text('Question'), a: F.textarea('Answer') }), { itemLabel: 'Question', min: 1, max: 20 }),
  }),
  defaults: { kicker: 'Parent Questions', title: 'Good to Know', items: [...B.faqs, nearMe(B.city)] },
})

export const SUMMER_CAMP_BLOCKS = {
  summerCampHero,
  summerCampOverview,
  summerCampDates,
  summerCampRequirements,
  campCityHero,
  campCityWhy,
  campCityAbout,
  campCityPack,
  campCityPricing,
  campCityMap,
  campCityFaq,
}

export type SummerCampBlockProps<T extends keyof typeof SUMMER_CAMP_BLOCKS> = z.output<(typeof SUMMER_CAMP_BLOCKS)[T]['schema']>

/** Slugs de las landings por ciudad (/programs/summer-camp/<slug>). */
// Literales para que cada ciudad sea una ruta conocida del constructor (test: coincide con LOCATIONS).
export const CAMP_CITY_SLUGS = ['bellevue', 'redmond', 'kirkland', 'newcastle', 'mercer-island', 'seattle'] as const

/** La landing de una ciudad tal como se ve hoy (datos de locations/data.ts). */
export const campCityLayout = (slug: string): LayoutDraft => {
  const c = LOCATIONS[slug]
  const { city, weeks } = c
  // Rota el orden de "What to Bring" por ciudad (variedad SEO); contenido idéntico.
  const off = (c.packOffset ?? 0) % SHARED.packItems.length
  const pack = [...SHARED.packItems.slice(off), ...SHARED.packItems.slice(0, off)]
  // Resalta la ciudad dentro de la última línea del título.
  const line2 = c.heroTitle2 ? c.heroTitle2.replace(city, `*${city}*`) : ''
  return [
    {
      type: 'campCityHero',
      props: {
        ...campCityHero.defaults,
        title: [c.heroTitle, c.heroTitle1, line2].filter(Boolean).join('\n'),
        subtitle: c.heroSubtitle,
        stats: [
          { value: '5', label: 'Fun mornings' },
          { value: String(weeks.length), label: 'Pools' },
        ],
        image: { src: c.heroImage ?? '/images/program_1.png', alt: `Kids at synchronized swimming summer camp in ${city}` },
      },
    },
    { type: 'campCityWhy', props: campCityWhy.defaults },
    {
      type: 'campCityAbout',
      props: {
        ...campCityAbout.defaults,
        body: c.aboutParagraphs.join('\n\n'),
        locationsLabel: `${city} Locations`,
        locations: weeks.map((w) => ({ title: `${w.month} · ${w.area}`, text: weekLines(w) })),
      },
    },
    { type: 'campCityPack', props: { ...campCityPack.defaults, items: pack.map((i) => ({ label: i.label, link: i.link ?? '' })) } },
    {
      type: 'campCityPricing',
      props: {
        ...campCityPricing.defaults,
        title: `Pick Your Week in ${city}`,
        weeks: weeks.map((w, i) => ({ title: `Week ${i + 1} · ${w.area}`, dates: w.dates, price: w.price, featured: !!w.featured })),
      },
    },
    {
      type: 'campCityMap',
      props: {
        ...campCityMap.defaults,
        title: c.locationHeading,
        text: c.locationBlurb,
        pools: weeks.map((w) => ({ area: w.area, text: `${w.locationName}\n${w.address}`, dates: w.dates, mapQuery: w.mapQuery })),
        mapLabel: `Map of ${city}, ${c.state} camp locations`,
      },
    },
    { type: 'campCityFaq', props: { ...campCityFaq.defaults, items: [...c.faqs, nearMe(city)] } },
    {
      type: 'ctaBanner',
      props: {
        title: 'Ready to Dive In?',
        text: 'Spots fill up quickly! Register now to secure your place in our 2026 Summer Camp program.',
        primary: { label: 'Register Now', href: REGISTER_URL },
        secondary: { label: 'Contact Us', href: '/contact-us' },
        image: '1',
      },
    },
  ]
}
