import { z } from 'zod'
import { defineBlock, type LayoutDraft } from './define'
import { F } from './fields'

// /athletes/knoxing, /booster/fundraising y /booster/donate como bloques. Páginas sin datos en config: los defaults son el texto de hoy.

const navyHero = (label: string, title: string, text: string) =>
  defineBlock({
    label,
    description: 'Navy band with a faint grid, a big white title and a short line under it.',
    schema: z.object({ title: F.title('Title'), text: F.text('Line under the title') }),
    defaults: { title, text },
  })

// ── Knoxing ───────────────────────────────────────────────
export const knoxHero = navyHero('Knoxing: hero', 'Knoxing', 'Hair preparation for artistic swimmers')

export const knoxIntro = defineBlock({
  label: 'Knoxing: intro',
  description: 'Big title, a short navy line and the intro paragraph.',
  schema: z.object({ title: F.title('Title'), text: F.textarea('Text', 'Leave an empty line between paragraphs.') }),
  defaults: {
    title: 'How to Gel Your Hair\nfor a Synchronized Swimming Meet',
    text: 'Gelling — or "knoxing" — is an essential skill for every artistic swimmer. A well-set bun stays secure through an entire routine, keeps hair out of your face, and gives your performance a polished, competition-ready look. This guide walks you through everything you need to achieve a rock-solid hold that will last from warm-up to the final bow.',
  },
})

export const knoxSupplies = defineBlock({
  label: 'Knoxing: what you need',
  description: 'Gray section with a title and numbered white cards (01, 02…).',
  schema: z.object({ title: F.text('Title'), items: F.list('Items', F.text('Item'), { itemLabel: 'Item', min: 1, max: 16 }) }),
  defaults: {
    title: "Before You Start — What You'll Need",
    items: [
      'Gel (roughly 1–2 tubes) — enough for a single full application',
      'Rat-tail comb for clean parts and precise sections',
      'Firm-bristle brush to smooth the gel flat',
      'Hair net (goes over the gel once set)',
      'Several bobby pins or hair clips to hold sections',
      'Edge control or hairspray for fly-aways and finishing',
      'Paper towels to wipe excess gel from skin and tools',
      'Warm water and a small bowl to thin the gel if needed',
    ],
  },
})

export const knoxSteps = defineBlock({
  label: 'Knoxing: step by step',
  description: 'A title and one card per step: navy header with the step name, numbered instructions below.',
  schema: z.object({
    title: F.text('Title'),
    steps: F.list(
      'Steps',
      z.object({ title: F.text('Step name'), items: F.list('Instructions', F.text('Instruction'), { itemLabel: 'Instruction', min: 1, max: 12 }) }),
      { itemLabel: 'Step', min: 1, max: 8 },
    ),
  }),
  defaults: {
    title: 'Ready to Get Started?',
    steps: [
      {
        title: 'Prepare Your Hair',
        items: [
          'Start with clean, slightly damp hair — gel adheres best when hair is not bone-dry.',
          'Detangle thoroughly with a comb from ends to roots to avoid bumps under the gel.',
          'Decide on your part; mark it cleanly with the rat-tail comb.',
          'Section hair into manageable parts and secure loose sections with clips.',
        ],
      },
      {
        title: 'Apply the Gel',
        items: [
          'Scoop a generous amount of gel — more than you think you need for the first layer.',
          'Work gel evenly through each section using your fingers first, then smooth with the brush.',
          'Brush in one continuous direction toward the bun placement — no zig-zagging.',
          'Repeat with a second, thinner coat and smooth out any ridges or air bubbles.',
          'Gather all hair tightly and twist or braid it up into the bun position.',
        ],
      },
      {
        title: 'Set and Secure',
        items: [
          'Wrap the hair net snugly over the bun and secure with bobby pins around the perimeter.',
          'Apply a thin layer of gel over the hair net to flatten it flush against the bun.',
          'Use edge control or extra gel on the hairline and any fly-aways.',
          'Let the gel set for at least 15–20 minutes before entering the water.',
          'Finish with a light coat of hairspray to lock everything in place.',
        ],
      },
    ],
  },
})

export const knoxResources = defineBlock({
  label: 'Knoxing: resources',
  description: 'Gray section with a title, a paragraph and a list of links (videos, guides).',
  schema: z.object({
    title: F.text('Title'),
    text: F.textarea('Text'),
    links: F.list('Links', F.link('Link'), { itemLabel: 'Link', max: 12 }),
  }),
  defaults: {
    title: 'Last But Not Least!',
    text: "Practice makes perfect! The first time you gel your hair can feel tricky, but with a little patience it becomes second nature. Don't hesitate to ask a teammate or coach for help. Below are some helpful resources to keep your technique sharp.",
    links: [
      { label: 'Knoxing instructions by Seattle Synchro', href: 'https://www.youtube.com/watch?v=-d4TaacVTHc' },
      { label: 'Knox instruction by Desert Mermaids', href: 'https://www.youtube.com/watch?v=3DXGjLghRF0' },
      { label: 'Mermaid and Mom on Knoxing', href: 'https://www.youtube.com/watch?v=tljtD49-b2o' },
      { label: 'How to do a synchro bun', href: 'https://www.youtube.com/watch?v=bcKyMxluy3c' },
      { label: 'Make a Bun for short hair', href: 'https://www.youtube.com/watch?v=8QTpBDMO8TU' },
    ],
  },
})

// ── Fundraising ───────────────────────────────────────────
export const fundraisingHero = navyHero('Fundraising: hero', 'Fundraising', 'Help us raise funds for our programs and athletes')

export const fundraisingPartners = defineBlock({
  label: 'Fundraising: partners',
  description: 'Title, intro and one card per partner: logo, text, a small box and a button.',
  schema: z.object({
    title: F.text('Title'),
    text: F.textarea('Text'),
    partners: F.list(
      'Partners',
      z.object({
        name: F.text('Name'),
        logo: F.image('Logo'),
        text: F.textarea('Text'),
        boxLabel: F.text('Box title'),
        highlight: F.text('Big number in the box', 'Optional, e.g. 0.5%.'),
        boxText: F.text('Box text'),
        button: F.link('Button'),
      }),
      { itemLabel: 'Partner', min: 1, max: 9 },
    ),
  }),
  defaults: {
    title: 'Fundraising While We Shop or Search',
    text: "You can help to raise funds for the Seattle Synchronized Swim Team just by shopping with the businesses below or searching the internet. It's a win-win and easy way to support our Booster Club. Please encourage your family and friends to support the Seattle Synchronized Swim Team through these fundraising partners.",
    partners: [
      {
        name: 'AmazonSmile',
        logo: { src: '/images/fundraising/amazon.png', alt: 'AmazonSmile logo' },
        text: 'Please search for and select Seattle Synchronized Swim Team as your supported charity at Amazon Smile. Every time you shop, you will automatically support Seattle Synchro.',
        boxLabel: 'Donation rate',
        highlight: '0.5%',
        boxText: 'of eligible purchases',
        button: { label: 'Start Shopping', href: 'https://smile.amazon.com' },
      },
      {
        name: 'Give with Bing',
        logo: { src: '/images/fundraising/give.png', alt: 'Give with Bing logo' },
        text: 'Click the link below to go to Bing Give. Search and select Seattle Synchronized Swim Team Booster Club as your supported charity. Then start searching and support Seattle Synchro at the same time.',
        boxLabel: 'How it works',
        highlight: '',
        boxText: 'Every search you make contributes to our team at no cost to you',
        button: { label: 'Start Shopping', href: 'https://rewards.bing.com/redeem/donate?form=gwbredirect' },
      },
      {
        name: 'SwimOutlet',
        logo: { src: '/images/fundraising/swimoutlet.png', alt: 'SwimOutlet logo' },
        text: 'Support Seattle Synchro Swim Team by shopping at our store. A portion of all sales goes back to Seattle Synchro Swim Team.',
        boxLabel: "What you'll find",
        highlight: '',
        boxText: 'Swimwear, training gear, team merchandise, and more',
        button: { label: 'Start Shopping', href: 'https://www.swimoutlet.com/collections/seattlesynchro' },
      },
    ],
  },
})

// ── Donate ────────────────────────────────────────────────
export const donateHero = defineBlock({
  label: 'Donate: hero photo',
  description: 'The big photo at the top of the Donate page.',
  schema: z.object({ image: F.image('Photo') }),
  defaults: { image: { src: '/images/hero_donate.webp', alt: 'Artistic swimming coach training kids poolside' } },
})

export const donateAbout = defineBlock({
  label: 'Donate: about the Booster Club',
  description: 'Big title and paragraphs about the club (EIN / UBI go here).',
  schema: z.object({ title: F.title('Title'), text: F.textarea('Text', 'Leave an empty line between paragraphs.') }),
  defaults: {
    title: 'Seattle Synchronized Swim Team (Booster Club)',
    text: "The Booster club is a volunteer-led, non-profit organization aimed at supporting young girls and boys to develop swimming skills, self-confidence, teamwork, and endurance through the sport of artistic swimming. The Booster Club promotes artistic swimming in the Seattle area by publicizing club achievements, engaging volunteers for meets, and fundraising to provide grants and scholarships for swimmers and for coaches' professional development. Board members are all parent volunteers, who committed to serve our community for our mission.\n\nThe Booster Club is a 501c3 charity. (EIN: 91-0890089; UBI: 60-1797357.) Your gift is tax-deductible as allowed by U.S. law, and we provide receipt/ acknowledgment letters as gifts are received. To request a summary letter of your donations for the calendar year, please contact us.",
  },
})

export const donateWays = defineBlock({
  label: 'Donate: ways to give',
  description: 'Two navy cards: mail a check (address) and donate online (PayPal with amounts to pick).',
  schema: z.object({
    title: F.text('Title'),
    mailTitle: F.text('Check card: text'),
    address: F.textarea('Check card: mailing address', 'Press Enter for a new line.'),
    onlineTitle: F.text('Online card: text'),
    button: F.text('Online card: button'),
    paypal: F.group('PayPal window', {
      title: F.text('Title'),
      text: F.text('Text'),
      account: z.email('Use the PayPal account email').meta({ kind: 'text', label: 'PayPal account (email)' }),
      itemName: F.text('Donation name shown in PayPal'),
      amounts: F.list('Amounts (USD)', F.number('Amount', 1, 100000), { itemLabel: 'Amount', min: 1, max: 6 }),
      preselected: F.number('Amount selected at the start', 1, 100000, 'Should be one of the amounts.'),
    }),
  }),
  defaults: {
    title: 'Donate',
    mailTitle: 'Donate by mailing a check to the club at',
    address: '9805 NE 116th Street #7357,\nKirkland, WA 98034',
    onlineTitle: 'Support us online',
    button: 'Donate Now!',
    paypal: {
      title: 'Choose an amount',
      text: "You'll be redirected to PayPal to complete your secure donation.",
      account: 'synchrotreasurer@yahoo.com',
      itemName: 'Seattle Synchro Booster Club',
      amounts: [25, 50, 100, 250, 500],
      preselected: 50,
    },
  },
})

export const donateDocs = defineBlock({
  label: 'Donate: more information + documents',
  description: 'Contact text, the Booster Club documents (edited in Admin › Booster) and a link at the end.',
  schema: z.object({
    title: F.text('Title'),
    text: F.rich('Text'),
    emptyText: F.text('Text when there are no documents'),
    link: F.optLink('Link at the end'),
  }),
  defaults: {
    title: 'For more information',
    text: 'Please send email to [synchroclub@gmail.com](mailto:synchroclub@gmail.com) or send mail to 9805 NE 116th Street, #7357, Kirkland, WA 98034.',
    emptyText: 'No documents have been published yet. Please check back soon.',
    link: { label: 'Fundraising Opportunities', href: '/booster/fundraising' },
  },
})

export const KNOX_BOOSTER_BLOCKS = {
  knoxHero, knoxIntro, knoxSupplies, knoxSteps, knoxResources,
  fundraisingHero, fundraisingPartners,
  donateHero, donateAbout, donateWays, donateDocs,
}

const contactCta = (title: string, text: string, image: string) => ({
  type: 'ctaBanner',
  props: { title, text, image, primary: { label: 'Contact Us', href: '/contact-us' }, secondary: { label: '', href: '' } },
})

/** Las páginas tal como están hoy. */
export const KNOX_BOOSTER_LAYOUTS = {
  '/athletes/knoxing': [{ type: 'knoxHero' }, { type: 'knoxIntro' }, { type: 'knoxSupplies' }, { type: 'knoxSteps' }, { type: 'knoxResources' }],
  '/booster/fundraising': [
    { type: 'fundraisingHero' },
    { type: 'fundraisingPartners' },
    contactCta('Have Questions About Donating?', "We'd love to help. Reach out and we'll get back to you shortly.", '3'),
  ],
  '/booster/donate': [
    { type: 'donateHero' },
    { type: 'donateAbout' },
    { type: 'donateWays' },
    { type: 'donateDocs' },
    contactCta('Every donation makes a difference', 'Help us keep artistic swimming thriving in the Pacific Northwest. Your support funds scholarships, equipment, and travel for our athletes.', '2'),
  ],
} satisfies Record<string, LayoutDraft>
