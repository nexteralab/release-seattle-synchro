import { z } from 'zod'
import { ELITE_CLINIC_DEFAULTS, ELITE_CLINIC_HERO_IMAGE, ELITE_CLINIC_HERO_REGISTER_URL, ELITE_CLINIC_LABELS as L } from '#/features/programs/elite-clinic/defaults'
import type { EliteClinicData } from '#/features/programs/elite-clinic/types'
import { defineBlock, type LayoutDraft } from '../define'
import { F } from '../fields'

// /programs/elite-clinic como bloques. Los datos salen de config['elite-clinic'] (EliteClinicData);
// los títulos y etiquetas que eran fijos en los componentes ahora también son props.
// `schedule` existe en los datos pero la página nunca lo mostró: no tiene bloque.

export const eliteClinicHero = defineBlock({
  label: 'Elite Clinic: hero',
  description: 'The rounded photo at the top with the green label, title, dates card and the register button.',
  schema: z.object({
    image: F.image('Photo'),
    eyebrow: F.text('Green label', 'Small pill above the title. Empty = hidden.'),
    kicker: F.text('Small line above the title'),
    title: F.text('Title'),
    subtitle: F.text('Subtitle'),
    dates: F.text('Dates'),
    time: F.text('Time'),
    venue: F.text('Venue'),
    city: F.text('City'),
    minimumLabel: F.text('“Minimum” label'),
    minimumLevel: F.text('Minimum level'),
    button: F.optLink('Button'),
  }),
  defaults: {
    image: { src: ELITE_CLINIC_HERO_IMAGE, alt: ELITE_CLINIC_DEFAULTS.title },
    eyebrow: L.heroEyebrow,
    kicker: L.heroKicker,
    title: ELITE_CLINIC_DEFAULTS.title,
    subtitle: ELITE_CLINIC_DEFAULTS.subtitle,
    dates: ELITE_CLINIC_DEFAULTS.dates,
    time: ELITE_CLINIC_DEFAULTS.time,
    venue: ELITE_CLINIC_DEFAULTS.location.venue,
    city: ELITE_CLINIC_DEFAULTS.location.city,
    minimumLabel: L.minimum,
    minimumLevel: ELITE_CLINIC_DEFAULTS.minimumLevel,
    button: { label: L.heroButton, href: ELITE_CLINIC_HERO_REGISTER_URL },
  },
})

export const eliteClinicOverview = defineBlock({
  label: 'Elite Clinic: about + pricing',
  description: 'About the clinic (text and three goals) next to the navy pricing card with its button.',
  schema: z.object({
    heading: F.text('Heading'),
    kicker: F.text('Line under the heading'),
    description: F.textarea('Text'),
    objectives: F.list('Goals', F.text('Goal'), { itemLabel: 'Goal', max: 3, help: 'Up to three, each with its own icon.' }),
    pricing: F.group('Pricing card', {
      label: F.text('Green label'),
      basePrice: F.text('Price'),
      perAthlete: F.text('Text under the price'),
      optionsTitle: F.text('Options title'),
      earlyBirdTitle: F.text('First option: title'),
      earlyBirdPrice: F.text('First option: badge', 'A price ($325) or a discount (12% OFF).'),
      earlyBird: F.text('First option: text'),
      standardTitle: F.text('Second option: title', 'Empty = the second option is hidden.'),
      standardPrice: F.text('Second option: badge'),
      standardDiscount: F.text('Second option: text'),
    }),
    button: F.optLink('Button'),
  }),
  defaults: {
    heading: L.aboutHeading,
    kicker: L.aboutKicker,
    description: ELITE_CLINIC_DEFAULTS.description,
    objectives: ELITE_CLINIC_DEFAULTS.objectives,
    pricing: { label: L.pricing, perAthlete: L.perAthlete, optionsTitle: L.options, earlyBirdTitle: L.earlyBird, ...ELITE_CLINIC_DEFAULTS.pricing },
    button: { label: L.pricingButton, href: ELITE_CLINIC_DEFAULTS.registerUrl },
  },
})

export const eliteClinicDetails = defineBlock({
  label: 'Elite Clinic: camp details',
  description: 'Three cards on gray: camp manager, facilities and packing list.',
  schema: z.object({
    heading: F.text('Heading'),
    manager: F.group('Camp manager card', {
      label: F.text('Card title'),
      name: F.text('Name'),
      role: F.text('Role'),
      email: F.text('Email'),
    }),
    facilities: F.group('Facilities card', {
      label: F.text('Card title'),
      poolLabel: F.text('Pool: label'),
      poolAddress: F.text('Pool: address'),
      crossfitLabel: F.text('Second place: label'),
      crossfitAddress: F.text('Second place: address', 'Empty = hidden.'),
    }),
    packing: F.group('Packing list card', {
      label: F.text('Card title'),
      items: F.list('Items', F.text('Item'), { itemLabel: 'Item', max: 20 }),
    }),
  }),
  defaults: {
    heading: L.detailsHeading,
    manager: { label: L.manager, ...ELITE_CLINIC_DEFAULTS.manager },
    facilities: {
      label: L.facilities,
      poolLabel: L.pool,
      poolAddress: ELITE_CLINIC_DEFAULTS.location.poolAddress,
      crossfitLabel: L.specialActivities,
      crossfitAddress: ELITE_CLINIC_DEFAULTS.location.crossfitAddress,
    },
    packing: { label: L.packingList, items: ELITE_CLINIC_DEFAULTS.packingList },
  },
})

export const eliteClinicCoaches = defineBlock({
  label: 'Elite Clinic: coaching staff',
  description: 'Head coaches as big navy cards and assistant coaches as pills.',
  schema: z.object({
    heading: F.text('Heading'),
    kicker: F.text('Line under the heading'),
    assistantsLabel: F.text('Assistant coaches title'),
    coaches: F.list('Coaches', z.object({ name: F.text('Name'), role: F.text('Role', 'Roles with “Head” show as big cards; the rest as assistant pills.') }), {
      itemLabel: 'Coach',
      max: 20,
    }),
  }),
  defaults: { heading: L.coachesHeading, kicker: L.coachesKicker, assistantsLabel: L.assistants, coaches: ELITE_CLINIC_DEFAULTS.coaches },
})

export const ELITE_CLINIC_BLOCKS = { eliteClinicHero, eliteClinicOverview, eliteClinicDetails, eliteClinicCoaches }

export type EliteClinicHeroProps = z.output<typeof eliteClinicHero.schema>
export type EliteClinicOverviewProps = z.output<typeof eliteClinicOverview.schema>
export type EliteClinicDetailsProps = z.output<typeof eliteClinicDetails.schema>
export type EliteClinicCoachesProps = z.output<typeof eliteClinicCoaches.schema>

/** La página tal como está publicada hoy (datos de config['elite-clinic']). */
export const eliteClinicLayout = (d: EliteClinicData): LayoutDraft => {
  // Sin URL de registro el botón no se mostraba (y un link vacío no valida).
  const register = (label: string) => (d.registerUrl ? { label, href: d.registerUrl } : { label: '', href: '' })
  return [
    {
      type: 'eliteClinicHero',
      props: {
        ...eliteClinicHero.defaults,
        image: { src: d.heroImage || ELITE_CLINIC_HERO_IMAGE, alt: d.title },
        title: d.title,
        subtitle: d.subtitle,
        dates: d.dates,
        time: d.time,
        venue: d.location.venue,
        city: d.location.city,
        minimumLevel: d.minimumLevel,
      },
    },
    {
      type: 'eliteClinicOverview',
      props: {
        ...eliteClinicOverview.defaults,
        description: d.description,
        objectives: d.objectives.slice(0, 3), // la página solo mostraba tres
        pricing: { ...eliteClinicOverview.defaults.pricing, ...d.pricing },
        button: register(L.pricingButton),
      },
    },
    {
      type: 'eliteClinicDetails',
      props: {
        heading: L.detailsHeading,
        manager: { label: L.manager, ...d.manager },
        facilities: { ...eliteClinicDetails.defaults.facilities, poolAddress: d.location.poolAddress, crossfitAddress: d.location.crossfitAddress },
        packing: { label: L.packingList, items: d.packingList },
      },
    },
    { type: 'eliteClinicCoaches', props: { ...eliteClinicCoaches.defaults, coaches: d.coaches } },
    {
      type: 'ctaBanner',
      props: {
        title: 'Limited Spots Available',
        text: "Don't miss your chance to train with top-level coaches. Register now or contact us with any questions.",
        primary: register('Register Now'),
        secondary: { label: 'Contact Us', href: '/contact-us' },
        image: '2',
      },
    },
  ]
}
