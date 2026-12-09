import { createFileRoute } from '@tanstack/react-router'
import { loadPageBlocks } from '#/features/site-blocks/designs'
import { PageBlocks } from '#/features/site-blocks/page-blocks'
import { usePageDraft } from '#/features/site-blocks/preview'
import type { PageBlock } from '#/lib/page-blocks'
import type { FreeTryBlockProps } from '#/lib/page-blocks/programs/free-try'
import { faqJsonLd } from '#/lib/seo'

const SITE_URL = 'https://seattlesynchro.com'
const PAGE_URL = `${SITE_URL}/programs/free-try`
const OG_IMAGE = `${SITE_URL}/images/image_free_try.png`
const TITLE = 'Free Artistic Swimming Trial 2026 | Seattle Synchro'
const DESCRIPTION =
  'Try artistic swimming for free in Bellevue, WA. Saturday June 7, 2026, 11:30am at Newport Hills Swim & Tennis Club. Ages 7–11. Limited spots — register now.'
const EVENT_DATE = '2026-06-07T11:30:00-07:00'
const EVENT_END = '2026-06-07T12:00:00-07:00'

const EVENT_JSONLD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'SportsEvent',
  name: 'Free Artistic Swimming Trial',
  description:
    'Free trial session designed for future champions ages 7–11. Come try artistic swimming with Seattle Synchro coaches.',
  startDate: EVENT_DATE,
  endDate: EVENT_END,
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  sport: 'Artistic Swimming',
  url: PAGE_URL,
  image: OG_IMAGE,
  location: {
    '@type': 'Place',
    name: 'Newport Hills Swim and Tennis Club',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bellevue',
      addressRegion: 'WA',
      addressCountry: 'US',
    },
  },
  organizer: {
    '@type': 'SportsOrganization',
    name: 'Seattle Synchro',
    url: SITE_URL,
  },
  audience: {
    '@type': 'PeopleAudience',
    suggestedMinAge: 7,
    suggestedMaxAge: 11,
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/LimitedAvailability',
    url: PAGE_URL,
  },
})

/** Preguntas del bloque FAQ visible (para el JSON-LD de Google). */
function faqOf(blocks: PageBlock[] | undefined) {
  const b = blocks?.find((x) => x.type === 'freeTryFaq' && !x.hidden)
  return b ? (b.props as unknown as FreeTryBlockProps<'freeTryFaq'>).faq : []
}

export const Route = createFileRoute('/_public/programs/free-try')({
  // Secciones de Admin › Pages (sin editar = lo publicado en config['free-try']).
  loader: () => loadPageBlocks('/programs/free-try'),
  head: ({ loaderData }) => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { name: 'robots', content: 'index, follow' },
      {
        name: 'keywords',
        content:
          'artistic swimming, synchronized swimming, free trial, Seattle, Bellevue, Newport Hills, kids swimming, ages 7-11, June 2026',
      },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: PAGE_URL },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:site_name', content: 'Seattle Synchro' },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: TITLE },
      { name: 'twitter:description', content: DESCRIPTION },
      { name: 'twitter:image', content: OG_IMAGE },
    ],
    links: [{ rel: 'canonical', href: PAGE_URL }],
    scripts: [
      {
        type: 'application/ld+json',
        children: EVENT_JSONLD,
      },
      ...(faqOf(loaderData).length ? [faqJsonLd(faqOf(loaderData))] : []),
    ],
  }),
  component: RouteComponent,
})

function RouteComponent() {
  return <PageBlocks blocks={usePageDraft('/programs/free-try', Route.useLoaderData())} />
}
